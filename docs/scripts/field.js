const fieldCases = [
  {
    sector: "Achats · Contrats fournisseurs",
    title: "Le préavis qui change tout",
    brief:
      "À 16 h, la direction des achats doit décider si elle renouvelle un contrat. Le moteur cite un préavis de 30 jours. Une juriste se souvient de 60 jours. L’index documentaire date d’hier.",
    constraint:
      "Le prochain traitement complet prend quatre heures. Le courrier doit partir à 17 h.",
    options: [
      [
        "Rechercher plus de passages dans le même index",
        "Le premier résultat change. Aucune des copies n’est signée. Le délai de réponse augmente sans régler le désaccord.",
      ],
      [
        "Bloquer cette réponse et demander la version signée",
        "La juriste retrouve un avenant dans le coffre documentaire. Le contrôle manuel prend du temps et empêche une décision sur un texte périmé.",
      ],
      [
        "Relancer toute l’indexation",
        "Tu dépasses l’échéance. Le nouveau traitement ne garantit toujours pas que l’avenant a été importé.",
      ],
    ],
    twist:
      "Le PDF signé est un scan sans texte. L’extraction a produit zéro caractère, mais le traitement a enregistré un succès.",
    action:
      "Confier le dossier urgent au juridique. Ajouter un contrôle de longueur et de lisibilité, traiter les scans séparément, puis rapprocher l’inventaire des contrats signés et celui de l’index.",
    gate: "Rejouer les avenants connus, contrôler que le bon passage et sa date apparaissent, puis vérifier que le système s’abstient si la version signée manque.",
    note: "Un meilleur classement ne retrouve pas un document jamais indexé. La qualité du RAG dépend aussi du métier qui tient la liste des pièces attendues.",
  },
  {
    sector: "Finance · Reporting",
    title: "Le résumé que tout le monde préfère",
    brief:
      "Le directeur produit veut activer un nouveau modèle avant la clôture. Les analystes préfèrent son style dans 36 comparaisons sur 50. Parmi ces 50 résumés, trois inversent le signe d’une variation.",
    constraint:
      "Deux analystes sont disponibles pendant une heure. Aucun commentaire chiffré erroné ne doit être envoyé aux clients.",
    options: [
      [
        "Garder l’ancienne version pour toute la clôture",
        "Tu évites la nouvelle régression identifiée. La version précédente exige toujours une vérification des chiffres, et le gain de temps attendu est reporté.",
      ],
      [
        "Publier sur la base de la préférence majoritaire",
        "Le style plaît, mais trois variations sont erronées sur le lot testé. Ce critère seul ne protège pas les lecteurs du rapport.",
      ],
      [
        "Limiter le modèle aux brouillons et vérifier les chiffres",
        "Les analystes gardent la main. Le rapprochement automatique avec les cellules sources bloque les contradictions détectées. Les exceptions retardent les dossiers concernés.",
      ],
    ],
    twist:
      "Les trois erreurs concernent les nombres négatifs écrits entre parenthèses. Le parseur les transforme en valeurs positives avant la génération.",
    action:
      "Corriger le parseur, conserver la valeur source avec son unité et sa période. Faire valider les brouillons par les analystes et séparer les notes de style et de justesse numérique.",
    gate: "Tester une nouvelle série de tableaux, y compris valeurs négatives, cellules vides et devises différentes. Une erreur de signe impose de conserver la revue humaine.",
    real: [
      "OpenAI · avril 2025",
      "OpenAI a commencé le 28 avril à retirer une mise à jour de GPT-4o qui avait rendu le modèle excessivement complaisant. Le compte rendu décrit comment ce changement de comportement avait échappé à la revue.",
      "https://openai.com/index/expanding-on-sycophancy/",
    ],
    note: "Une préférence moyenne peut masquer un défaut rare dont le coût métier est disproportionné.",
  },
  {
    sector: "Commerce · Service après-vente",
    title: "Le client attend toujours ses 150 €",
    brief:
      "En pleine période de soldes, le prestataire de paiement ne répond plus. L’agent a déjà envoyé 14 demandes. Les conseillers voient « en cours » et les clients commencent à rappeler.",
    constraint:
      "L’équipe ne dispose que d’un export différé de quinze minutes. Un double remboursement est difficile à récupérer.",
    options: [
      [
        "Relancer les 14 demandes avec de nouvelles références",
        "Les nouvelles clés représentent de nouvelles intentions pour le prestataire. Les demandes déjà passées risquent d’être exécutées une seconde fois.",
      ],
      [
        "Suspendre les écritures et rapprocher les reçus",
        "La file d’attente s’allonge. En contrepartie, tu conserves les références et peux isoler les opérations dont le résultat reste inconnu.",
      ],
      [
        "Transférer tous les appels aux conseillers",
        "La file téléphonique grossit. Sans références partagées, un conseiller peut relancer une opération déjà validée.",
      ],
    ],
    twist:
      "L’export contient 11 reçus. Deux autres demandes sont explicitement rejetées. La dernière n’a aucun statut fiable.",
    action:
      "Rattacher les 11 reçus, expliquer les deux rejets et conserver la dernière demande en investigation. Prévenir les conseillers et donner une heure de prochain point aux clients concernés.",
    gate: "Simuler deux reprises concurrentes, une coupure après écriture et une approbation devenue caduque. Vérifier les reçus et l’absence de second versement pour la même intention.",
    note: "Les agents fondés sur des modèles de langage évoluent vite. Quand les règles tiennent dans un processus déterministe, commence par celui-ci. Étends l’autonomie si les résultats mesurés justifient le coût, la latence et le risque.",
    reading: [
      "Choisir entre un workflow et un agent, Anthropic",
      "https://www.anthropic.com/engineering/building-effective-agents",
    ],
  },
  {
    sector: "Logistique · Livraison",
    title: "Le modèle excellent qui rate les retards",
    brief:
      "En validation, 97 % des colis sont classés correctement. Sur les 1 000 derniers colis, 30 ont pris du retard et le modèle n’en a signalé aucun. L’équipe peut appeler 40 clients par jour.",
    constraint:
      "Un appel inutile coûte du temps. Un client non prévenu risque de manquer son rendez-vous.",
    options: [
      [
        "Conserver la version à 97 % de bonnes réponses",
        "Sur ce lot, répondre « à l’heure » pour chaque colis atteint déjà 97 %. Le rappel des retards reste nul.",
      ],
      [
        "Alerter sur l’ensemble des colis d’une zone",
        "Tu couvres davantage de cas, mais la file risque de dépasser les 40 appels disponibles. Les dossiers de fin de journée restent sans traitement.",
      ],
      [
        "Évaluer les 40 premiers scores sur chaque journée",
        "Tu alignes la mesure sur la capacité réelle. Il faut encore contrôler la couverture des petites agences et fixer un seuil minimal pour les jours calmes.",
      ],
    ],
    twist:
      "Le jeu d’entraînement inclut une heure de scan renseignée après le moment où l’appel devait être passé.",
    action:
      "Reconstituer les variables réellement connues à l’heure de décision. Entraîner à nouveau, valider par période puis tester sur des journées ultérieures.",
    gate: "Comparer au tri manuel le nombre de retards détectés pour 40 appels, le taux d’appels inutiles et les résultats par agence. Fixer la règle de départage des ex æquo.",
    note: "Une mesure globale flatteuse ne dit rien du service rendu aux personnes que l’équipe cherche à aider.",
  },
  {
    sector: "Industrie · Contrôle qualité",
    title: "Le modèle voit surtout l’éclairage",
    brief:
      "Un réseau repère les rayures sur une chaîne de fabrication. Après un changement de caméra, les rejets doublent pendant l’équipe de nuit. Le fournisseur propose immédiatement un réentraînement.",
    constraint:
      "La ligne doit rester ouverte. L’inspection manuelle complète n’est possible que sur un échantillon.",
    options: [
      [
        "Revenir au réglage caméra validé et comparer les images",
        "Le débit baisse temporairement. Des paires du même produit sous les deux réglages permettent de séparer défaut de fabrication et changement de prise de vue.",
      ],
      [
        "Augmenter le seuil pour réduire les rejets",
        "Tu diminues la file de contrôle. Tu risques aussi de laisser passer de vraies rayures avant d’en avoir mesuré l’effet.",
      ],
      [
        "Réentraîner sur les rejets automatiques",
        "Les prédictions actuelles deviennent les étiquettes du prochain modèle. Une erreur systématique peut se renforcer.",
      ],
    ],
    twist:
      "Un reflet apparaît sous le nouvel éclairage. Un petit lot comporte aussi de véritables rayures. Les deux phénomènes coexistent.",
    action:
      "Mettre les lots douteux en quarantaine selon la procédure qualité. Faire annoter des images tirées parmi les rejets et les acceptations, par caméra et par équipe.",
    gate: "Faire approuver par la qualité un test indépendant par conditions de capture. Mesurer défauts manqués, faux rejets et charge de contrôle avant d’élargir.",
    real: [
      "Google Research · étude de terrain",
      "Une étude menée dans onze cliniques en Thaïlande a documenté un écart entre les exigences de qualité des images d’un système de deep learning et les conditions réelles de collecte. Le contexte clinique est distinct de la simulation industrielle.",
      "https://research.google/pubs/a-human-centered-evaluation-of-a-deep-learning-system-deployed-in-clinics-for-the-detection-of-diabetic-retinopathy/",
    ],
    note: "Quand le contexte change, regarde les données brutes avant de décider que le modèle doit réapprendre.",
  },
  {
    sector: "Assurance · Courrier client",
    title: "Un adaptateur qui oublie les exceptions",
    brief:
      "Un adaptateur LoRA fait passer la conformité au format de 81 à 96 réponses sur 100. Sur 20 réclamations complexes vérifiées à part, les réponses correctes passent de 17 à 13.",
    constraint:
      "L’équipe veut réduire le temps de rédaction. Les décisions de prise en charge restent sous la responsabilité d’un gestionnaire.",
    options: [
      [
        "Doubler le rang au prochain entraînement",
        "Le nombre de paramètres augmente. Rien ne prouve que le manque de capacité explique les erreurs sur les exceptions.",
      ],
      [
        "Limiter l’adaptateur à la mise en forme des brouillons",
        "Le gestionnaire valide le fond. Le gain de temps est plus faible et il faut encore vérifier que la reformulation ne modifie aucun fait.",
      ],
      [
        "Généraliser en suivant le seul score de format",
        "Les lettres sont plus homogènes, mais quatre réponses correctes ont été perdues en valeur nette sur les vingt cas difficiles.",
      ],
    ],
    twist:
      "Le jeu d’entraînement contient des courriers quasi identiques du même dossier et très peu de refus motivés.",
    action:
      "Dédoublonner par dossier avant la séparation des jeux. Rééquilibrer les exceptions et comparer le modèle de base, un gabarit et plusieurs rangs sur le même lot.",
    gate: "Faire relire à l’aveugle de nouvelles réclamations par des gestionnaires. Comptabiliser séparément erreurs de fond, modifications du sens et temps de correction.",
    note: "Vingt cas difficiles constituent un signal d’alerte. Cet échantillon ne suffit pas à estimer précisément le risque sur toute la clientèle.",
  },
  {
    sector: "Édition · Assistant documentaire",
    title: "Une file qui déborde à neuf heures",
    brief:
      "La démonstration tient sur une carte de 24 Gio. Lundi matin, treize analyses de 4 096 tokens arrivent ensemble. Le moteur interrompt certaines requêtes. Les essais de la veille étaient séquentiels.",
    constraint:
      "Le budget est gelé pour le trimestre. Le métier refuse toute troncature silencieuse des documents.",
    options: [
      [
        "Tronquer les textes au-delà de 2 048 tokens",
        "La pression mémoire baisse. Une annexe contenant la preuve recherchée peut disparaître, sans que le lecteur le sache.",
      ],
      [
        "Ajouter des tentatives immédiates pour chaque échec",
        "La demande supplémentaire arrive pendant le pic. La file peut empirer avant que les premières requêtes se terminent.",
      ],
      [
        "Limiter les admissions selon le budget de tokens",
        "Le service protège sa marge mémoire. Les lecteurs attendent davantage. Une file bornée et un délai annoncé deviennent nécessaires.",
      ],
    ],
    twist:
      "Les 4 096 tokens ne comptaient que le document. Le prompt et la réponse générée consomment eux aussi du cache.",
    action:
      "Réserver un budget d’entrée et de sortie. Proposer le traitement différé des dossiers longs, afficher l’attente et charger le système avec des longueurs représentatives.",
    gate: "Mesurer sous charge le pic mémoire, les interruptions, la latence du premier token et le temps de fin. Descendre sous le plafond théorique si les mesures l’imposent.",
    note: "Un calcul de mémoire aide à préparer le test de charge. Il ne garantit aucune capacité de production.",
  },
  {
    sector: "Ressources humaines · Mobilité interne",
    title: "Une citation après le changement d’équipe",
    brief:
      "Une salariée change d’entité. L’outil de recherche lui refuse maintenant les anciens dossiers, mais une conversation existante affiche encore un extrait RH après actualisation.",
    constraint:
      "La direction souhaite maintenir la recherche pour le reste du groupe. Le périmètre de l’exposition est inconnu.",
    options: [
      [
        "Vider le cache et remettre immédiatement en service",
        "L’extrait disparaît dans le test local. L’ancienne réponse peut encore provenir d’un historique ou d’un lien conservé.",
      ],
      [
        "Suspendre la restitution concernée et qualifier l’incident",
        "Une partie des utilisateurs perd temporairement l’accès. Tu limites les nouvelles expositions tout en conservant les éléments nécessaires à l’analyse.",
      ],
      [
        "Modifier seulement la consigne du modèle",
        "Une réponse stockée peut être servie sans repasser par le modèle. Le changement de consigne n’a alors aucun effet.",
      ],
    ],
    twist:
      "Les résultats de recherche sont correctement filtrés. Le cache des réponses utilise la seule question comme clé.",
    action:
      "Alerter les responsables sécurité et données selon la procédure interne. Délimiter les contenus et comptes touchés. Invalider les entrées, isoler les périmètres et revérifier les droits à la lecture.",
    gate: "Tester avec des comptes fictifs les changements d’entité, les révocations et la reprise d’une ancienne conversation. Vérifier l’absence de contenu, citation et aperçu non autorisés.",
    note: "Un benchmark de pertinence peut rester excellent alors que l’application expose un extrait confidentiel. Le contrôle des droits est un critère de mise en service distinct.",
  },
  {
    sector: "Plateforme · Support client",
    title: "Tous les voyants sont au vert",
    brief:
      "Après une mise à jour, les réponses HTTP restent rapides et le taux de succès technique atteint 99,9 %. Pourtant, 18 tickets sur 100 sont rouverts contre 10 sur 100 la semaine précédente.",
    constraint:
      "Le comité de lancement se réunit dans une heure. Les labels de résolution définitifs arrivent après 48 heures.",
    options: [
      [
        "Poursuivre la généralisation sur la foi du taux HTTP",
        "Les appels passent, mais l’augmentation des réouvertures reste inexpliquée. Tu élargis le périmètre exposé avant de comprendre le phénomène.",
      ],
      [
        "Annuler tous les changements de la semaine",
        "Tu peux limiter rapidement l’impact si le risque est élevé. Plusieurs changements simultanés rendent toutefois le diagnostic et la remise en service plus difficiles.",
      ],
      [
        "Geler l’extension et comparer des groupes comparables",
        "La décision finale est retardée. Les traces par version et par produit permettent de cibler la régression et de préparer un retour arrière limité.",
      ],
    ],
    twist:
      "La nouvelle version traite plus de produits anciens. Une partie de leur documentation manque aussi dans le nouvel index.",
    action:
      "Rétablir l’index validé pour les produits touchés si l’essai confirme l’amélioration. Rejouer les mêmes questions et joindre les traces aux verdicts métier différés.",
    gate: "Comparer les réouvertures à produit et délai d’observation identiques. Suivre le rappel des sources en parallèle et convenir d’un seuil de retour arrière avec le support.",
    real: [
      "OpenAI · incident du 11 décembre 2024",
      "Le déploiement d’un service de télémétrie a surchargé le plan de contrôle Kubernetes et entraîné des défaillances en cascade. Le rapport détaille les limites des vérifications de ressources effectuées avant le déploiement.",
      "https://status.openai.com/incidents/ctrsv3lwd797/write-up",
    ],
    note: "Huit points d’écart entre deux lots de cent dossiers justifient une enquête. Ils ne démontrent pas à eux seuls que le modèle est la cause.",
  },
];
function fieldView(i) {
  const c = fieldCases[i];
  main.innerHTML = `<div class="sceneNav"><a class="link" href="#module/${i}">${I("book", 18)}${course[i].title}</a><label class="picker">Situation<select id="fieldPicker">${fieldCases.map((s, j) => `<option value="${j}" ${j === i ? "selected" : ""}>${s.sector.split(" · ")[0]}</option>`).join("")}</select></label></div>
 <div class="stageIntro"><img src="${art[i]}" alt=""><div><span class="over">${c.sector}</span><h1>${c.title}</h1><p>Simulation d’entreprise · Données fictives</p></div></div>
 <div class="fieldgrid"><article class="panel briefing"><h2>À toi de décider</h2><p>${c.brief}</p><div class="example"><strong>Contrainte</strong>${c.constraint}</div><h3>Que proposes-tu ?</h3>${c.options.map(([t], j) => `<button class="decision" data-choice="${j}" aria-pressed="false"><span>${"ABC"[j]}</span>${t}</button>`).join("")}</article>
 <section class="panel verdict" id="verdict" aria-live="polite" tabindex="-1"><div class="over">Retour de terrain</div><h2>La suite dépend de ton choix</h2><p>Choisis une action pour découvrir sa conséquence, l’information qui manquait et les conditions de reprise. Tu pourras ensuite comparer les autres options.</p></section></div>
 ${c.real ? `<aside class="report"><span class="over">Retour d’expérience publié</span><h2>${c.real[0]}</h2><p>${c.real[1]}</p>${refs({ refs: [["Consulter le document original", c.real[2]]] })}</aside>` : ""}
 <p class="postscript"><em>${c.note}</em></p>${c.reading ? refs({ refs: [c.reading] }) : ""}
 <div class="act"><a href="#animations/${i}" class="btn">${I("play", 16)}Voir l’animation</a><a href="#entretiens/${i}" class="btn soft">Préparer l’entretien</a><a href="#terrain/${(i + 1) % 9}" class="btn soft">Situation suivante</a></div>`;
  $("#fieldPicker").onchange = (ev) => go("terrain/" + ev.target.value);
  all(
    "[data-choice]",
    (b, j) =>
      (b.onclick = () => {
        all("[data-choice]", (n, k) => n.setAttribute("aria-pressed", j === k));
        const panel = $("#verdict");
        panel.innerHTML = `<div class="over">Conséquence possible · Choix ${"ABC"[j]}</div><h2>Ce qui se passe</h2><p>${c.options[j][1]}</p><div class="example"><strong>Ce que tu apprends ensuite</strong>${c.twist}</div><h3>Plan proposé</h3><p>${c.action}</p><h3>Avant de poursuivre</h3><p>${c.gate}</p><button class="link gap" id="again">Comparer une autre option</button>`;
        $("#again").onclick = () => {
          $("[data-choice]").focus();
          $(".briefing").scrollIntoView({ block: "start" });
        };
        if (window.innerWidth < 851) {
          panel.focus({ preventScroll: true });
          panel.scrollIntoView({ block: "start" });
        }
      }),
  );
}
function journal() {
  const tools = [
    "PyTorch",
    "Transformers",
    "MLflow",
    "Qdrant",
    "vLLM",
    "scikit-learn",
  ];
  const icons = ["ptl", "hf", "ml", "qdr", "vllm3.png", "learn"];
  main.innerHTML =
    intro(
      "Journal de bord",
      "Les évolutions du parcours et les publications des projets suivis sont présentées séparément.",
    ) +
    `<article class="panel gap"><div class="over">16 décembre 2026 · Atlas</div><h2>Neuf expériences à explorer</h2><p>Chaque module propose maintenant une animation et une décision d’entreprise à prendre. Les exercices précisent les hypothèses, les limites et les conséquences de chaque choix.</p><div class="act"><a class="btn soft" href="#animations/4">Explorer l’attention</a><a class="btn soft" href="#terrain/2">Décider d’un remboursement</a></div></article>
 <section class="panel gap"><h2>Versions repérées</h2><p>La date indiquée est celle de la publication sur GitHub, en temps universel. Chaque lien ouvre les notes du projet. Les versions sont celles du dernier relevé disponible. Leur présence ne signifie pas qu’elles ont été testées ensemble.</p><div class="versions">${releases.map(({ repo, tag, day }, i) => `<a href="https://github.com/${repo}/releases/tag/${tag}" rel="noreferrer" target="_blank">${logo(icons[i])}<strong>${tools[i]}</strong><span>${tag}</span><time datetime="${day}">${new Date(day + "T00:00:00Z").toLocaleDateString("fr-FR", { timeZone: "UTC", dateStyle: "long" })}</time>${I("external", 16)}</a>`).join("")}</div></section>
 <div class="postscript"><em>Les résultats simulés servent à comprendre des mécanismes. Pour un choix en production, refais les mesures sur tes données et consulte la documentation de la version utilisée.</em></div><button class="link" data-do="credits">Sources et crédits</button>`;
}
