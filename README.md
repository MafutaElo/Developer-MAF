# Developer-MAF
The best of work

## AGROENTERPRISE MANAGER AI — EDC AI PROMPT LIBRARY
Bibliothèque centrale des prompts pour les agents IA de l'écosystème AGROENTERPRISE MANAGER AI (conception et intégration : E-Digital Consulting).

**Contenu actuel (V1.0) :** 9 agents prêts à l'emploi pour les modules prioritaires — Direction générale, Agriculture, Production, Stocks, Qualité, Ventes, Finance — avec gabarit officiel (25 rubriques), registre d'unicité (`registry.json`), conventions d'identifiants, contrôle qualité, guide de déploiement et matrice d'interactions.

→ Voir [`edc-ai-prompt-library/README.md`](edc-ai-prompt-library/README.md) et le catalogue [`INDEX.md`](edc-ai-prompt-library/INDEX.md).

Aucun agent n'est actif en production sans validation humaine habilitée (voir `DEPLOIEMENT.md`).

## Application prête à l'emploi — `app/`
Agent conversationnel **AGROENTERPRISE MANAGER AI** (interface web, 9 agents intégrés) :

```bash
cd app && python3 -m http.server 8080
```

Puis ouvrir `http://localhost:8080`. Deux modes :
- **Mode démo hors-ligne** (par défaut) : aucune clé, aucune donnée transmise — réponses simulées pour guider l'utilisateur.
- **Mode réel** : clé API **compatible OpenAI** saisie dans *Paramètres* (stockée uniquement dans le navigateur) — agent complet alimenté par le prompt système du module. Le bouton « Copier l'agent » copie le prompt complet pour une utilisation dans ChatGPT / GPT personnalisé.

*Le contexte entreprise (entreprise, rôle, sites, priorités, devises) s'injecte via le bouton « Contexte » et reste dans votre navigateur (localStorage). Aucun backend, aucune donnée transmise à EDC.*
