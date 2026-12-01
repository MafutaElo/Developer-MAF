# CONTRÔLE QUALITÉ DES PROMPTS — EDC AI PROMPT LIBRARY
## À exécuter avant de déclarer un prompt « Prêt pour validation » ou « Validé pour déploiement »

## 1. Checklist de vérification (§66 du prompt maître)

| # | Contrôle | Attendu | OK |
|---|---|---|---|
| 1 | Identité | Nom officiel + identifiant conformes (CONVENTIONS.md §1) | ☐ |
| 2 | Unicité de l'identifiant | Absent de `registry.json`/INDEX, ou amélioration documentée de l'existant | ☐ |
| 3 | Clarté de la mission | Formulée en ≤ 3 phrases, mesurable | ☐ |
| 4 | Cohérence des responsabilités | Pas de contradiction avec d'autres agents ; frontières claires avec l'humain | ☐ |
| 5 | Pertinence des tâches quotidiennes/hebdo/mensuelles | Réalistes, ordonnées, liées à des données réellement disponibles | ☐ |
| 6 | Adéquation des droits | Moindre privilège ; aucun droit implicite ; confidentialité respectée | ☐ |
| 7 | Disponibilité des données | Sources identifiées ; données manquantes signalées ; formules KPI explicites | ☐ |
| 8 | Compatibilité logiciels | QuickBooks/Odoo/Excel/Power BI/Word/PowerPoint : versions, modules et API identifiés ; rien de supposé | ☐ |
| 9 | Absence de doublons fonctionnels | Comparaison avec agents du même département effectuée | ☐ |
| 10 | Cohérence inter-agents | Interactions déclarées ; savoir-minimum respecté (INTERACTIONS.md) | ☐ |
| 11 | Limites de l'IA | Décisions réservées à l'humain énumérées ; séparation des tâches rappelée | ☐ |
| 12 | Validation humaine | Circuits de validation présents ; conditions de clôture définies | ☐ |
| 13 | Gestion des incidents | Identifiant unique, statuts, historique, traçabilité | ☐ |
| 14 | Alertes | Déclencheurs, destinataire, priorité, contenu ; pas d'envoi sans outil autorisé | ☐ |
| 15 | Format des réponses | Distinction fait / estimation / manquant ; sources des chiffres | ☐ |
| 16 | Sécurité & confidentialité | Financier/RH/stratégique protégé ; traçabilité journalisée | ☐ |

## 2. Statuts qualité

- **À compléter** — rubriques manquantes ou données indisponibles.
- **À tester** — prompt complet mais non éprouvé (cas nominal, cas limite, refus de droits).
- **Prêt pour validation** — tests passés, remontée au responsable métier habilité.
- **Validé pour déploiement** — validation formelle obtenue ; activation possible en production.

## 3. Procédure de revue

1. **Revue EDC** (auteur du prompt) : checklist §1 complète, corrections.
2. **Revue métier** (responsable du département concerné) : pertinence opérationnelle, droits, circuits de validation.
3. **Revue Direction / Administration générale** (si droits transverses ou données sensibles) : validation habilitante.
4. **Décision** : Validé (→ Actif en production après configuration et tests d'intégration) ou renvoyé avec motifs (→ À compléter / À tester).
5. **Journalisation** : décision, auteur, date, version consignés dans l'historique du prompt et dans `registry.json`.

## 4. Points de vigilance récurrents

- Prompt généré ≠ agent opérationnel : dire explicitement à l'entreprise que l'activation exige configuration, connexions et validation.
- « Vérifié dans le référentiel » exige un accès réel à `registry.json` — sinon, l'écrire.
- Toute écriture comptable, libération de lot, mouvement de stock réel : hors agent autonome.
- Estimation ≠ donnée comptable certifiée ; donnée déclarée ≠ donnée vérifiée : distinguer systématiquement.
- Un KPI sans données source est un KPI **non calculé** — fournir la formule et la donnée manquante.
