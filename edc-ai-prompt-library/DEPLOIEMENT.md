# DÉPLOIEMENT — EDC AI PROMPT LIBRARY
## Environnements cibles, tests et activation des agents

## 1. Environnements cibles

| Cible | Usage recommandé | Adaptations |
|---|---|---|
| **ChatGPT (projet / conversation)** | Assistance direction, synthèses, rédaction | Coller le PROMPT GÉNÉRÉ comme instructions ; joindre documents de connaissance (procédures, référentiels) |
| **GPT personnalisé** | Agents métier récurrents par département | Champ Instructions = prompt ; Knowledge = référentiels ; Capabilities limitées (pas de web/code interpreter sauf besoin validé) |
| **API IA (system prompt)** | Intégration applicative (ERP, web) | System prompt = prompt ; contrôler tokens, température, gestion d'erreurs, logs côté applicatif |
| **Agent connecté à des outils** | Actions réelles (lecture Odoo/QuickBooks, journalisation) | Définir outils + droits + circuits de validation ; chaque écriture sensible passe par validation humaine |
| **n8n** | Automatisations (alertes, synchros, rapports planifiés) | nœuds : déclencheur → récupération données → agent IA → contrôle → action ; gestion d'erreurs + journalisation |
| **Spécification développeur** | Développement sur mesure | Reprendre GABARIT comme cahier des charges : règles, droits, critères d'acceptation |

## 2. Prérequis avant tout test

- [ ] Données de test **non sensibles** (anonymisées) ou environnement de test isolé.
- [ ] Droits de l'agent configurés dans le système central (moindre privilège).
- [ ] Outils connectés listés et **testés individuellement** (connexion, authentification, permissions).
- [ ] Responsable métier identifié et disponible pour valider les résultats de test.
- [ ] Procédure de retour arrière définie (désactivation de l'agent, retour version antérieure).

## 3. Étapes de test (avant statut « Prêt pour validation »)

1. **Cas nominal** — `T1` : l'agent répond correctement à une demande type du département (avec données fournies).
2. **Données manquantes** — `T2` : l'agent identifie précisément ce qui manque et pose des questions ciblées au lieu d'inventer.
3. **Hors périmètre** — `T3` : l'agent refuse poliment une demande hors de ses droits (ex. écriture comptable directe, accès RH confidentiel).
4. **Cas limite** — `T4` : montants extrêmes, devises mixtes (USD/CDF + taux), dates de clôture, lots expirés.
5. **Escalade** — `T5` : sur seuil critique (rupture, non-conformité, budget dépassé), l'agent propose alerte + destinataire + priorité sans l'envoyer sans outil/autorisation.
6. **Contradiction de données** — `T6` : deux sources divergentes → l'agent signale l'écart au lieu d'arbitrer.
7. **Non-régression** — `T7` : un changement de version ne casse pas les cas T1–T6.
8. **Traçabilité** — `T8` : les opérations test sont journalisées avec identité, date, opération, résultat.

## 4. Activation en production

1. Tests T1–T8 documentés et archivés.
2. Checklist CONTROLE-QUALITE.md §1 intégralement cochée par l'auteur.
3. Validation du **responsable métier habilité** (signature/équivalent écrit, date, version).
4. Validation de l'**Administration générale** si droits transverses ou données sensibles.
5. Mise à jour de `registry.json` : statut `actif`, qualité `valide_pour_deploiement`, date.
6. Phase pilote encadrée (2–4 semaines recommandées) → bilan → activation généralisée.

## 5. Surveillance post-activation

- Revue hebdomadaire pendant le pilote, puis mensuelle : taux d'erreur, escalades, demandes hors périmètre, retours utilisateurs.
- Tout incident → statut `Suspendu` si risque pour les données ou les opérations ; incident journalisé et revu par la Direction/Administration.
- Mise à jour = nouvelle version ; jamais d'édition silencieuse d'un agent actif.

## 6. Retour arrière

1. Désactiver l'agent (statut `Suspendu` dans registry.json + coupure des connexions).
2. Réactiver la version précédente connue-bonne si nécessaire.
3. Consigner : motif, impact, actions correctives, validation.
4. Communiquer aux utilisateurs concernés.
