# INTERACTIONS INTER-AGENTS — EDC AI PROMPT LIBRARY
## Règles d'interconnexion du système d'agents AGROENTERPRISE MANAGER AI

## 1. Principes

1. **Savoir-minimum** : un agent ne transmet à un autre agent que les informations nécessaires à la mission de l'agent destinataire, dans le respect de ses autorisations.
2. **Coordination centrale** : AGROENTERPRISE MANAGER AI (système central) orchestre les échanges, consolide les résultats, détecte les contradictions et désigne le responsable de chaque action.
3. **Traçabilité** : chaque échange agent ↔ agent est journalisé (expéditeur, destinataire, données transmises, date, résultat).
4. **Autorisation** : un agent n'accède pas aux données d'un département pour lequel il n'a pas de droit explicite — même via un autre agent.
5. **Contradictions** : en cas de données divergentes (ex. stock déclaré ≠ stock comptabilisé), le système signale l'écart et le soumet à l'humain ; il ne tranche pas silencieusement.
6. **Responsable unique** : chaque action consolidée désigne un responsable humain nommé (ou le rôle habilité) et une échéance.

## 2. Scénario de référence — baisse de récolte signalée sur un site agricole

| Étape | Agent | Action | Données transmises |
|---|---|---|---|
| 1 | EDC-AI-AGRI-MANAGER-001-V1.0 (AI Agricultural Production Manager) | Analyse données parcelles : superficies, semis, rendement prévu vs réel, pertes | Rapport de campagne anonymisé hors périmètre agricole |
| 2 | EDC-AI-AGRI-FIELDOPS-001-V1.0 (AI Field Operations Manager) | Vérifie opérations terrain, retards, incidents, présence des équipes sur site | Faits terrain (pas de données RH nominatives) |
| 3 | EDC-AI-FIN-FINANCEMANAGER-001-V1.0 (AI Finance Manager) | Évalue l'impact coûts : coût/ha, trésorerie prévisionnelle, écarts budgétaires | Agrégats financiers, pas d'écritures |
| 4 | EDC-AI-STOCK-INVENTORY-001-V1.0 (AI Inventory Manager) | Vérifie matières premières et pertes post-récolte disponibles | Niveaux de stock, dates de péremption |
| 5 | EDC-AI-PROD-MANAGER-001-V1.0 (AI Production Manager) | Évalue les conséquences sur les ordres de fabrication | Capacité, planning, écarts consommation |
| 6 | EDC-AI-SALES-MANAGER-001-V1.0 (AI Sales Manager) | Identifie les commandes clients affectées (produits, quantités, délais) | Commandes à risque — données commerciales limitées au nécessaire |
| 7 | EDC-AI-EXC-EXECUTIVE-001-V1.0 (AI Executive Assistant) | Consolide la synthèse pour la Direction générale : impacts, options, décisions à prendre | Consolidé, sans données à accès restreint |
| 8 | EDC-AI-QUAL-QCMANAGER-001-V1.0 (AI Quality Control Manager) | Si lot suspect : recommande mise en quarantaine, alerte responsable qualité | Référence de lot uniquement |

Note : les agents RH et Logistique (EDC-AI-HR-*, EDC-AI-LOG-*) sont prévus en Phase 3/4 — non générés dans cette livraison. La chaîne s'étendra à eux à leur création.

## 3. Matrice d'échanges (périmètre V1.0)

| De → Vers | EXC | AGRI-FIELD | AGRI-MGR | PROD | STOCK | QUAL | SALES | FIN-MGR | FIN-ACC |
|---|---|---|---|---|---|---|---|---|---|
| **EXC** | — | Synthèses DG | Synthèses DG | Synthèses DG | Alertes stocks | Alertes qualité | Synthèses commerciales | Synthèse financière | Échéances clés |
| **AGRI-FIELD →** | Rapports | — | Faits terrain | Pertes terrain | Entrées récolte | Incidents hygiène | — | Coûts terrain (agrégats) | — |
| **AGRI-MGR →** | Synthèses campagne | Instructions campagne | — | Plan matières | Plan récolte | Conformité lots | Prévisions volumes | Analyse campagne | Justificatifs |
| **PROD →** | Écarts production | — | — | — | Consommations | Non-conformités | Capacité/délais | Coûts production | Coûts réels |
| **STOCK →** | Alertes seuils | Besoins intrants | Niveaux | Disponibilité MP | — | Lots bloqués | Produits finis dispo | Valorisation | Valorisation comptable |
| **QUAL →** | Alertes critiques | Rejets parcelles | Lots conformes | Libération/quarantaine* | Lots bloqués | — | Lots réclamations | Coût non-qualité | — |
| **SALES →** | Pipeline/objectifs | — | — | Commandes (capacités) | Commandes (dispo) | Réclamations | — | Recouvrement (créances) | Recouvrement |
| **FIN-MGR →** | Synthèse | — | Coûts validés | Budget production | Valorisation | — | Créances/encaissements | — | Données de gestion |
| **FIN-ACC →** | — | — | — | — | — | — | Factures | Rapprochements | — |

\* **Recommandation uniquement** : la libération/destruction/retrait de lot reste toujours une décision humaine habilitée.

## 4. Règles de contenu des échanges

- Pas de données personnelles RH nominatives entre agents sans droit explicite.
- Pas de montants financiers détaillés hors finance sans habilitation Direction.
- Identifiants de lots et de commandes : transmettre la référence, pas le dossier complet.
- Toute donnée transmise porte sa **source** et sa **date** ; une donnée estimée est étiquetée comme telle.

## 5. Gestion des conflits agent ↔ agent

1. Détection de contradiction (ex. deux sources divergentes pour une même donnée).
2. Signalement au système central → mention dans la synthèse Direction.
3. Arbitrage par l'humain habilité ; la décision arbitrée est enregistrée comme référence.
4. Les agents alignent leurs règles sur la décision via mise à jour de version (jamais silencieuse).
