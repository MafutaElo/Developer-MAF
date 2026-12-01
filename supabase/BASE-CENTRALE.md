# Base centrale Supabase — AGROENTERPRISE MANAGER AI
## Projet : `xpbclbgfqdeozpgwnszn` · région EU-West-3 (Paris) · plan Free

> **Source de vérité du schéma : l'historique des migrations du projet Supabase** (migration `20261201170744_agroenterprise_central_base`, appliquée et vérifiée le 2026-12-01). Ce document décrit fidèlement l'état déployé ; en cas de doute, c'est la migration qui fait foi.

## Contenu déployé

| Élément | État vérifié |
|---|---|
| `departments` | 25 départements cibles (ordre du prompt maître), configurables |
| `roles` | 9 profils d'accès (§38) + matrice de permissions initiale (jsonb, §40) |
| `profiles` | Utilisateurs liés à `auth.users`, anti-auto-promotion de rôle (trigger) |
| `sites` | 5 sites marqués **EXEMPLE** (à remplacer par les sites réels de l'entreprise) |
| `agents` | Les 9 agents de la bibliothèque, tous au statut `en_attente_validation` / `a_tester` |
| `agent_versions` | Version 1.0 initiale de chaque agent |
| `problems` | 3 fiches marquées **EXEMPLE** (rupture emballages, écart rendement maïs, NC réception) |
| `actions`, `alerts` | Tables prêtes (actions correctives §33, alertes §34) |
| `audit_logs` | Journalisation automatique par triggers (problèmes, actions, agents, alertes) — **non modifiable côté client** |

## Sécurité

- **RLS activé sur toutes les tables.** Lecture référentiels/agents : tout utilisateur authentifié. Problèmes/actions/alertes : internes. Écriture référentiels/agents : profils élevés (`is_elevated()`). Journaux : lecture réservée aux auditeurs et profils élevés.
- Un utilisateur **ne peut pas élever son propre rôle** (trigger `trg_profiles_no_self_escalation`) — séparation des tâches.
- La clé **publishable** utilisée dans l'application est conçue pour le navigateur ; la clé **secret/service_role n'est utilisée nulle part dans le dépôt** et ne doit jamais y être.
- Inscription email activée avec auto-confirmation pendant l'onboarding interne. **À faire par l'entreprise :** créer les comptes réels, puis désactiver l'inscription libre (`disable_signup = true`) et activer MFA.

## Application

Le panneau **« Base centrale »** de l'application (`app/`) permet : connexion interne, tableau de bord (25 départements · sites · registre agents · problèmes ouverts), liste du registre des agents, problèmes ouverts, **déclaration d'un problème** (enregistré et journalisé automatiquement), et **Synthèse Direction Générale** : problèmes ouverts par département, priorités critiques/élevées, actions en retard, agents en attente de validation, **génération d'une note DG en Markdown** (téléchargeable, datée, sourcée, avec rubriques « Points nécessitant une décision » et « Limites et fiabilité »).

## Onboarding des utilisateurs

- Inscription email **activée avec auto-confirmation** le temps de l'onboarding. À chaque inscription, un profil `collaborateur` est créé automatiquement (trigger `on_auth_user_created`).
- Pour promouvoir le premier compte en administrateur (règle : au moins un profil élevé), exécuter dans le SQL Editor Supabase : `update public.profiles set role_code='administrateur_general' where id = (select id from auth.users where email = 'VOTRE_EMAIL');`
- Ensuite : désactiver l'inscription libre (`disable_signup = true`) et activer le MFA — à demander explicitement.

## Données d'exemple

Toutes les lignes marquées `is_example = true` (sites, problèmes) sont des **données de démonstration** — elles doivent être remplacées par les données réelles lors du cadrage Phase 1 (cartographie des activités, sites, utilisateurs, logiciels). Ne pas les présenter comme des données opérationnelles réelles.

## Ce qui reste à faire (Phase 2+)

- Créer les comptes utilisateurs réels + profils (département, site, rôle) via le tableau de bord Supabase.
- Remplacer les sites/problèmes EXEMPLE par les données réelles.
- Edge Functions éventuelles (alertes, notifications) sur validation humaine ; QuickBooks/Odoo uniquement après choix officiels de l'entreprise.
- Sauvegardes : plan Free = pas de PITR — prévoir export régulier ou passage au plan payant pour la production.
