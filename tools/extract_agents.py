import json, re, pathlib
root = pathlib.Path("edc-ai-prompt-library/agents")
agents = []
meta = {
    "EDC-AI-EXC-EXECUTIVE-001-V1.0": {"dept":"Direction générale","icon":"crown","tagline":"Vision consolidée, décisions, engagements","suggestions":["Quels sont les problèmes critiques en cours ?","Prépare le brief du comité de direction","Liste les engagements de la direction en retard","Quels indicateurs se dégradent ce mois-ci ?"]},
    "EDC-AI-AGRI-FIELDOPS-001-V1.0": {"dept":"Agriculture · Terrain","icon":"sprout","tagline":"Parcelles, opérations terrain, récoltes","suggestions":["Fais le point des travaux réalisés cette semaine","Quelles parcelles sont en retard ?","Synthétise les incidents terrain du mois","Prépare le rapport hebdomadaire par site"]},
    "EDC-AI-AGRI-MANAGER-001-V1.0": {"dept":"Agriculture · Campagnes","icon":"wheat","tagline":"Campagnes, rendements, producteurs","suggestions":["Où en est la campagne en cours ?","Compare rendements prévus vs réalisés","Quels producteurs n'ont pas tenu leurs engagements ?","Prépare la prévision de récolte pour septembre"]},
    "EDC-AI-PROD-MANAGER-001-V1.0": {"dept":"Production","icon":"factory","tagline":"Ordres de production, rendements, pertes","suggestions":["Où en sont les ordres de production du jour ?","Pourquoi la ligne 1 s'est-elle arrêtée ?","Taux de perte du mois par produit ?","Propose un plan de rattrapage des OP en retard"]},
    "EDC-AI-STOCK-INVENTORY-001-V1.0": {"dept":"Stocks","icon":"boxes","tagline":"Stocks, lots, ruptures, péremption","suggestions":["Quels articles sont sous le seuil critique ?","Liste les lots proches de l'expiration (J-15)","Prépare le prochain inventaire tournant","Écarts d'inventaire constatés et causes ?"]},
    "EDC-AI-QUAL-QCMANAGER-001-V1.0": {"dept":"Qualité","icon":"shield","tagline":"Contrôles, non-conformités, CAPA, lots","suggestions":["Lots en quarantaine en ce moment ?","Où en sont les actions CAPA en retard ?","Analyse les réclamations qualité du trimestre","Prépare la fiche d'une non-conformité"]},
    "EDC-AI-SALES-MANAGER-001-V1.0": {"dept":"Ventes","icon":"chart","tagline":"Clients, commandes, objectifs, créances","suggestions":["Chiffre d'affaires du mois vs objectif ?","Quels clients sont inactifs depuis 90 jours ?","Créances de plus de 60 jours à relancer ?","Prépare les prévisions de ventes du mois prochain"]},
    "EDC-AI-FIN-FINANCEMANAGER-001-V1.0": {"dept":"Finance · Gestion","icon":"wallet","tagline":"Budgets, trésorerie, écarts, anomalies","suggestions":["Trésorerie déclarée cette semaine ?","Écarts budget vs réalisé par département ?","Détecte les dépenses anormales du mois","Synthèse financière pour la direction"]},
    "EDC-AI-FIN-CHIEFACCOUNTANT-001-V1.0": {"dept":"Finance · Comptabilité","icon":"book","tagline":"Écritures préparées, rapprochements, clôture","suggestions":["Prépare les écritures d'une facture d'achat","Écarts du rapprochement bancaire ?","Calendrier fiscal : prochaines échéances ?","Checklist de clôture du mois"]},
}
for f in sorted(root.rglob("*.md")):
    text = f.read_text(encoding="utf-8")
    m = re.search(r"## PROMPT GÉNÉRÉ\n(.*?)\n---\n\n## CONTRÔLE", text, re.S)
    if not m:
        print("SKIP (no PROMPT GENEREE):", f); continue
    prompt = m.group(1).strip()
    idm = re.search(r"\*\*Identifiant :\*\*\s*([A-Z0-9\-\.]+)", text)
    name = re.search(r"^#\s*(.+?)\s*—\s*EDC-AI", text, re.M)
    aid = idm.group(1)
    agents.append({
        "id": aid,
        "name": name.group(1).strip() if name else aid,
        "file": str(f.relative_to("edc-ai-prompt-library")),
        "prompt": prompt,
        **meta[aid],
    })
out = "// GÉNÉRÉ AUTOMATIQUEMENT par tools/extract_agents.py — ne pas éditer à la main.\nconst AGENTS = " + json.dumps(agents, ensure_ascii=False, indent=2) + ";\n"
pathlib.Path("app/js/agents.js").write_text(out, encoding="utf-8")
print("agents.js:", len(agents), "agents")
