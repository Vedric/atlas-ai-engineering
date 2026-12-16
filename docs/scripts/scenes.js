// Each scene connects a worked example with two vocabulary entries and two interview cases.
const scenes = [
  {
    title: "Pourquoi ces deux phrases se ressemblent-elles ?",
    lead: "Un client écrit « Je veux arrêter mon abonnement ». Le contrat parle de résiliation. Comment retrouver la bonne clause sans mot en commun ?",
    control: ["Angle entre les deux vecteurs", 0, 180, 5, 30, "°"],
    steps: [
      [
        "Traduire la question",
        "Le modèle d’embedding code la demande en nombres. Pour rendre le calcul visible, notre requête fictive est un vecteur horizontal de longueur 1.",
      ],
      [
        "Placer la clause",
        "Le deuxième vecteur représente une clause du contrat. Déplace le curseur. L’angle change, sa longueur reste égale à 1.",
      ],
      [
        "Projeter sur la requête",
        "Le trait pointillé tombe sur l’axe horizontal. L’abscisse du pied donne le cosinus. À 90°, il vaut zéro. Au-delà, il devient négatif.",
      ],
      [
        "Vérifier le document",
        "Même très proche, une ancienne clause peut annoncer 30 jours au lieu des 60 jours en vigueur. Filtre le contrat, la version et les droits avant de citer le texte.",
      ],
    ],
    limit:
      "Ces coordonnées sont inventées pour montrer la géométrie. Un cosinus de 0,87 ne signifie pas 87 % de chances que la réponse soit vraie.",
    defs: [
      [
        "Similarité cosinus",
        "Pour deux vecteurs non nuls, divise leur produit scalaire par le produit de leurs normes euclidiennes. Le résultat varie de −1 à 1.",
        "Les vecteurs (1, 0) et (3, 4) ont un produit scalaire de 3 et des normes de 1 et 5. Leur similarité vaut 0,6.",
      ],
      [
        "Normalisation L2",
        "On divise un vecteur non nul par sa longueur. Sa direction reste la même et sa norme devient 1.",
        "(3, 4) devient (0,6 , 0,8). Sur des vecteurs unitaires, le produit scalaire donne directement la similarité cosinus.",
      ],
    ],
    qa: [
      [
        "Un cosinus de 0,82 suffit-il pour répondre ?",
        "Je teste ce seuil sur des requêtes annotées du même domaine. Je compare réponses étayées, erreurs et refus. Un score change de sens avec le modèle, le corpus et la requête.",
      ],
      [
        "Que faire si la clause la plus proche est périmée ?",
        "Je filtre les versions valides à la date demandée, avec les droits du demandeur. Je contrôle l’avenant et la date d’effet. Si plusieurs versions restent incompatibles, je cite le conflit et demande une précision.",
      ],
    ],
    ref: [
      "Similarité cosinus dans scikit-learn",
      "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html",
    ],
  },
  {
    title: "D’où vient ce chiffre ?",
    lead: "Le rapport indique 12 M€ de ventes, une hausse de 8 % et une marge stable. Le résumé affirme que la hausse vient de l’Italie. Peut-on le publier ?",
    control: [
      "Contenu du résumé",
      [
        "Deux faits vérifiés",
        "Les trois faits vérifiés",
        "Les trois faits et une cause inventée",
        "Aucune affirmation",
      ],
      2,
    ],
    steps: [
      [
        "Lire la source",
        "Le rapport fournit trois faits. Le pays responsable de la hausse n’y figure pas. Ces trois faits forment la liste attendue pour cet exercice.",
      ],
      [
        "Séparer les affirmations",
        "Isole les propositions qui peuvent être vérifiées individuellement. Dire que les ventes progressent grâce à l’Italie ajoute une cause distincte de la progression.",
      ],
      [
        "Chercher les preuves",
        "Relie chaque affirmation à un fait du rapport. En l’absence de justification, marque la cause comme non étayée. Elle pourrait être vraie ailleurs.",
      ],
      [
        "Comparer deux scores",
        "Sélectionne deux faits vérifiés. La fidélité devient parfaite, mais la marge manque. Avec une réponse vide, la fidélité reste indéfinie.",
      ],
    ],
    limit:
      "La couverture utilise ici trois faits distincts équipondérés. La fidélité mesure le soutien du texte source, qui peut lui-même comporter une erreur.",
    defs: [
      [
        "Affirmation atomique",
        "Proposition assez précise pour être confirmée ou infirmée séparément.",
        "« Le panier moyen progresse de 5 % grâce à une campagne » contient une évolution chiffrée et une explication causale.",
      ],
      [
        "Couverture des faits",
        "Part des faits de référence distincts correctement restitués dans la réponse. On définit les faits attendus avant le test.",
        "Restituer le montant et la hausse en omettant la marge couvre deux des trois faits, même si le montant est répété.",
      ],
    ],
    qa: [
      [
        "Comment une réponse fidèle peut-elle être incorrecte ?",
        "Elle peut citer parfaitement un rapport périmé. Je contrôle la période, le périmètre et la fiabilité du document, puis je vérifie le contenu à partir d’une référence indépendante.",
      ],
      [
        "Comment évaluer un assistant qui s’abstient trop souvent ?",
        "Je sépare les demandes avec et sans réponse documentée. Je mesure les refus injustifiés dans le premier groupe et les inventions dans le second. Une moyenne globale peut masquer l’un des deux problèmes.",
      ],
    ],
    ref: [
      "Fidélité dans Ragas",
      "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/",
    ],
  },
  {
    title: "Un remboursement, deux tentatives",
    lead: "Hermès transmet une demande de 150 €. Le réseau coupe avant la réponse de la boutique. Que doit faire l’agent ?",
    control: [
      "Preuve disponible après la coupure",
      [
        "Reçu retrouvé",
        "Statut toujours inconnu",
        "Échec définitif sans débit",
      ],
      0,
    ],
    steps: [
      [
        "Fixer une intention",
        "Le conseiller autorise 150 € sur la commande 42. On enregistre une référence d’opération unique liée au montant, à la devise et au bénéficiaire.",
      ],
      [
        "Envoyer la demande",
        "Le service de paiement reçoit la demande. Dans ce scénario, la réponse n’arrive jamais. L’absence de réponse ne révèle pas si l’opération a abouti.",
      ],
      [
        "Réconcilier les états",
        "Consulte le service avec la référence de départ. Le reçu, un état inconnu ou un échec confirmé exigent des décisions différentes. Choisis l’un de ces cas.",
      ],
      [
        "Décider de la reprise",
        "Rends le reçu disponible ou conserve l’état en attente. Après un échec confirmé sans effet, suis le contrat de reprise du fournisseur et revérifie l’autorisation.",
      ],
    ],
    limit:
      "Le service est simulé. Selon le fournisseur, une même clé peut rejouer une erreur, expirer ou ne couvrir que certains appels. Un checkpoint seul ne garantit pas une exécution unique.",
    defs: [
      [
        "Réconciliation",
        "On compare l’état local à une source faisant autorité pour résoudre un désaccord ou une incertitude.",
        "Un paiement reste en attente après une coupure. Rattache le reçu du prestataire à l’opération avant tout nouvel envoi.",
      ],
      [
        "Effet de bord",
        "Modification observable en dehors du calcul, comme l’envoi d’un message ou l’écriture d’une commande.",
        "Recalculer une remise ne débite rien. Déclencher le remboursement nécessite une protection contre les doublons.",
      ],
    ],
    qa: [
      [
        "Un checkpoint empêche-t-il les doubles paiements ?",
        "Il garde l’état du traitement. Une coupure peut survenir entre l’écriture externe et la sauvegarde. Je combine clé métier, protection côté prestataire et réconciliation avant reprise.",
      ],
      [
        "Comment réagir si le montant change après validation ?",
        "Je lie la décision aux paramètres approuvés. Toute modification crée une nouvelle intention et exige une nouvelle validation. Je vérifie d’abord le statut de la demande d’origine.",
      ],
    ],
    ref: [
      "Requêtes idempotentes chez Stripe",
      "https://docs.stripe.com/api/idempotent_requests",
    ],
  },
  {
    title: "Qui reçoit une alerte ?",
    lead: "Parmi vingt dossiers de support, cinq sont urgents. Un faux signal coûte 4 € et une urgence manquée coûte 15 €. Où placer le seuil ?",
    control: ["Seuil de déclenchement", 0, 100, 5, 50, " %"],
    steps: [
      [
        "Ranger les scores",
        "Chaque ligne de points représente un groupe dont le statut réel est connu. Les dossiers les plus à droite ont le score le plus élevé.",
      ],
      [
        "Décider qui alerter",
        "Le seuil sépare les dossiers. Tous ceux dont le score atteint ou dépasse la limite déclenchent une alerte, y compris en cas d’égalité.",
      ],
      [
        "Examiner les erreurs",
        "À gauche du seuil, les urgences sont manquées. À droite, les dossiers ordinaires consomment du temps. Bouge la limite et regarde les deux groupes.",
      ],
      [
        "Chiffrer le compromis",
        "Multiplie chaque erreur par son coût et additionne. Compare 30 %, 50 % et 80 %. Un seuil ajusté sur ce lot doit ensuite être confirmé sur un jeu indépendant.",
      ],
    ],
    limit:
      "Les coûts viennent de cet exercice. Les scores ne sont pas nécessairement des probabilités calibrées. Les points sont décalés verticalement pour rester visibles.",
    defs: [
      [
        "Seuil de décision",
        "Limite qui transforme un score continu en décision. La règle en cas d’égalité doit être explicite.",
        "Avec une règle inclusive et un seuil de 50 %, un score de 50 % déclenche une alerte.",
      ],
      [
        "Coût des erreurs",
        "Somme des conséquences pondérées par type d’erreur dans le périmètre étudié.",
        "Trois fausses alertes à 4 € et deux urgences manquées à 15 € représentent 42 €.",
      ],
    ],
    qa: [
      [
        "Une meilleure précision suffit-elle pour déployer ?",
        "Je vérifie le nombre de cas manqués et le coût complet. Un seuil très strict peut ne déclencher qu’une alerte correcte sur cinq urgences, soit 100 % de précision et 20 % de rappel.",
      ],
      [
        "Pourquoi réserver un jeu de test après avoir choisi le seuil ?",
        "Le seuil a été choisi pour bien fonctionner sur la validation. Le tester sur ce même lot favorise une estimation optimiste. Je le fige avant de mesurer sur des données indépendantes.",
      ],
    ],
    ref: [
      "Choisir un seuil avec scikit-learn",
      "https://scikit-learn.org/stable/modules/classification_threshold.html",
    ],
  },
  {
    title: "Où se porte l’attention ?",
    lead: "Dans « Le train arrive », comment une tête d’attention mélange-t-elle les informations disponibles à la position du mot « arrive » ?",
    control: ["Score mis à l’échelle de « train »", -3, 5, 0.5, 2, ""],
    steps: [
      [
        "Choisir une position",
        "On étudie la position « arrive » dans une seule tête causale. Ces trois mots tiennent lieu de tokens. À cette position, on peut regarder les trois, y compris le token courant.",
      ],
      [
        "Comparer requête et clés",
        "Les produits scalaires ont déjà été divisés par la racine de la dimension des clés. Les scores de « Le » et « arrive » valent 0 et 1. Modifie celui de « train ».",
      ],
      [
        "Normaliser avec softmax",
        "On exponentie les scores puis on divise par la somme. Les poids sont positifs et leur somme vaut 1 avant arrondi. Ajouter la même constante aux trois scores ne changerait rien.",
      ],
      [
        "Combiner les valeurs",
        "On fait la somme pondérée des valeurs fictives 1, 4 et 2. Déplace le curseur. Quand « train » domine, la sortie se rapproche de 4.",
      ],
    ],
    limit:
      "Une seule coordonnée de sortie est illustrée, sans dropout ni projection finale. Le poids d’attention ne donne ni l’importance causale d’un mot ni sa probabilité d’être généré.",
    defs: [
      [
        "Softmax",
        "Transformation de scores réels en poids positifs dont la somme vaut 1. Le poids i vaut exp(sᵢ) divisé par la somme des exponentielles.",
        "Si trois scores sont identiques, chacun reçoit un tiers du poids, même si ces scores sont négatifs.",
      ],
      [
        "Masque causal",
        "Règle qui interdit à une position d’utiliser les tokens situés après elle dans une séquence autorégressive.",
        "Dans « Le train arrive », la position de « train » peut utiliser « Le » et « train ». Le mot « arrive » reste masqué.",
      ],
    ],
    qa: [
      [
        "Pourquoi diviser les scores par la racine de la dimension des clés ?",
        "Sous des hypothèses simples de composantes indépendantes, centrées et de variance unitaire, la variance du produit scalaire croît avec la dimension. Cette mise à l’échelle réduit le risque de saturation du softmax.",
      ],
      [
        "Que se passe-t-il si on ajoute 100 à tous les scores ?",
        "Le résultat mathématique du softmax reste identique car le facteur exp(100) se simplifie. Pour éviter les débordements numériques, je soustrais le score maximal avant d’exponentier.",
      ],
    ],
    ref: [
      "Vaswani et coll., Attention Is All You Need, section 3.2",
      "https://arxiv.org/abs/1706.03762",
    ],
  },
  {
    title: "Combien de poids faut-il adapter ?",
    lead: "Pour classer des demandes de voyage, tu adaptes une projection de 4 096 entrées vers 4 096 sorties. Que change le rang de LoRA ?",
    control: [
      "Rang de l’adaptateur",
      ["2", "4", "8", "16", "32", "64", "128"],
      2,
    ],
    steps: [
      [
        "Geler la projection",
        "La matrice W contient 4 096 × 4 096 valeurs. Les poids d’origine ne changent pas pendant l’adaptation.",
      ],
      [
        "Réduire la dimension",
        "Une matrice A transforme le vecteur d’entrée de dimension 4 096 en un vecteur de dimension r. Son nombre de lignes dépend du rang choisi.",
      ],
      [
        "Revenir à la sortie",
        "La matrice B transforme ces r valeurs en 4 096 composantes. La correction B × A possède un rang au plus égal à r.",
      ],
      [
        "Ajouter la correction",
        "La projection adaptée devient W + s × B × A, où s est le facteur d’échelle. Double le rang et observe le nombre de paramètres entraînables.",
      ],
    ],
    limit:
      "Les silhouettes des matrices sont schématiques. Le calcul porte sur une projection carrée, sans biais ni autre poids entraînable. Le gain de qualité se mesure sur un test indépendant.",
    defs: [
      [
        "Rang d’une matrice",
        "Dimension de l’espace engendré par ses colonnes. Une correction qui passe par r dimensions intermédiaires a un rang au plus égal à r.",
        "Si deux colonnes sont identiques et non nulles dans une matrice à deux colonnes, son rang vaut 1.",
      ],
      [
        "Poids gelés",
        "Paramètres exclus des mises à jour pendant l’entraînement. Ils participent encore au calcul de la sortie.",
        "Avec LoRA, on peut conserver la projection de base et enregistrer seulement les petites matrices apprises.",
      ],
    ],
    qa: [
      [
        "Avec une projection rectangulaire, combien de paramètres LoRA ajoute-t-il ?",
        "Pour une matrice de sortie m par entrée n, on entraîne A de taille r par n et B de taille m par r. On ajoute donc r × (m + n) poids, hors biais.",
      ],
      [
        "Le nombre de paramètres entraînables prédit-il la mémoire de formation ?",
        "Il renseigne sur une partie des gradients et des états d’optimisation. Je compte aussi les poids gelés, activations, buffers et formats numériques, puis je mesure le pic sur un lot représentatif.",
      ],
    ],
    ref: ["Hu et coll., LoRA, section 4", "https://arxiv.org/abs/2106.09685"],
  },
  {
    title: "Pourquoi la mémoire se remplit-elle ?",
    lead: "Une carte de 24 Gio héberge un modèle fictif de huit milliards de paramètres en 16 bits. Plusieurs lecteurs ouvrent un document de 4 096 tokens chacun.",
    control: ["Séquences actives", 1, 24, 1, 8, ""],
    steps: [
      [
        "Charger le modèle",
        "Huit milliards de paramètres à deux octets occupent 16 milliards d’octets. En divisant par 2³⁰, on obtient environ 14,90 Gio.",
      ],
      [
        "Réserver de la place",
        "On prévoit 3 Gio pour le moteur et ses espaces de travail. C’est une hypothèse fixe de la simulation.",
      ],
      [
        "Conserver les clés et valeurs",
        "Le cache ajoute 2 × 32 couches × 8 têtes KV × 128 composantes × 2 octets, soit 128 Kio par token et 0,5 Gio par séquence de 4 096 tokens.",
      ],
      [
        "Tester la concurrence",
        "Passe de douze à treize séquences. Le total franchit 24 Gio alors que les poids restent identiques. Une génération plus longue ferait aussi croître ce cache.",
      ],
    ],
    limit:
      "Cache dense sans partage de préfixe, fenêtre glissante ni déchargement. Les réservations du moteur, la fragmentation et les allocations temporaires réelles doivent être mesurées.",
    defs: [
      [
        "Tête KV",
        "Groupe de clés et valeurs mis à disposition des requêtes d’attention. Plusieurs têtes de requête peuvent se partager une tête KV.",
        "Avec 32 têtes de requête et 8 têtes KV réparties en groupes égaux, quatre têtes de requête partagent les mêmes clés et valeurs.",
      ],
      [
        "Gibioctet (Gio)",
        "Un gibioctet vaut 2³⁰ octets. Un gigaoctet décimal vaut 10⁹ octets.",
        "16 milliards d’octets représentent 16 Go ou environ 14,90 Gio. L’unité change le nombre affiché, pas l’allocation.",
      ],
    ],
    qa: [
      [
        "Pourquoi quantifier les poids ne réduit-il pas toujours le cache KV ?",
        "Le format des clés et valeurs peut rester en 16 bits quand les poids passent à 4 bits. Je vérifie les paramètres du moteur et mesure chaque allocation séparément.",
      ],
      [
        "Doubler le contexte ou doubler le nombre de séquences revient-il au même ?",
        "Pour ce cache dense sans partage, les deux doublent le nombre de tokens conservés à l’instant considéré. Les coûts de calcul et la latence peuvent différer car les longueurs et l’ordonnancement changent.",
      ],
    ],
    ref: [
      "Stratégies de cache dans Transformers",
      "https://huggingface.co/docs/transformers/main/en/kv_cache",
    ],
  },
  {
    title: "Qui peut lire ce dossier ?",
    lead: "L’assistant d’une école cherche une attestation dans l’espace Athènes. Un résultat très proche appartient à une autre école. Le service peut-il le montrer ?",
    control: [
      "Situation de la demande",
      [
        "Même école et droit de lecture",
        "Autre école",
        "Droit de lecture révoqué",
        "Décision indisponible",
      ],
      1,
    ],
    steps: [
      [
        "Établir l’identité",
        "Le service déduit l’école et les permissions à partir de la session vérifiée. Le texte de la demande ne peut pas attribuer un droit.",
      ],
      [
        "Identifier le dossier",
        "On compare les métadonnées de la ressource et le droit de lecture actuel. Le contenu du dossier reste inaccessible tant que la décision n’est pas favorable.",
      ],
      [
        "Appliquer la règle",
        "Il faut une décision disponible, la même école et un droit actif. Essaie les quatre situations. Un refus empêche aussi de transmettre le texte au modèle.",
      ],
      [
        "Limiter la réponse",
        "En cas d’accord, ne rendre que les champs autorisés de l’attestation. En cas de refus, ne révéler aucune donnée privée. Journaliser la décision avec le minimum de métadonnées.",
      ],
    ],
    limit:
      "Cette règle fictive est volontairement réduite à trois contrôles. En production, la décision et son application se font côté serveur pour chaque ressource, y compris au retour du cache.",
    defs: [
      [
        "Décision de politique",
        "Évaluation d’une action à partir d’attributs de confiance. La décision et l’application effective de la décision sont deux opérations distinctes.",
        "Un moteur renvoie « refusé ». Le service documentaire doit encore empêcher la lecture et ne produire aucun extrait.",
      ],
      [
        "Refus par défaut",
        "Choix de bloquer une action protégée si aucune règle ne l’autorise explicitement.",
        "Une réponse manquante du service de droits laisse l’attestation inaccessible jusqu’à la résolution du problème.",
      ],
    ],
    qa: [
      [
        "Pourquoi contrôler une citation après le classement ?",
        "Un document peut changer de droits entre l’indexation et l’affichage. Je filtre dès la recherche et revérifie l’accès avant de rendre l’extrait, le lien ou le fichier.",
      ],
      [
        "Comment tester une révocation pendant une conversation ?",
        "Je crée un dossier fictif, vérifie l’accès, retire le droit puis répète la demande dans la même session. Je contrôle aussi le cache, l’historique transmis et les liens de téléchargement.",
      ],
    ],
    ref: [
      "Politiques et refus par défaut dans Open Policy Agent",
      "https://www.openpolicyagent.org/docs/policy-language",
    ],
  },
  {
    title: "Où sont passées les millisecondes ?",
    lead: "Le service lance une recherche documentaire et une vérification du catalogue en parallèle. Il attend les deux avant de générer la réponse.",
    control: ["Durée de la recherche", 50, 650, 25, 200, " ms"],
    steps: [
      [
        "Démarrer les tâches",
        "Les deux appels démarrent à l’instant zéro. La recherche a une durée réglable. Le catalogue prend toujours 300 ms.",
      ],
      [
        "Repérer l’attente",
        "La génération exige les deux résultats. Elle démarre à la fin de la branche la plus lente. La jonction attend la branche la plus lente.",
      ],
      [
        "Générer le texte",
        "La génération ajoute exactement 400 ms dans cet exercice. Sa barre commence lorsque les deux autres se terminent.",
      ],
      [
        "Optimiser le bon appel",
        "Réduis la recherche de 200 à 100 ms. Le temps global reste identique. Passe ensuite à 500 ms. La recherche détermine alors le début de la génération.",
      ],
    ],
    limit:
      "Les appels sont synchronisés au départ, sans contention ni surcoût. Une trace réelle peut inclure des files, des tentatives et des appels asynchrones hors du chemin critique.",
    defs: [
      [
        "Chemin critique",
        "Suite de dépendances dont la durée détermine le premier instant possible de fin du traitement considéré.",
        "Si les branches de 200 et 300 ms démarrent ensemble, puis une synthèse prend 400 ms, le total vaut 700 ms.",
      ],
      [
        "Durée cumulée",
        "Somme des durées des opérations observées, y compris celles qui se chevauchent dans le temps.",
        "Deux appels indépendants de 300 ms exécutés simultanément cumulent 600 ms de travail pour 300 ms écoulées.",
      ],
    ],
    qa: [
      [
        "Peut-on additionner les latences p95 des différents services ?",
        "Le p95 de chaque service peut correspondre à des requêtes différentes. Je mesure le p95 de bout en bout sur les requêtes complètes puis j’étudie la répartition des traces lentes.",
      ],
      [
        "Pourquoi une optimisation locale de 100 ms reste-t-elle invisible ?",
        "Si l’appel est parallèle à une autre branche plus lente, sa réduction ne décale pas la jonction. Je repère d’abord le chemin critique sur un échantillon de requêtes réellement lentes.",
      ],
    ],
    ref: [
      "Traces distribuées dans OpenTelemetry",
      "https://opentelemetry.io/docs/concepts/signals/traces/",
    ],
  },
];
scenes.forEach((s, i) => {
  const unit = course[i];
  unit.qa.push(...s.qa);
  unit.defs.push(...s.defs);
  if (!unit.refs.some(([, url]) => url === s.ref[1])) unit.refs.push(s.ref);
});
