# CONVENTIONS — EDC AI PROMPT LIBRARY
## Identifiants, versioning, statuts, gouvernance et formats de génération

## 1. Format d'identifiant

```
EDC-AI-[DÉPARTEMENT]-[FONCTION]-[NUMÉRO]-[VERSION]
```

- **DÉPARTEMENT** : code du département (`EXC` Direction, `AGRI` Agriculture, `PROD` Production, `STOCK` Stocks, `QUAL` Qualité, `SALES` Ventes, `FIN` Finance, puis `HR`, `LOG`, `ESG`, `PROC`, `HSE`, `AUD`, `RISK`, `PMO`, `BI`, `CS`, `MT`, `MKT`, `IT`…).
- **FONCTION** : fonction en majuscules ASCII, sans espaces (`EXECUTIVE`, `FIELDOPS`, `MANAGER`, `QC`, `CHIEFACCOUNTANT`…).
- **NUMÉRO** : séquence à 3 chiffres par département+fonction (`001`, `002`…).
- **VERSION** : `V` + majeur.mineur (`V1.0`, `V1.1`, `V2.0`).

Exemples conformes :
- EDC-AI-FIN-ACCOUNTANT-001-V1.0
- EDC-AI-HR-ATTENDANCE-001-V1.0
- EDC-AI-AGRI-FIELD-001-V1.0
- EDC-AI-ESG-MANAGER-001-V1.0
- EDC-AI-STOCK-INVENTORY-001-V1.0

> L'identifiant est immuable sur toute la vie de l'agent. Un changement de périmètre majeur = nouvel identifiant + nouvel agent, ou évolution de version majeure selon le cas (voir §3).

## 2. Fiche d'identification obligatoire (chaque prompt)

Chaque agent doit publier : nom officiel, identifiant, département, service, fonction, objectif, responsable métier, date de création, version, statut, historique des modifications, dépendances, outils nécessaires, autorisations associées.

## 3. Versioning

| Version | Signification | Exemple |
|---|---|---|
| V1.0 | Première version | Création |
| V1.x | Correction mineure / amélioration fonctionnelle | V1.1 correction mineure, V1.2 amélioration fonctionnelle |
| V2.0 | Évolution majeure (périmètre, droits, architecture) | Refonte |

Règles :
- Toute modification importante crée une nouvelle version.
- L'historique consigne : ancienne version, nouvelle version, date, auteur, motif, modifications.
- **Jamais de remplacement silencieux d'un prompt en production.** Retour arrière toujours possible (conserver l'ancienne version dans l'historique et dans `registry.json`).
- Numéro de version incrémenté dans l'identifiant (`…-V1.0` → `…-V1.2`).

## 4. Statuts de l'agent (cycle de vie)

`Brouillon` → `En cours de conception` → `En test` → `En attente de validation` → `Validé` → `Actif` → `Suspendu` / `Archivé`

- Seuls les prompts **Validés par les personnes habilitées** peuvent être déclarés **Actifs** en production.
- Un agent en test ne peut pas accéder à des données réelles de production sans encadrement et traçabilité.
- `Suspendu` = retiré temporairement de la production (incident, non-conformité). `Archivé` = retiré définitivement, historique conservé.

## 5. Statuts qualité

`À compléter` → `À tester` → `Prêt pour validation` → `Validé pour déploiement`

Voir [CONTROLE-QUALITE.md](CONTROLE-QUALITE.md). Un agent ne peut être déclaré Actif que si sa qualité est **Validé pour déploiement**.

## 6. Contrôle d'unicité

1. **Avant toute génération**, rechercher dans `registry.json` et [INDEX.md](INDEX.md) un agent de fonction équivalente (département + fonction), pas seulement par nom.
2. Si un prompt similaire existe : (a) l'identifier, (b) comparer missions, (c) comparer fonctionnalités, (d) décider : réutiliser / améliorer / créer un agent distinct, (e) éviter les doublons inutiles.
3. L'unicité est garantie à partir de l'identifiant et du référentiel central — **jamais depuis le nom affiché**.
4. Si le référentiel n'est pas accessible, indiquer explicitement que l'unicité **n'a pas pu être vérifiée** au lieu de la prétendre.

## 7. Analyse préalable obligatoire (avant de rédiger)

1. Besoin exprimé — 2. Département — 3. Service — 4. Fonction — 5. Utilisateur principal — 6. Responsable hiérarchique — 7. Missions — 8. Tâches quotidiennes — 9. Responsabilités — 10. Limites — 11. Données nécessaires — 12. Logiciels utilisés — 13. Outils à connecter — 14. Autorisations — 15. Résultats attendus — 16. KPI — 17. Interactions avec les autres agents.

Si une information essentielle manque, poser des questions ciblées. Ne pas redemander ce qui existe déjà dans le référentiel ou le contexte.

## 8. Droits des agents IA

Chaque agent définit explicitement : départements accessibles, données consultables, données modifiables, opérations qu'il peut préparer, opérations qu'il peut exécuter, opérations exigeant validation humaine, données confidentielles interdites d'accès.

Un agent **n'hérite jamais** des droits du système central. Les permissions sont explicitement accordées par un administrateur habilité, par département, service, site, catégorie de données et niveau de confidentialité (principe du moindre privilège).

## 9. Interactions inter-agents

Voir [INTERACTIONS.md](INTERACTIONS.md). Principes : savoir-minimum (chaque agent ne transmet que les informations nécessaires à l'autre agent, selon ses autorisations), coordination par le système central (AGROENTERPRISE MANAGER AI), détection des contradictions, désignation du responsable de chaque action, journalisation des échanges.

## 10. Formats de génération cibles

Selon le besoin, le même agent peut être produit sous plusieurs formats — ne pas supposer qu'un prompt unique fonctionne partout :

- **Prompt complet pour ChatGPT** (conversation / projet).
- **Instructions pour GPT personnalisé** (champ "Instructions" + fichiers de connaissance).
- **Prompt pour API IA** (system prompt + paramètres, ex. messages API).
- **Prompt pour agent connecté à des outils** (définitions d'outils, droits, circuits de validation).
- **Prompt pour automatisation n8n** (nœuds, déclencheurs, mappings, gestion d'erreurs).
- **Spécification fonctionnelle pour développeur** (cas d'usage, règles, droits, critères d'acceptation).
- **Définition structurée des rôles et outils** (JSON/YAML de configuration d'agent).

Dans cette bibliothèque, chaque fichier agent contient le **prompt maître** (format ChatGPT/GPT) ; la section DÉPLOIEMENT précise les adaptations par cible.

## 11. Commandes reconnues (génération)

- « Génère un nouvel agent IA pour le département Finance. »
- « Crée un prompt pour le responsable des stocks. »
- « Améliore le prompt de l'agent RH. »
- « Vérifie si cet agent existe déjà. »
- « Génère tous les agents du département Agriculture. »
- « Crée un agent pour le suivi des présences. »
- « Vérifie les doublons dans la bibliothèque. »
- « Génère une nouvelle version de cet agent. »
- « Compare deux prompts. »

## 12. Format de restitution d'un nouvel agent

Chaque génération présente, dans cet ordre :

**IDENTIFICATION** — Nom · Identifiant · Département · Fonction · Version · Statut.
**ANALYSE** — Besoin · Mission · Responsabilités · Interactions · Outils requis.
**PROMPT GÉNÉRÉ** — Prompt complet, structuré, prêt à l'emploi.
**CONTRÔLE** — Doublons · Droits · Dépendances · Points nécessitant validation.
**DÉPLOIEMENT** — Environnement cible · Connexions nécessaires · Responsable de validation · Étapes de test.

Un exemple complet est fourni dans [exemples/restitution-nouvel-agent.md](exemples/restitution-nouvel-agent.md).
