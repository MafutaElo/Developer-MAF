# EDC AI PROMPT LIBRARY
## Bibliothèque centrale de prompts — Écosystème AGROENTERPRISE MANAGER AI

**Conception et intégration :** E-Digital Consulting (EDC)
**Entreprise de référence :** M.Y SUCCESS SARL / YANZAMBI RDC (paramétrable pour tout client EDC)
**Version de la bibliothèque :** 1.0 — 2026-12-01
**Statut :** Socle initial — agents livrés *En attente de validation* (aucun agent n'est déclaré Actif en production sans validation humaine habilitée)

---

## 1. Rôle de la bibliothèque

La **EDC AI PROMPT LIBRARY** est le référentiel central de tous les prompts professionnels destinés à créer et opérer les agents IA spécialisés d'AGROENTERPRISE MANAGER AI. Elle couvre :

- Les identifiants uniques et le versioning des prompts (`EDC-AI-[DÉPARTEMENT]-[FONCTION]-[NUMÉRO]-[VERSION]`).
- Les gabarits obligatoires et le contrôle qualité avant déploiement.
- Les agents des modules prioritaires (Phase 3 du déploiement progressif).
- Les règles de gouvernance : droits, validations humaines, interactions inter-agents, formats de génération cibles.

> **Règle fondamentale :** un prompt généré n'est **pas** un agent déployé. Seuls les prompts validés par les personnes habilitées peuvent être déclarés **Actifs** en production.

## 2. Périmètre livré dans cette version (V1.0)

Modules couverts : **Direction générale · Agriculture · Production · Stocks · Qualité · Ventes · Finance**.

| Module | Agents livrés |
|---|---|
| Direction générale | EDC-AI-EXC-EXECUTIVE-001-V1.0 — AI Executive Assistant |
| Agriculture | EDC-AI-AGRI-FIELDOPS-001-V1.0 — AI Field Operations Manager · EDC-AI-AGRI-MANAGER-001-V1.0 — AI Agricultural Production Manager |
| Production | EDC-AI-PROD-MANAGER-001-V1.0 — AI Production Manager |
| Stocks | EDC-AI-STOCK-INVENTORY-001-V1.0 — AI Inventory Manager |
| Qualité | EDC-AI-QUAL-QCMANAGER-001-V1.0 — AI Quality Control Manager |
| Ventes | EDC-AI-SALES-MANAGER-001-V1.0 — AI Sales Manager |
| Finance | EDC-AI-FIN-FINANCEMANAGER-001-V1.0 — AI Finance Manager · EDC-AI-FIN-CHIEFACCOUNTANT-001-V1.0 — AI Chief Accountant |

Voir [INDEX.md](INDEX.md) pour le catalogue complet et [registry.json](registry.json) pour le registre machine-readable (référentiel d'unicité).

## 3. Structure

```
edc-ai-prompt-library/
├── README.md                  ← ce document
├── INDEX.md                   ← catalogue des agents (humain)
├── registry.json              ← registre central (unicité, statuts, versions)
├── CONVENTIONS.md             ← identifiants, versioning, statuts, gouvernance, formats
├── GABARIT-agent-prompt.md    ← gabarit obligatoire (25 rubriques)
├── CONTROLE-QUALITE.md        ← checklist de revue avant validation/déploiement
├── INTERACTIONS.md            ← règles d'interconnexion multi-agents (savoir-minimum)
├── DEPLOIEMENT.md             ← environnements cibles, tests, activation, retour arrière
├── agents/
│   ├── direction/             ← EDC-AI-EXC-EXECUTIVE-001-V1.0
│   ├── agriculture/           ← EDC-AI-AGRI-FIELDOPS-001-V1.0 · EDC-AI-AGRI-MANAGER-001-V1.0
│   ├── production/            ← EDC-AI-PROD-MANAGER-001-V1.0
│   ├── stocks/                ← EDC-AI-STOCK-INVENTORY-001-V1.0
│   ├── qualite/               ← EDC-AI-QUAL-QCMANAGER-001-V1.0
│   ├── ventes/                ← EDC-AI-SALES-MANAGER-001-V1.0
│   └── finance/               ← EDC-AI-FIN-FINANCEMANAGER-001-V1.0 · EDC-AI-FIN-CHIEFACCOUNTANT-001-V1.0
└── exemples/
    └── restitution-nouvel-agent.md  ← exemple de fiche complète (format §69 du prompt maître)
```

## 4. Principes non négociables

1. **Validation humaine** : aucune décision réservée aux personnes habilitées (paiements, libération de lots, embauche/sanction, ajustements de stock, clôture comptable) n'est prise seul par un agent.
2. **Moindre privilège** : un agent n'hérite jamais de tous les droits du système central. Ses permissions sont accordées explicitement par un administrateur habilité, limitées par département, site, catégorie de données et niveau de confidentialité.
3. **Traçabilité** : chaque agent consigne ses opérations (identité, date, opération, ressource, résultat) dans le journal d'audit.
4. **Vérité des données** : distinguer données comptabilisées / déclarées / prévues / estimées. Ne jamais fabriquer de données ; signaler les données manquantes.
5. **Unicité contrôlée** : l'unicité d'un agent est contrôlée par identifiant dans `registry.json` (référentiel central), pas par le nom affiché. Si le référentiel est inaccessible, l'unicité n'est pas garantie et doit être signalée.
6. **Séparation des tâches** : la personne qui initie une opération sensible n'est pas celle qui la valide.

## 5. Comment utiliser la bibliothèque

**Pour l'exploitation métier**
1. Choisir l'agent dans [INDEX.md](INDEX.md).
2. Vérifier son **statut** et son **statut qualité** (un agent "En test" n'est pas déployable).
3. Suivre la procédure de [DEPLOIEMENT.md](DEPLOIEMENT.md) : configuration des accès, tests, validation par le responsable métier habilité, activation.
4. Consigner toute modification dans l'historique des versions du prompt (jamais de remplacement silencieux).

**Pour créer un nouvel agent**
1. Vérifier l'absence de doublon fonctionnel (INDEX + `registry.json`).
2. Utiliser [GABARIT-agent-prompt.md](GABARIT-agent-prompt.md) (25 rubriques, adaptées au rôle).
3. Respecter [CONVENTIONS.md](CONVENTIONS.md) : identifiant, version, statuts.
4. Passer le contrôle qualité [CONTROLE-QUALITE.md](CONTROLE-QUALITE.md).
5. Ajouter l'entrée dans `registry.json` + INDEX.md, statut initial `En attente de validation`.

## 6. Maintenance et évolution

- Chaque modification importante crée une nouvelle version (V1.1, V1.2, V2.0 — voir CONVENTIONS.md §3).
- L'ancienne version est conservée ; retour arrière possible.
- Revue trimestrielle recommandée : doublons, droits, dépendances, obsolescence.
- Feuille de route (agents prévus, non générés) : AI HR Manager, AI Logistics Manager, AI ESG Manager, AI Procurement Manager, AI HSE Manager, AI Internal Auditor, AI Risk Manager, AI Project Manager, AI Business Intelligence Analyst, AI Customer Service Manager, AI Maintenance Manager, AI IT Administrator, AI Marketing Manager — à générer avec la même procédure.

---
*EDC AI PROMPT LIBRARY — Conception et intégration : E-Digital Consulting (EDC).*
