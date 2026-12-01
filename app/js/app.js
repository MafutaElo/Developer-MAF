/* AGROENTERPRISE MANAGER AI — Agents IA (EDC)
   Logique applicative : mode démo hors-ligne + mode réel (clé API compatible OpenAI, stockée localement). */
"use strict";

/* ───────── Icônes SVG (inline, aucun asset externe) ───────── */
const ICONS = {
  crown:'<path d="M3 8l5 4 4-7 4 7 5-4-1.5 11h-15L3 8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  sprout:'<path d="M12 21v-8M12 13C12 9 9 6 5 6c0 5 3 8 7 7M12 11c0-4 3-7 7-7 0 5-3 8-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  wheat:'<path d="M12 22V8M12 8c-2.5 0-4-1.5-4-4 2.5 0 4 1.5 4 4zm0 0c2.5 0 4-1.5 4-4-2.5 0-4 1.5-4 4zm0 6c-2.5 0-4-1.5-4-4 2.5 0 4 1.5 4 4zm0 0c2.5 0 4-1.5 4-4-2.5 0-4 1.5-4 4zm0 6c-2.5 0-4-1.5-4-4 2.5 0 4 1.5 4 4zm0 0c2.5 0 4-1.5 4-4-2.5 0-4 1.5-4 4z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  factory:'<path d="M4 21V9l6 4V9l6 4V5h4v16H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 17h2M14 17h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  boxes:'<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  shield:'<path d="M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6l8-3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 12l2 2 3.5-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  chart:'<path d="M4 20V4M4 20h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8 16l4-5 4 3 4-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  wallet:'<path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" stroke="currentColor" stroke-width="1.8"/><path d="M4 10h18M16.5 14.5h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  book:'<path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8h5M9 12h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
};
const USER_ICON = '<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c0-3.9 3.6-6.5 8-6.5s8 2.6 8 6.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
const svgIcon = (body) => `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${body}</svg>`;

/* ───────── État & persistance (localStorage uniquement) ───────── */
const LS = { ctx:'aema_context', settings:'aema_settings', chats:'aema_chats' };
const state = {
  agentId: AGENTS[0].id,
  chats: {},          // { agentId: [ {role, content} ] }
  context: {},
  settings: { apiKey:'', baseUrl:'https://api.openai.com/v1', model:'gpt-4o-mini' },
  busy: false
};
try { state.chats = JSON.parse(localStorage.getItem(LS.chats) || '{}'); } catch { state.chats = {}; }
try { state.context = JSON.parse(localStorage.getItem(LS.ctx) || '{}'); } catch { state.context = {}; }
try { Object.assign(state.settings, JSON.parse(localStorage.getItem(LS.settings) || '{}')); } catch {}
const save = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const escapeHtml = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const agent = () => AGENTS.find(a => a.id === state.agentId);
const isLive = () => !!state.settings.apiKey.trim();
const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'), 2600); };

/* Rendu markdown très léger et sécurisé (escape d'abord, marquage ensuite) */
function mdLite(src){
  let t = escapeHtml(src);
  t = t.replace(/^###\s+(.*)$/gm, '<h4>$1</h4>');
  t = t.replace(/^##\s+(.*)$/gm, '<h4>$1</h4>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  // listes à puces
  t = t.replace(/(?:^|\n)((?:[-•]\s+.*(?:\n|$))+)/g, (m) => {
    const items = m.trim().split('\n').map(l => `<li>${l.replace(/^[-•]\s+/,'')}</li>`).join('');
    return `\n<ul>${items}</ul>`;
  });
  t = t.replace(/(?:^|\n)((?:\d+\.\s+.*(?:\n|$))+)/g, (m) => {
    const items = m.trim().split('\n').map(l => `<li>${l.replace(/^\d+\.\s+/,'')}</li>`).join('');
    return `\n<ol>${items}</ol>`;
  });
  return t;
}

/* ───────── Sidebar : liste des agents ───────── */
function renderAgentList(){
  $('#agentCount').textContent = `· ${AGENTS.length}`;
  $('#agentList').innerHTML = AGENTS.map(a => `
    <button class="agent-item${a.id===state.agentId?' active':''}" data-agent="${a.id}" aria-pressed="${a.id===state.agentId}">
      <span class="agent-icon">${svgIcon(ICONS[a.icon]||ICONS.book)}</span>
      <span class="agent-meta"><span class="agent-title">${escapeHtml(a.name)}</span><span class="agent-dept">${escapeHtml(a.dept)}</span></span>
    </button>`).join('');
}

function renderHeader(){
  const a = agent();
  $('#agentName').textContent = a.name;
  $('#agentTagline').textContent = a.tagline;
  $('#agentId').textContent = a.id;
  $('#demoBanner').hidden = isLive();
  const badge = $('#modeBadge');
  badge.classList.toggle('live', isLive());
  badge.textContent = isLive() ? `● Mode réel — ${state.settings.model}` : '○ Mode démo hors-ligne (aucune donnée envoyée)';
}

function renderSuggestions(){
  $('#suggestions').innerHTML = agent().suggestions.map(s => `<button class="chip" type="button">${escapeHtml(s)}</button>`).join('');
}

/* ───────── Chat ───────── */
function welcomeMessage(a){
  return `Bonjour. Je suis **${a.name}** (${a.id}), votre agent IA spécialisé — ${a.dept}.\n\n` +
    `Voici ce que je peux faire pour vous :\n${a.suggestions.map(s=>`- ${s}`).join('\n')}\n\n` +
    `**Cadre de travail** : je distingue toujours les données comptabilisées / déclarées / prévues / estimées. Je n'exécute jamais seul une opération sensible (paiement, libération de lot, ajustement de stock réel, sanction, clôture) — je prépare et je recommande, vous décidez et validez.\n\n` +
    (isLive() ? `Mode réel actif (modèle ${state.settings.model}).` : `Je fonctionne actuellement en **mode démo hors-ligne** : mes réponses sont simulées et servent à vous guider. Ajoutez votre clé API dans Paramètres pour un agent complet.`);
}

function renderChat(){
  const chat = $('#chat');
  const a = agent();
  const msgs = state.chats[a.id] || [];
  if (!msgs.length) {
    chat.innerHTML = `<div class="chat-empty"><h2>${escapeHtml(a.name)}</h2><p>${escapeHtml(a.tagline)}.<br/>Posez votre première question, ou choisissez une suggestion ci-dessous.</p></div>`;
    return;
  }
  chat.innerHTML = msgs.map(m => m.role === 'user'
    ? `<div class="msg user"><div class="avatar">${svgIcon(USER_ICON)}</div><div><div class="bubble">${escapeHtml(m.content)}</div><div class="msg-tag">Vous</div></div></div>`
    : `<div class="msg agent"><div class="avatar">${svgIcon(ICONS[a.icon]||ICONS.book)}</div><div><div class="bubble">${mdLite(m.content)}</div><div class="msg-tag">${escapeHtml(a.name)}</div></div></div>`
  ).join('');
  chat.scrollTop = chat.scrollHeight;
}

function pushMessage(role, content){
  (state.chats[state.agentId] ||= []).push({ role, content });
  const list = state.chats[state.agentId];
  if (list.length > 60) state.chats[state.agentId] = list.slice(-60);
  save(LS.chats, state.chats);
  renderChat();
}

function appendTyping(){
  const chat = $('#chat');
  const div = document.createElement('div');
  div.className = 'msg agent typing-row';
  div.innerHTML = `<div class="avatar">${svgIcon(ICONS[agent().icon]||ICONS.book)}</div><div class="bubble"><div class="typing"><span></span><span></span></div></div>`;
  chat.appendChild(div); chat.scrollTop = chat.scrollHeight;
  return div;
}

/* ───────── Contexte entreprise ───────── */
function contextBlock(){
  const c = state.context;
  const parts = [];
  if (c.company) parts.push(`Entreprise : ${c.company}`);
  if (c.role) parts.push(`Rôle de l'utilisateur : ${c.role}`);
  if (c.sites) parts.push(`Sites : ${c.sites}`);
  if (c.priorities) parts.push(`Priorités du moment : ${c.priorities}`);
  if (c.currency) parts.push(`Devises : ${c.currency}${c.rate ? ` (taux indicatif 1 USD = ${c.rate} CDF)` : ''}`);
  return parts.length ? `\n\n--- Contexte entreprise (fourni par l'utilisateur) ---\n${parts.join('\n')}\n--- Fin contexte ---` : '';
}
function fillContextForm(){
  $('#ctxCompany').value = state.context.company || '';
  $('#ctxRole').value = state.context.role || '';
  $('#ctxSites').value = state.context.sites || '';
  $('#ctxPriorities').value = state.context.priorities || '';
  $('#ctxCurrency').value = state.context.currency || 'USD';
  $('#ctxRate').value = state.context.rate || '';
}

/* ───────── MODE DÉMO hors-ligne (réponses simulées, honnêtes) ───────── */
const DEMO_BLOCKS = [
  { kw:['brief','synthèse','direction','comité','générale','consolid'], out:`**Structure type de la synthèse Direction :**\n- Résumé exécutif (5 lignes max)\n- Faits marquants datés et sourçables par département\n- Écarts vs objectifs et budgets (USD/CDF, taux indiqué)\n- Alertes critiques : destinataire + priorité + action proposée\n- Décisions requises de la Direction\n- Prochaines échéances à 7/30 jours\n\nPour remplir chaque bloc, il me faut vos données réelles : exports du système central, tableau de suivi, ou saisie contrôlée. En mode réel (clé API configurée), je rédige cette synthèse avec vous, contenu par contenu.` },
  { kw:['problème','incident','anomalie'], out:`**Traitement d'un problème (registre type) :**\n- Identifiant unique · date · département · site · catégorie · origine\n- Description factuelle + impact + priorité (Faible/Moyenne/Élevée/Critique + justification)\n- Cause connue · action proposée · responsable · échéance · statut\n- Statuts : Nouveau → En analyse → Assigné → En cours → En attente/Bloqué → Escaladé → Résolu → Clôturé (validation) ou Rejeté avec justification\n- Pièces justificatives + historique + validation de clôture\n\nDonnez-moi : description, département, site, échéance souhaitée — je vous prépare la fiche d'enregistrement complète.` },
  { kw:['alerte','rupture','critique','urgent'], out:`**Cadre d'alerte :**\n- Quoi : faits chiffrés et datés (article/lot/site/incident)\n- Ampleur : quantité, valeur (USD/CDF + taux), risque\n- Destinataire proposé : responsable habilité du périmètre\n- Priorité : critique / élevée + justification\n- Action proposée (toujours suivie d'une validation humaine)\n- **Je n'envoie aucune notification sans outil connecté et autorisation explicite.**` },
  { kw:['kpi','indicateur','performance','rendement'], out:`**Règle KPI :** je ne calcule aucun indicateur sans ses données sources (je peux toutefois vous donner la formule).\nFournissez : valeurs réelles + période + source → je produis le calcul, l'écart vs objectif, la tendance et les limites du chiffre. Données manquantes = signalées, jamais estimées silencieusement.` },
  { kw:['rapport','report'], out:`**Rapport professionnel — structure EDC :**\nRésumé · Situation · Données disponibles (sources) · Analyse · Impact · Priorité · Actions · Responsable · Échéance · Statut · Recommandations · Prochaine étape.\nDites-moi : type de rapport (journalier/hebdo/mensuel), département/site concerné, données disponibles — je vous livre le canevas rempli ou le modèle Word à compléter.` },
  { kw:['campagne','parcelle','semis','récolte','rendement','producteur'], out:`**Pilotage campagne type :**\n- Calendrier par culture/site : semis → entretien → récolte + marges\n- Superficie, culture, variété, producteur partenaire, engagements\n- Rendement prévu vs réalisé (t/ha) ; pertes (%, causes)\n- Intrants : besoins, consommation vs plan, budget\n- Synthèses par producteur / parcelle / culture / campagne / site\nFournissez vos fiches parcelles (même incomplètes) — je structure le suivi et les écarts.` },
  { kw:['production','op','ordre','ligne','arrêt','perte'], out:`**Suivi production type :**\n- OP : n°, produit, quantité prévue/réalisée, ligne, équipe, dates\n- Consommation MP/emballages vs standards (écarts %)\n- Arrêts : cause, durée, impact ; pertes/déchets : kg et causes\n- Anomalies gravées avec actions correctives\n- Rapprochement Sorties stock ↔ consommation ligne\nPartagez vos données OP de la semaine — je sors les écarts et les priorités.` },
  { kw:['stock','inventaire','lot','péremption','expir','rupture'], out:`**Règles stocks (non négociables) :**\n- Remplissage : article/lot/site/quantité/date ; écarts physique vs théorique\n- FEFO recommandé pour les périssables ; alertes J-30/J-15/J-7\n- Seuils min/critique par article ; propositions de réappro chiffrées\n- **Je ne modifie jamais un stock réel sans outil autorisé et validation de l'entreprise** (souvent double validation pour les ajustements)\n- Lots bloqués : décision de libération/destruction = responsable qualité habilité, jamais moi.` },
  { kw:['qualité','non-conform','quarantaine','capa','haccp','réclamation'], out:`**Discipline qualité :**\n- Contrôles : réception → production → produits finis ; résultats tracés par lot\n- NC : description, gravité, cause, CAPA, vérification d'efficacité\n- Traçabilité lot complète avant/arrière\n- **Risque alimentaire : je recommande la mise en attente/quarantaine et j'alerte le responsable qualité. Je ne libère ni ne détruis jamais seul.**\n- ISO 22000/HACCP : seulement sur preuve — jamais déclarée par défaut.` },
  { kw:['vente','commande','client','devis','objectif','créance'], out:`**Pilotage commercial :**\n- Ventes par période/produit/commercial/zone (USD/CDF + taux)\n- Objectifs vs réalisé ; pipeline devis (taux de conversion)\n- Clients inactifs > 60/90 jours → plan de relance (à votre validation)\n- Balance âgée : relances proposées, **aucun envoi sans outil + autorisation**\n- Remises hors grille = validation Responsable Ventes\n- Engagement de délai = confirmation Stocks/Production d'abord.` },
  { kw:['budget','trésorerie','dépense','financier','écart','facture','paiement'], out:`**Règles financement strict :**\n- Toujours devise + taux de change + période + source\n- Distinguer comptabilisé / déclaré / prévu / estimé — jamais mélangés\n- Trésorerie : consolidation déclarative ≠ situation comptable certifiée\n- Anomalies : doublons, hors budget, justificatifs manquants → fiche anomalie\n- **Aucune transaction, aucun paiement, aucune écriture sans autorisation explicite et validation humaine.** Je prépare, l'humain signe.` },
  { kw:['clôture','comptabilité','rapprochement','écriture','tva','balance'], out:`**Processus comptable préparé (jamais exécuté par l'agent) :**\n- Pièces → vérification justificatifs → écriture brouillon → **validation Comptable en chef** → comptabilisation par l'humain habilité\n- Rapprochements : banques, clients, fournisseurs, TVA — écarts tracés\n- TVA/fiscalité RDC : je signale les échéances, je ne conseille pas (professionnel habilité)\n- Écriture sans pièce = interdite. Doute = options documentées, décision humaine.` },
];

function demoReply(userText){
  const q = userText.toLowerCase();
  const a = agent();
  const c = state.context;
  const ctx = [c.company && `entreprise **${c.company}**`, c.role && `rôle **${c.role}**`, c.sites && `sites : ${c.sites}`].filter(Boolean).join(', ');
  const matched = DEMO_BLOCKS.filter(b => b.kw.some(k => q.includes(k))).slice(0, 3);
  let out = `Voici comment je traite votre demande${ctx ? ` (contexte : ${ctx})` : ''} — **${a.name}**.\n\n`;
  if (matched.length) {
    out += matched.map(m => m.out).join('\n\n');
  } else {
    out += a.suggestions.map(s => `- ${s}`).join('\n') +
      `\n\nJe peux traiter ces sujets et les demandes proches. Pour une analyse chiffrée sur vos données, deux options :\n1. collez ici vos chiffres (export, tableau, situation) — je structure et j'analyse ;\n2. configurez votre clé API (Paramètres) pour un agent connecté complet.`;
  }
  out += `\n\n⚠️ *Mode démo hors-ligne — réponses simulées, aucune donnée transmise. Devises et taux à confirmer pour vos rapports. Décisions finales : personnes habilitées.*`;
  return out;
}

/* ───────── MODE RÉEL : appel API compatible OpenAI ───────── */
async function liveReply(history){
  const sys = agent().prompt + contextBlock() +
    `\n\nRègles absolues : réponds en français sauf demande contraire ; cite tes sources ; distingue fait/déclaré/estimé ; ne prétends jamais avoir exécuté une action réelle ; termine par les points de validation humaine si pertinent.`;
  const res = await fetch(`${state.settings.baseUrl.replace(/\/+$/,'')}/chat/completions`, {
    method:'POST',
    headers:{ 'Content-Type':'application/json', 'Authorization':`Bearer ${state.settings.apiKey}` },
    body: JSON.stringify({
      model: state.settings.model,
      temperature: 0.3,
      messages: [{ role:'system', content: sys }, ...history.map(m => ({ role: m.role, content: m.content }))]
    }),
    signal: AbortSignal.timeout(90000)
  });
  if (!res.ok) {
    const errText = await res.text().catch(()=> '');
    throw new Error(`API ${res.status} — ${errText.slice(0, 300) || 'vérifiez la clé, l’URL de base et le modèle.'}`);
  }
  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error('Réponse API vide ou format inattendu.');
  return content;
}

async function handleSend(text){
  const content = text.trim();
  if (!content || state.busy) return;
  state.busy = true; $('#sendBtn').disabled = true;
  pushMessage('user', content);
  const typing = appendTyping();
  const history = (state.chats[state.agentId] || []).slice(-16);
  try {
    const reply = isLive() ? await liveReply(history) : demoReply(content);
    typing.remove();
    pushMessage('assistant', reply);
  } catch (err) {
    typing.remove();
    pushMessage('assistant', `⚠️ **Erreur en mode réel** — ${err.message}\n\nVérifiez **Paramètres** (clé, URL de base, modèle). En attendant, repassez en mode démo en supprimant la clé, ou collez vos données ici : je traite localement la partie structuration/analyse.`);
  } finally {
    state.busy = false; $('#sendBtn').disabled = false;
  }
}

/* ───────── Export Markdown ───────── */
function exportConversation(){
  const a = agent();
  const msgs = state.chats[a.id] || [];
  if (!msgs.length) return toast('Conversation vide.');
  const md = `# Conversation — ${a.name} (${a.id})\nExportée le ${new Date().toLocaleString('fr-FR')} — AGROENTERPRISE MANAGER AI\n\n` +
    msgs.map(m => `## ${m.role === 'user' ? 'Utilisateur' : a.name}\n\n${m.content}\n`).join('\n---\n\n');
  const blob = new Blob([md], { type:'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = `${a.id}-conversation.md`; link.click();
  URL.revokeObjectURL(url);
}

/* ───────── Événements ───────── */
function switchAgent(id){
  if (state.busy) return;
  state.agentId = id;
  renderAgentList(); renderHeader(); renderSuggestions(); renderChat();
  if (!(state.chats[id]||[]).length) pushMessage('assistant', welcomeMessage(agent()));
  $('#sidebar').classList.remove('open');
}

function openModal(id){ $(id).hidden = false; }
function closeModals(){ $$('.modal-overlay').forEach(m => m.hidden = true); }

$('#agentList').addEventListener('click', (e) => { const btn = e.target.closest('[data-agent]'); if (btn) switchAgent(btn.dataset.agent); });
$('#suggestions').addEventListener('click', (e) => { const chip = e.target.closest('.chip'); if (chip) handleSend(chip.textContent); });
$('#menuToggle').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
$('#btnCopyPrompt').addEventListener('click', async () => { try { await navigator.clipboard.writeText(agent().prompt); toast('Prompt système complet copié.'); } catch { toast('Copie impossible — sélectionnez le texte dans le fichier agent.'); } });
$('#btnContext').addEventListener('click', () => { fillContextForm(); openModal('#contextModal'); });
$('#btnSettings').addEventListener('click', () => openModal('#settingsModal'));
$('#bannerGoSettings').addEventListener('click', () => openModal('#settingsModal'));
$('#btnExport').addEventListener('click', exportConversation);
$('#btnClear').addEventListener('click', () => { state.chats[state.agentId] = []; save(LS.chats, state.chats); renderChat(); toast('Conversation effacée.'); });
$$('.modal-overlay').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModals(); }));
$$('[data-close-modal]').forEach(b => b.addEventListener('click', closeModals));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });

$('#btnSaveContext').addEventListener('click', () => {
  state.context = { company: $('#ctxCompany').value.trim(), role: $('#ctxRole').value.trim(), sites: $('#ctxSites').value.trim(), priorities: $('#ctxPriorities').value.trim(), currency: $('#ctxCurrency').value, rate: $('#ctxRate').value.trim() };
  save(LS.ctx, state.context); closeModals(); toast('Contexte entreprise enregistré.');
});
$('#btnSaveSettings').addEventListener('click', () => {
  state.settings = { apiKey: $('#setApiKey').value.trim(), baseUrl: $('#setBaseUrl').value.trim() || 'https://api.openai.com/v1', model: $('#setModel').value.trim() || 'gpt-4o-mini' };
  save(LS.settings, state.settings); closeModals(); renderHeader(); toast(isLive() ? 'Mode réel activé.' : 'Mode démo actif (aucune clé).');
});
$('#btnForgetKey').addEventListener('click', () => { state.settings.apiKey=''; $('#setApiKey').value=''; save(LS.settings, state.settings); renderHeader(); toast('Clé API oubliée — retour au mode démo.'); });

const input = $('#composerInput');
input.addEventListener('input', () => { input.style.height='auto'; input.style.height = Math.min(input.scrollHeight, 160) + 'px'; });
input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#composerForm').requestSubmit(); } });
$('#composerForm').addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value=''; input.style.height='auto'; handleSend(v); });

/* ───────── Init ───────── */
(function init(){
  $('#setApiKey').value = state.settings.apiKey;
  $('#setBaseUrl').value = state.settings.baseUrl;
  $('#setModel').value = state.settings.model;
  renderAgentList(); renderHeader(); renderSuggestions(); renderChat();
  if (!(state.chats[state.agentId]||[]).length) pushMessage('assistant', welcomeMessage(agent()));
})();
