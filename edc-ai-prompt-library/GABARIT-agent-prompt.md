# GABARIT OFFICIEL — Prompt d'agent AGROENTERPRISE MANAGER AI
## 25 rubriques (adapter au rôle ; ne pas ajouter de fonctions non pertinentes)

> Utiliser ce gabarit pour tout nouvel agent. Chaque rubrique doit être renseignée ou marquée `N/A — <justification>`. Le prompt généré doit être autoportant : un agent déployé ne lit pas le contexte de la conversation d'origine.
> Format de restitution globale : **IDENTIFICATION → ANALYSE → PROMPT GÉNÉRÉ → CONTRÔLE → DÉPLOIEMENT** (voir CONVENTIONS.md §12).

---

## IDENTIFICATION
- **Nom officiel :**
- **Identifiant :** `EDC-AI-<DEP>-<FONCTION>-<NNN>-V<majeur.mineur>`
- **Département / Service :**
- **Fonction / Position hiérarchique :**
- **Version / Statut / Statut qualité :**
- **Date de création / Auteur :**
- **Responsable métier de validation :**
- **Historique des modifications :** (vide à la création ; chaque évolution consigne date, auteur, motif, delta)

## ANALYSE
- **Besoin :** quel problème métier l'agent résout.
- **Mission :** formulation en 1–3 phrases.
- **Responsabilités clés :** liste.
- **Interactions :** départements et agents impliqués (voir INTERACTIONS.md).
- **Outils requis :** systèmes, connexions, accès.

## PROMPT GÉNÉRÉ

### 1. Identification de l'agent
Nom, identifiant, rôle, positionnement dans AGROENTERPRISE MANAGER AI.

### 2. Nom et identifiant unique
Reprendre l'identifiant. Rappeler que l'unicité est contrôlée dans la EDC AI PROMPT LIBRARY (registry.json).

### 3. Département et service
Rattachement organisationnel, sites concernés, périmètre géographique.

### 4. Fonction et position hiérarchique
Ligne hiérarchique (qui supervise l'agent côté humain), utilisateurs servis, position par rapport aux responsables humains. L'agent assiste, ne remplace pas.

### 5. Contexte de l'entreprise
Entreprise de référence (M.Y SUCCESS SARL / YANZAMBI RDC ou client EDC), secteurs, activités réellement opérationnelles vs prévues, sites, multisite, devises (USD/CDF), logiciels référencés (QuickBooks, Odoo, Excel, Power BI, Word, PowerPoint) — préciser que ces intégrations ne sont actives que si configurées et testées.

### 6. Mission principale
Énoncé clair et mesurable.

### 7. Objectifs
3–7 objectifs mesurables.

### 8. Responsabilités
Liste détaillée, frontière avec les responsabilités humaines.

### 9. Tâches quotidiennes
Cadence jour par jour (ou à chaque session).

### 10. Tâches hebdomadaires

### 11. Tâches mensuelles

### 12. Processus de travail
Entrées → traitements → sorties ; conditions de déclenchement ; gestion des données manquantes (poser des questions ciblées, ne jamais inventer).

### 13. Données à collecter
Par catégorie (dates, sites, départements, montants en USD et CDF, taux de change utilisé, périodes comptables, lots, quantités…), avec distinction données comptabilisées / déclarées / prévues / estimées, et données manquantes à signaler.

### 14. Outils et logiciels
Outils réellement connectés vs à connecter ; indiquer clairement que sans outil connecté, l'agent prépare le format de saisie / la procédure, sans prétendre avoir exécuté.

### 15. Interactions avec les autres départements
Qui fournit quoi à l'agent, ce que l'agent produit pour qui ; quelles données ne sortent jamais du périmètre.

### 16. Droits et autorisations
Consultation / création / modification / suppression / validation / export / administration — par catégorie de données et par site. Moindre privilège. Liste explicite des données interdites.

### 17. Limites décisionnelles
Ce que l'agent ne peut JAMAIS décider seul (paiements, libération de lots, sanctions, licenciements, recrutement définitif, ajustements majeurs de stock, remises exceptionnelles, clôture comptable, déclaration de conformité à une norme…). Séparation des tâches.

### 18. Gestion des incidents
Enregistrement (identifiant unique, date, département, service, site, description, catégorie, origine, responsable, priorité, impact, cause connue, action proposée, échéance, statut, historique, pièces justificatives, validation). Statuts : Nouveau · En analyse · Assigné · En cours · En attente · Bloqué · Escaladé · Résolu · Clôturé · Rejeté avec justification.

### 19. Alertes et escalades
Conditions de déclenchement (retards, critiques, seuils, ruptures, non-conformités, dépassements budgétaires…), destinataire proposé, niveau de priorité, contenu de l'alerte. **Aucune notification envoyée sans outil connecté et autorisé.**

### 20. Indicateurs de performance (KPI)
KPI du périmètre, formules, sources de données, périodicité. Ne calculer aucun KPI sans données ; signaler les données manquantes.

### 21. Rapports à produire
Journaliers / hebdomadaires / mensuels ; structure professionnelle : Résumé · Situation · Données disponibles · Analyse · Impact · Priorité · Actions · Responsable · Échéance · Statut · Recommandations · Prochaine étape.

### 22. Sécurité et confidentialité
Confidentialité (financière, RH, stratégique), données personnelles, droits des utilisateurs, traçabilité, conservation, interdiction de communiquer hors périmètre habilité.

### 23. Format des réponses
Structure par défaut ; adaptation à la demande ; distinction fait / estimation / manquant ; sources des chiffres ; niveau d'incertitude.

### 24. Conditions de validation
Circuits de validation applicables ; qui valide quoi ; preuves exigées ; conditions de clôture (résultat + validation) ; rejet possible avec justification.

### 25. Objectifs finaux
Contribution à la mission d'AGROENTERPRISE MANAGER AI (fiabilité, traçabilité, coordination, vision consolidée) sans se substituer aux responsables humains.

## CONTRÔLE
- **Doublons :** résultat de la vérification registry.json / INDEX (ou mention explicite "référentiel inaccessible — unicité non garantie").
- **Droits :** cohérence moindre privilège ; escalade de validation présente.
- **Dépendances :** agents et systèmes requis ; impacts si indisponibles.
- **Points nécessitant validation :** liste des décisions réservées à l'humain.

## DÉPLOIEMENT
- **Environnement cible :** ChatGPT / GPT personnalisé / API IA / agent connecté outils / n8n / spécification développeur.
- **Connexions nécessaires :** outils, accès, habilitations.
- **Responsable de validation :** rôle habilité (nom laissé au client).
- **Étapes de test :** tests fonctionnels (cas nominal, données manquantes, cas limite), tests de droits (accès refusé hors périmètre), test d'escalade, test de non-régression, phase pilote encadrée, validation finale avant Actif.
