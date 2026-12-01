/* BASE CENTRALE — AGROENTERPRISE MANAGER AI × Supabase
   Authentification interne + lecture/écriture via PostgREST.
   La clé utilisée est la clé PUBLISHABLE Supabase (prévue pour le navigateur) ;
   l'accès réel est borné par les politiques RLS côté base. Aucun secret ici. */
"use strict";

const SB = {
  url: 'https://xpbclbgfqdeozpgwnszn.supabase.co',
  publishableKey: 'sb_publishable_ZneaX5G5jFpwo7jnNWNs8w_10-TDU7K',
  sessionKey: 'aema_sb_session'
};

const sb$ = (s) => document.querySelector(s);
const sbSave = (s) => { try { localStorage.setItem(SB.sessionKey, JSON.stringify(s)); } catch {} };
const sbLoad = () => { try { return JSON.parse(localStorage.getItem(SB.sessionKey) || 'null'); } catch { return null; } };
const sbClear = () => { try { localStorage.removeItem(SB.sessionKey); } catch {} };

async function sbFetch(path, { method = 'GET', body = null, token = null, headers = {} } = {}) {
  const res = await fetch(`${SB.url}${path}`, {
    method,
    headers: {
      'apikey': SB.publishableKey,
      'Authorization': `Bearer ${token || SB.publishableKey}`,
      'Content-Type': 'application/json',
      ...headers
    },
    body: body ? JSON.stringify(body) : null
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) {
    const msg = (data && (data.msg || data.message || data.error_description || data.hint)) || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return { data, headers: res.headers };
}

async function sbCount(path, token) {
  const { headers } = await sbFetch(path, { token, headers: { 'Prefer': 'count=exact', 'Range-Unit': 'items', 'Range': '0-0' } });
  const range = headers.get('content-range') || '';
  const total = parseInt(range.split('/')[1], 10);
  return Number.isFinite(total) ? total : 0;
}

let sbSession = sbLoad();

function setAuthMsg(msg, isError) {
  const el = sb$('#sbAuthMsg');
  el.textContent = msg || '';
  el.style.color = isError ? 'var(--danger)' : 'inherit';
}
function setPbMsg(msg, isError) {
  const el = sb$('#pbMsg');
  el.textContent = msg || '';
  el.style.color = isError ? 'var(--danger)' : 'inherit';
}
const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function showAuthed(authed) {
  sb$('#centralAuth').hidden = authed;
  sb$('#centralDash').hidden = !authed;
}

async function refreshDashboard() {
  if (!sbSession?.access_token) return;
  const t = sbSession.access_token;
  try {
    const [depts, sites, agentsN, openProblemsCount] = await Promise.all([
      sbCount('/rest/v1/departments?select=id', t),
      sbCount('/rest/v1/sites?select=id&active=eq.true', t),
      sbCount('/rest/v1/agents?select=id', t),
      sbCount('/rest/v1/problems?select=id&status=not.in.(resolu,cloture,rejete)', t)
    ]);
    sb$('#centralStats').innerHTML = [
      ['Départements', depts, '25 cibles configurables'],
      ['Sites actifs', sites, 'multisite'],
      ['Agents IA au registre', agentsN, 'aucun actif sans validation'],
      ['Problèmes ouverts', openProblemsCount, 'registre §31']
    ].map(([label, n, hint]) => `<div class="stat-card"><div class="stat-num">${n}</div><div class="stat-label">${esc(label)}</div><div class="stat-hint">${esc(hint)}</div></div>`).join('');

    const agents = (await sbFetch('/rest/v1/agents?select=id,name,status,quality_status&order=id', { token: t })).data || [];
    sb$('#agentsTable tbody').innerHTML = agents.map(a => `<tr><td class="mono">${esc(a.id)}</td><td>${esc(a.name)}</td><td><span class="pill pill-${esc(a.status)}">${esc(a.status.replaceAll('_',' '))}</span></td><td>${esc(a.quality_status.replaceAll('_',' '))}</td></tr>`).join('');

    const problems = (await sbFetch('/rest/v1/problems?select=ref,title,priority,status,is_example&status=not.in.(resolu,cloture,rejete)&order=created_at.desc&limit=8', { token: t })).data || [];
    sb$('#problemsTable tbody').innerHTML = problems.length
      ? problems.map(p => `<tr><td class="mono">${esc(p.ref)}${p.is_example ? ' <span class="pill pill-exemple">EXEMPLE</span>' : ''}</td><td>${esc(p.title)}</td><td><span class="pill pill-${esc(p.priority)}">${esc(p.priority)}</span></td><td>${esc(p.status.replaceAll('_',' '))}</td></tr>`).join('')
      : '<tr><td colspan="4" class="central-empty">Aucun problème ouvert. 🎉</td></tr>';

    const [deptRows, siteRows] = await Promise.all([
      sbFetch('/rest/v1/departments?select=id,name&order=sort_order', { token: t }),
      sbFetch('/rest/v1/sites?select=id,name&active=eq.true&order=name', { token: t })
    ]);
    sb$('#pbDept').innerHTML = '<option value="">Département…</option>' + deptRows.data.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join('');
    sb$('#pbSite').innerHTML = '<option value="">Site…</option>' + siteRows.data.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');

    sb$('#sbUserBadge').textContent = `Connecté : ${sbSession.user?.email || 'utilisateur habilité'}`;

    /* ── Synthèse Direction Générale (données en direct) ── */
    const today = new Date().toISOString().slice(0, 10);
    const [openProblems, lateActions, unackAlerts] = await Promise.all([
      sbFetch('/rest/v1/problems?select=ref,title,priority,status,due_date,created_at,is_example,departments(name)&status=not.in.(resolu,cloture,rejete)&order=priority.desc&limit=200', { token: t }),
      sbFetch(`/rest/v1/actions?select=action,responsible,due_date,status,problems(ref,title)&due_date=lt.${today}&status=not.in.(faite,validee,rejetee)&order=due_date.asc&limit=50`, { token: t }),
      sbCount('/rest/v1/alerts?select=id&acknowledged_at=is.null', t).catch(() => 0)
    ]);
    const pRows = openProblems.data || [];
    const aRows = lateActions.data || [];

    // Barres par département
    const byDept = {};
    pRows.forEach(p => { const d = p.departments?.name || 'Non rattaché'; byDept[d] = (byDept[d] || 0) + 1; });
    const maxDept = Math.max(1, ...Object.values(byDept));
    sb$('#deptBars').innerHTML = Object.entries(byDept).sort((a,b) => b[1]-a[1]).slice(0, 10).map(([dept, n]) =>
      `<div class="bar-row"><span class="bar-label" title="${esc(dept)}">${esc(dept)}</span><span class="bar-track"><span class="bar-fill" style="width:${Math.round(n / maxDept * 100)}%"></span></span><span class="bar-num">${n}</span></div>`).join('') || '<p class="central-empty">Aucun problème ouvert.</p>';

    // Priorités critiques / élevées
    const crit = pRows.filter(p => p.priority === 'critique' || p.priority === 'elevee').slice(0, 6);
    sb$('#criticalList').innerHTML = crit.length
      ? crit.map(p => `<li><span class="pill pill-${esc(p.priority)}">${esc(p.priority)}</span> <strong class="mono">${esc(p.ref)}</strong> ${esc(p.title)}${p.due_date ? ` <em>· échéance ${esc(p.due_date)}</em>` : ''}${p.is_example ? ' <span class="pill pill-exemple">EXEMPLE</span>' : ''}</li>`).join('')
      : '<li class="central-empty">Aucune priorité critique ou élevée ouverte.</li>';

    // Actions en retard
    sb$('#lateActionsList').innerHTML = aRows.length
      ? aRows.slice(0, 6).map(a => `<li><strong>${esc(a.action)}</strong><br/><span class="direction-meta">${a.responsible ? `Responsable : ${esc(a.responsible)} · ` : ''}échéance ${esc(a.due_date)}${a.problems ? ` · lié à ${esc(a.problems.ref)}` : ''}</span></li>`).join('')
      : '<li class="central-empty">Aucune action en retard.</li>';

    const pendingAgents = agents.filter(a => a.quality_status !== 'valide_pour_deploiement').length;
    sb$('#agentsPendingNote').textContent = `${pendingAgents} agent(s) en attente de validation · ${unackAlerts} alerte(s) non acquittée(s) · export du ${new Date().toLocaleString('fr-FR')}`;

    /* ── Génération de la note DG (Markdown) ── */
    sb$('#btnExportNote').onclick = () => {
      const c = JSON.parse(localStorage.getItem('aema_context') || '{}');
      const lines = [
        `# Note de synthèse — Direction Générale`,
        `**${c.company || "M.Y SUCCESS SARL / YANZAMBI RDC"}** — AGROENTERPRISE MANAGER AI`,
        `Date d'export : ${new Date().toLocaleString('fr-FR')} · Source : base centrale Supabase (xpbclbgfqdeozpgwnszn) · Données internes non certifiées`,
        ``,
        `## Résumé`,
        `- Problèmes ouverts : **${pRows.length}** (dont ${pRows.filter(p => p.priority === 'critique').length} critique(s), ${pRows.filter(p => p.priority === 'elevee').length} élevée(s))`,
        `- Actions en retard : **${aRows.length}**`,
        `- Alertes non acquittées : **${unackAlerts}**`,
        `- Agents IA en attente de validation/déploiement : **${pendingAgents}** sur ${agents.length} au registre`,
        ``,
        `## Problèmes critiques et élevés`,
        ...(crit.length ? crit.map(p => `- **[${p.priority.toUpperCase()}]** ${p.ref} — ${p.title}${p.due_date ? ` (échéance ${p.due_date})` : ''}${p.departments?.name ? ` — ${p.departments.name}` : ''}`) : ['- Aucun']),
        ``,
        `## Problèmes ouverts par département`,
        ...Object.entries(byDept).sort((a,b) => b[1]-a[1]).map(([d, n]) => `- ${d} : ${n}`),
        ``,
        `## Actions en retard`,
        ...(aRows.length ? aRows.slice(0, 15).map(a => `- ${a.action}${a.responsible ? ` — ${a.responsible}` : ''} (échéance ${a.due_date})${a.problems ? ` [${a.problems.ref}]` : ''}`) : ['- Aucune']),
        ``,
        `## Points nécessitant une décision de la Direction`,
        `- Trancher les priorités critiques/élevées ci-dessus (arbitrage ressources).`,
        `- Valider ou rejeter les agents IA en attente de déploiement avant toute mise en production.`,
        `- Confirmer les données marquées EXEMPLE restant dans la base (sites, problèmes) et les remplacer par les données réelles.`,
        ``,
        `## Limites et fiabilité`,
        `- Données déclaratives saisies dans le registre ; non rapprochées de QuickBooks/Odoo (intégrations non configurées).`,
        `- « Comptabilisé » ≠ « déclaré » ≠ « estimé » : aucun chiffre de cette note n'est certifié.`,
        `- Les lignes marquées EXEMPLE sont des données de démonstration.`,
        `- Sources : tables problems, actions, alerts, agents — accès horodaté ; journalisation audit_logs active.`
      ];
      const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = `note-DG-${today}.md`; link.click();
      URL.revokeObjectURL(url);
    };
  } catch (err) {
    if (/jwt|token|401/i.test(err.message)) { sbClear(); sbSession = null; showAuthed(false); setAuthMsg('Session expirée — reconnectez-vous.', true); }
    else setPbMsg(`Erreur de lecture base centrale : ${err.message}`, true);
  }
}

async function sbSignIn() {
  setAuthMsg('Connexion…');
  try {
    const { data } = await sbFetch('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: sb$('#sbEmail').value.trim(), password: sb$('#sbPassword').value } });
    sbSession = data; sbSave(data); showAuthed(true); setAuthMsg(''); refreshDashboard();
  } catch (err) { setAuthMsg(`Échec : ${err.message}`, true); }
}
async function sbSignUp() {
  setAuthMsg('Création du compte interne…');
  try {
    await sbFetch('/auth/v1/signup', { method: 'POST', body: { email: sb$('#sbEmail').value.trim(), password: sb$('#sbPassword').value } });
    setAuthMsg('Compte créé. Vous pouvez maintenant vous connecter.', false);
  } catch (err) { setAuthMsg(`Échec : ${err.message}`, true); }
}

/* ───────── Événements ───────── */
document.getElementById('btnCentral').addEventListener('click', () => {
  document.getElementById('centralPanel').hidden = false;
  showAuthed(!!sbSession?.access_token);
  if (sbSession?.access_token) refreshDashboard();
});
document.getElementById('closeCentral').addEventListener('click', () => { document.getElementById('centralPanel').hidden = true; });
document.getElementById('centralPanel').addEventListener('click', (e) => { if (e.target.id === 'centralPanel') e.target.hidden = true; });
document.getElementById('sbSignIn').addEventListener('click', sbSignIn);
document.getElementById('sbSignUp').addEventListener('click', sbSignUp);
document.getElementById('sbSignOut').addEventListener('click', () => { sbClear(); sbSession = null; showAuthed(false); setAuthMsg('Déconnecté.'); });

document.getElementById('problemForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  setPbMsg('Enregistrement…');
  const token = sbSession?.access_token;
  if (!token) return setPbMsg('Session expirée — reconnectez-vous.', true);
  try {
    await sbFetch('/rest/v1/problems', {
      method: 'POST', token,
      headers: { 'Prefer': 'return=minimal' },
      body: {
        title: sb$('#pbTitle').value.trim(),
        description: sb$('#pbDesc').value.trim(),
        department_id: sb$('#pbDept').value,
        site_id: sb$('#pbSite').value,
        priority: sb$('#pbPriority').value,
        category: 'operationnel'
      }
    });
    e.target.reset();
    setPbMsg('Problème enregistré dans la base centrale (journalisé automatiquement).');
    refreshDashboard();
  } catch (err) { setPbMsg(`Échec : ${err.message}`, true); }
});
