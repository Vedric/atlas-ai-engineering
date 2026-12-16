// An episode has six timed shots. The classroom and the export use the same clock.
const Films = (() => {
  const starts = [0, 6, 14, 22, 30, 38],
    duration = 46;
  const ids = [
    "aws",
    "azure",
    "gcp",
    "cosine",
    "grounding",
    "retry",
    "threshold",
    "attention",
    "lora",
    "memory",
    "access",
    "latency",
  ];
  const fr = [
    [
      "AWS · Bedrock",
      "À qui appartient la source ?",
      "Identité",
      "Indexation",
      "Filtrage",
      "Révocation",
      "Le cache ne donne aucun droit",
    ],
    [
      "Azure · AI Search",
      "Deux pistes, une clause",
      "Texte",
      "Vecteurs",
      "Fusion RRF",
      "Classement",
      "Un rang, pas une certitude",
    ],
    [
      "Google Cloud · Gemini",
      "La vague des retries",
      "Premier appel",
      "Amplification",
      "Full jitter",
      "Délai maximal",
      "Protéger le trafic interactif",
    ],
    [
      "RAG · Embeddings",
      "L’angle de la question",
      "La requête",
      "Le passage",
      "La projection",
      "L’angle droit",
      "Proximité ≠ probabilité",
    ],
    [
      "Évaluation · Grounding",
      "Le chiffre de trop",
      "Le rapport",
      "Le résumé",
      "La couverture",
      "La cause inventée",
      "Deux mesures distinctes",
    ],
    [
      "Agents · Idempotence",
      "Un seul remboursement",
      "Une intention",
      "La rupture",
      "Le rapprochement",
      "La preuve",
      "Un timeout laisse un doute",
    ],
    [
      "Classification · Coût",
      "Le prix d’une alerte",
      "Le seuil",
      "Le bilan",
      "Un seuil plus élevé",
      "Un seuil plus bas",
      "Décider avec le métier",
    ],
    [
      "Transformers · Attention",
      "Le poids d’un mot",
      "Les scores",
      "Le décalage",
      "La normalisation",
      "La somme pondérée",
      "Une sortie de 3,24 environ",
    ],
    [
      "Fine-tuning · LoRA",
      "Deux matrices suffisent",
      "La base",
      "Le premier facteur",
      "Le second facteur",
      "Le décompte",
      "Le rang a un coût",
    ],
    [
      "Inférence · KV cache",
      "La treizième séquence",
      "Les poids",
      "La réserve",
      "Le cache",
      "Le dépassement",
      "Une estimation à profiler",
    ],
    [
      "Sécurité · Autorisation",
      "La porte des archives",
      "L’identité",
      "Le périmètre",
      "La décision",
      "La révocation",
      "Refuser en cas de doute",
    ],
    [
      "Observabilité · Traces",
      "Le temps invisible",
      "Le départ",
      "La jointure",
      "La mauvaise cible",
      "Le chemin critique",
      "Mesurer le chemin critique",
    ],
  ];
  const en = [
    [
      "AWS · Bedrock",
      "Whose source is it?",
      "Identity",
      "Indexing",
      "Filtering",
      "Revocation",
      "A cache grants no rights",
    ],
    [
      "Azure · AI Search",
      "Two paths to a clause",
      "Text",
      "Vectors",
      "Reciprocal Rank Fusion",
      "Ranking",
      "Rank is not confidence",
    ],
    [
      "Google Cloud · Gemini",
      "A wave of retries",
      "Initial calls",
      "Amplification",
      "Full jitter",
      "Deadline",
      "Protect interactive traffic",
    ],
    [
      "RAG · Embeddings",
      "The angle of a question",
      "The query",
      "The passage",
      "Projection",
      "A right angle",
      "Similarity ≠ probability",
    ],
    [
      "Evaluation · Grounding",
      "One claim too many",
      "The report",
      "The summary",
      "Coverage",
      "An invented cause",
      "Two separate measures",
    ],
    [
      "Agents · Idempotency",
      "A single refund",
      "One intention",
      "The broken link",
      "Reconciliation",
      "Evidence",
      "A timeout leaves uncertainty",
    ],
    [
      "Classification · Cost",
      "The price of an alert",
      "The threshold",
      "The result",
      "Raise the threshold",
      "Lower the threshold",
      "Choose with the business",
    ],
    [
      "Transformers · Attention",
      "The weight of a word",
      "Scores",
      "Shift",
      "Normalize",
      "Weighted sum",
      "An output near 3.24",
    ],
    [
      "Fine-tuning · LoRA",
      "Two small matrices",
      "Base weights",
      "First factor",
      "Second factor",
      "The count",
      "The cost of rank",
    ],
    [
      "Inference · KV cache",
      "The thirteenth sequence",
      "Weights",
      "Headroom",
      "The cache",
      "Over budget",
      "An estimate to profile",
    ],
    [
      "Security · Authorization",
      "The archive door",
      "Identity",
      "Scope",
      "Decision",
      "Revocation",
      "Deny on uncertainty",
    ],
    [
      "Observability · Traces",
      "The missing time",
      "Start together",
      "Join",
      "The wrong target",
      "Critical path",
      "Time the critical path",
    ],
  ];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
  const mix = (x, y, p) => x + (y - x) * p;
  const captions = {
    fr: [
      [
        [
          0.38,
          5.06,
          "Imagine que ta banque t’envoie le contrat d’un inconnu. D’où vient la fuite ?",
        ],
        [6.38, 8.74, "Pour le savoir, distingue deux choses."],
        [
          8.74,
          12.14,
          "Qui peut appeler Bedrock ? Et qui peut lire le contrat ?",
        ],
        [
          14.22,
          18.07,
          "Dès l’indexation, on rattache le contrat à son propriétaire.",
        ],
        [
          18.07,
          21.75,
          "Si le propriétaire est inconnu, on écarte le document.",
        ],
        [22.22, 24.95, "Ici, on filtre les résultats par client."],
        [
          24.95,
          29.74,
          "Puis on revérifie les droits sur chaque extrait avant de le montrer au modèle.",
        ],
        [30.38, 33.75, "Maintenant, imagine qu’on vient de retirer cet accès."],
        [33.75, 37.15, "Même une réponse en cache doit passer ce contrôle."],
        [38.38, 41.51, "Avant de répondre, vérifie aussi les citations."],
        [
          41.51,
          45.25,
          "Un simple lien peut révéler le document d’un autre client.",
        ],
      ],
      [
        [0.19, 2.69, "Tu cherches le contrat CR-42."],
        [2.69, 5.8, "Pourquoi le moteur te propose-t-il le 24 ?"],
        [6.24, 8.7, "Le filtre d’accès est déjà appliqué."],
        [
          8.7,
          13.71,
          "La recherche par mots clés reconnaît la référence exacte et la place en tête.",
        ],
        [14.12, 17.44, "La recherche par sens préfère le contrat 24."],
        [
          17.44,
          21.88,
          "Mais regarde la deuxième place. Le 42 apparaît dans les deux listes.",
        ],
        [22.38, 25.18, "Fusionnons ces deux listes. À chaque fois,"],
        [
          25.18,
          29.21,
          "on ajoute soixante au rang, puis on divise un par ce total.",
        ],
        [30.29, 33.54, "Le contrat 42 cumule deux contributions."],
        [
          33.54,
          37.61,
          "Il passe devant chacun des contrats présents dans une seule liste.",
        ],
        [38.38, 40.92, "Ce score sert à classer les résultats."],
        [
          40.92,
          45.19,
          "Avant de citer la clause, vérifie la version signée du contrat.",
        ],
      ],
      [
        [0.14, 3.74, "Cent requêtes viennent de recevoir une erreur 429."],
        [3.74, 5.88, "Tu les relances toutes en même temps ?"],
        [
          6.22,
          10.27,
          "Chaque point représente un appel refusé. Avant de réessayer,",
        ],
        [10.27, 13.74, "vérifie les quotas et la capacité disponible."],
        [14.22, 17.44, "Regarde les trois vagues. Si chaque appel échoue,"],
        [
          17.44,
          21.74,
          "deux nouvelles tentatives par requête portent le total à trois cents appels.",
        ],
        [
          22.38,
          25.74,
          "Si tu peux rejouer la requête, tire un délai au hasard.",
        ],
        [
          25.74,
          29.25,
          "Élargis cette fenêtre à chaque essai, jusqu’au plafond.",
        ],
        [30.33, 32.65, "Il reste trois cents millisecondes."],
        [
          32.65,
          37.55,
          "L’attente prévue en prendrait quatre cent dix. Mieux vaut reporter le traitement.",
        ],
        [
          38.38,
          42.19,
          "En étalant les appels, tu réduis le risque d’un nouveau pic.",
        ],
        [42.19, 45.21, "Pour autant, la capacité reste la même."],
      ],
      [
        [0.24, 3.34, "« Arrêter mon abonnement » ou « résilier mon contrat »."],
        [3.34, 5.71, "Comment rapprocher ces deux phrases ?"],
        [6.37, 9.01, "Imaginons un dessin à deux dimensions."],
        [
          9.01,
          13.48,
          "La première flèche représente ta question, et sa longueur vaut un.",
        ],
        [14.38, 17.38, "L’autre flèche représente une clause du contrat."],
        [
          17.38,
          21.4,
          "Elle a la même longueur, mais forme un angle de trente degrés.",
        ],
        [22.38, 25.8, "Tu vois l’ombre de cette flèche sur l’axe horizontal ?"],
        [25.8, 29.32, "Sa longueur vaut ici le cosinus de trente degrés."],
        [30.33, 33.58, "Fais pivoter la flèche. À quatre-vingt-dix degrés,"],
        [
          33.58,
          37.55,
          "la projection tombe à zéro, sans que la flèche raccourcisse.",
        ],
        [
          38.38,
          42.93,
          "Un angle faible indique que les vecteurs pointent dans des directions proches.",
        ],
        [42.93, 45.13, "Vérifie quand même le contrat."],
      ],
      [
        [
          0.38,
          5.35,
          "Un résumé peut-il être parfaitement fidèle et pourtant oublier l’essentiel ?",
        ],
        [
          6.38,
          10.23,
          "Voici les trois faits du rapport. Douze millions d’euros de ventes,",
        ],
        [10.23, 13.46, "huit pour cent de croissance, et une marge stable."],
        [14.32, 17.41, "Le résumé reprend les ventes et la croissance."],
        [
          17.41,
          21.56,
          "Les deux affirmations sont exactes, mais il manque la marge.",
        ],
        [
          22.38,
          29.23,
          "Ajoutons la marge. Le résumé couvre maintenant les trois faits et le rapport confirme chaque affirmation.",
        ],
        [30.21, 33.44, "Et si le résumé attribue la croissance à l’Italie ?"],
        [
          33.44,
          37.76,
          "Rien dans le rapport ne le dit. Cette affirmation est injustifiée.",
        ],
        [38.23, 40.25, "Les trois faits sont toujours là,"],
        [
          40.25,
          45.72,
          "mais seules trois affirmations sur quatre sont justifiées. Ça fait soixante-quinze pour cent.",
        ],
      ],
      [
        [0.36, 3.65, "Tu demandes un remboursement et tu n’as aucune réponse."],
        [3.65, 5.5, "Tu renvoies la demande ?"],
        [6.35, 9.8, "Avant l’appel, on enregistre le montant et la devise."],
        [
          9.8,
          13.51,
          "On donne à cette opération une clé d’idempotence unique.",
        ],
        [
          14.32,
          18.17,
          "Le prestataire débite le marchand, mais sa réponse se perd.",
        ],
        [18.17, 21.57, "De ton côté, tu vois seulement le délai expirer."],
        [22.37, 25.14, "Retrouve l’opération chez le prestataire."],
        [
          25.14,
          29.48,
          "Compare la référence, le montant, la devise et le destinataire.",
        ],
        [30.34, 33.97, "Le reçu confirme que le remboursement a bien eu lieu."],
        [33.97, 37.53, "On restitue ce reçu sans envoyer de nouvel ordre."],
        [
          38.21,
          42.01,
          "Si le doute persiste, suspends l’action. Avant de réessayer,",
        ],
        [
          42.01,
          45.76,
          "vérifie les garanties du prestataire et la validité de la clé.",
        ],
      ],
      [
        [0.38, 2.72, "Sur vingt dossiers, cinq sont urgents."],
        [2.72, 5.33, "Quel seuil va nous coûter le moins cher ?"],
        [6.17, 9.14, "Les losanges indiquent les vraies urgences. Ici,"],
        [
          9.14,
          13.83,
          "on lance une alerte si le score atteint ou dépasse cinquante pour cent.",
        ],
        [
          14.38,
          18.77,
          "Six fausses alertes à quatre euros, plus une urgence manquée à quinze euros.",
        ],
        [18.77, 21.25, "L’erreur coûte ici trente-neuf euros."],
        [
          22.24,
          26.26,
          "Montons le seuil à soixante-dix pour cent. On réduit les fausses alertes,",
        ],
        [26.26, 29.71, "mais on rate deux urgences. Le coût augmente."],
        [30.38, 33.54, "À trente pour cent, on repère toutes les urgences."],
        [
          33.54,
          37.34,
          "Les neuf fausses alertes coûtent trente-six euros au total.",
        ],
        [
          38.22,
          41.44,
          "Sur ces trois seuils, le plus bas coûte le moins cher.",
        ],
        [
          41.44,
          45.75,
          "Vérifie ce choix sur d’autres dossiers, jamais vus pendant le réglage.",
        ],
      ],
      [
        [0.38, 2.28, "Regarde ces trois mots."],
        [
          2.28,
          5.35,
          "Pourquoi le mot « train » pèse-t-il plus que les deux autres ?",
        ],
        [6.38, 9.35, "Pour une même requête, on a trois scores d’attention,"],
        [9.35, 12.36, "déjà mis à l’échelle. Zéro, deux et un."],
        [14.38, 16.91, "On soustrait deux, le plus grand score."],
        [
          16.91,
          21.25,
          "Les exponentielles restent petites et les proportions restent les mêmes.",
        ],
        [
          22.28,
          26.17,
          "Pour chaque mot, divise son exponentielle par la somme des trois.",
        ],
        [
          26.17,
          29.64,
          "Le deuxième reçoit près des deux tiers du poids total.",
        ],
        [
          30.14,
          34.91,
          "Multiplie chaque valeur par son poids. En additionnant le tout avant d’arrondir,",
        ],
        [34.91, 37.88, "on trouve environ trois virgule vingt-quatre."],
        [38.38, 41.58, "Ces poids décrivent le calcul d’une tête d’attention."],
        [
          41.58,
          45.19,
          "À eux seuls, ils n’expliquent pas la décision du modèle.",
        ],
      ],
      [
        [
          0.36,
          5.5,
          "Peut-on adapter une matrice de plus de seize millions de poids sans tous les modifier ?",
        ],
        [6.38, 8.84, "La grande matrice reste figée."],
        [
          8.84,
          13.19,
          "Elle transforme quatre mille quatre-vingt-seize entrées en autant de sorties.",
        ],
        [
          14.25,
          19.02,
          "Avec LoRA, la première petite matrice ramène ces milliers de dimensions à huit.",
        ],
        [19.02, 21.68, "C’est le rang choisi pour notre exemple."],
        [22.25, 25.81, "La seconde matrice nous ramène à la taille initiale."],
        [
          25.81,
          29.68,
          "À elles deux, elles donnent une correction de la bonne dimension.",
        ],
        [
          30.38,
          37.17,
          "On entraîne ainsi soixante-cinq mille cinq cent trente-six paramètres pour cette projection, en dehors des biais.",
        ],
        [
          38.29,
          41.83,
          "Doubler le rang double le nombre de paramètres ajoutés.",
        ],
        [
          41.83,
          45.63,
          "Pour savoir si la qualité progresse, il faut la mesurer.",
        ],
      ],
      [
        [0.38, 2.46, "Douze séquences tiennent en mémoire."],
        [2.46, 5.14, "Alors, pourquoi la treizième déborde ?"],
        [
          6.38,
          12.89,
          "Pour commencer, huit milliards de paramètres à deux octets chacun occupent un peu moins de quinze gibioctets.",
        ],
        [
          14.17,
          18.34,
          "Réservons trois gibioctets au moteur. C’est une hypothèse de calcul.",
        ],
        [
          18.34,
          21.83,
          "En pratique, mesure cette consommation sur ta machine.",
        ],
        [
          22.38,
          25.94,
          "Ici, chaque séquence ajoute un demi-gibioctet de cache.",
        ],
        [25.94, 29.21, "Regarde ce qu’il reste quand on arrive à douze."],
        [
          30.3,
          35.29,
          "Une séquence de plus, et le total dépasse les vingt-quatre gibioctets disponibles.",
        ],
        [35.29, 37.6, "Regarde la partie en rouge."],
        [
          38.2,
          42.5,
          "Ce calcul suppose des séquences de même longueur, sans partage de cache.",
        ],
        [42.5, 45.78, "La taille des clés et des valeurs dépend du modèle."],
      ],
      [
        [0.38, 2.62, "Une enseignante vient de se connecter."],
        [2.62, 5.21, "Peut-elle ouvrir ce dossier pour autant ?"],
        [
          6.15,
          10.5,
          "Le service d’identité confirme son établissement. Elle travaille à Athènes.",
        ],
        [
          10.5,
          13.87,
          "On connaît maintenant son identité, et celle de son école.",
        ],
        [
          14.15,
          17.66,
          "Seulement voilà, le dossier vient d’une école de Sparte.",
        ],
        [
          17.66,
          21.86,
          "Notre règle interdit de consulter les dossiers d’une autre école.",
        ],
        [22.27, 24.23, "Et pour un dossier d’Athènes ?"],
        [
          24.23,
          29.66,
          "Il faut encore une autorisation de lecture explicite. En cas de doute, on refuse.",
        ],
        [
          30.29,
          34.44,
          "Son droit est retiré en pleine session. À la prochaine demande,",
        ],
        [34.44, 37.63, "aucun extrait mémorisé ne doit lui être rendu."],
        [
          38.25,
          41.72,
          "C’est au serveur de vérifier les droits à chaque lecture.",
        ],
        [
          41.72,
          45.7,
          "Si tu caches seulement le bouton, le dossier reste exposé.",
        ],
      ],
      [
        [
          0.3,
          3.76,
          "Neuf cents millisecondes de travail en sept cents millisecondes.",
        ],
        [3.76, 5.61, "Comment est-ce possible ?"],
        [
          6.2,
          9.96,
          "Observe les deux barres. La recherche dure deux cents millisecondes,",
        ],
        [
          9.96,
          13.78,
          "le catalogue en prend trois cents. Les deux démarrent ensemble.",
        ],
        [
          14.15,
          17.74,
          "Pour générer la réponse, il faut attendre les deux résultats.",
        ],
        [
          17.74,
          21.86,
          "On part donc à trois cents et on ajoute quatre cents millisecondes.",
        ],
        [22.25, 25.41, "On divise par deux le temps de recherche. Pourtant,"],
        [
          25.41,
          29.7,
          "la réponse arrive au même moment. On attend toujours le catalogue.",
        ],
        [
          30.22,
          33.52,
          "Cette fois, la recherche prend cinq cents millisecondes.",
        ],
        [
          33.52,
          37.74,
          "Elle devient la branche la plus lente, et le total passe à neuf cents.",
        ],
        [
          38.19,
          42.95,
          "Quand deux tâches démarrent ensemble, attends la plus longue avant d’ajouter la suite.",
        ],
        [42.95, 45.81, "Sinon, tu comptes deux fois le temps partagé."],
      ],
    ],
    en: [
      [
        [
          0.16,
          4.0,
          "Imagine opening your email and finding someone else’s contract.",
        ],
        [4.0, 5.86, "Where did the leak start?"],
        [6.38, 10.02, "To find out, ask two questions. Who can call Bedrock?"],
        [10.02, 13.1, "And who’s actually allowed to read that contract?"],
        [
          14.18,
          18.24,
          "When you build the index, tag every contract with a verified owner.",
        ],
        [
          18.24,
          21.82,
          "Keep documents with missing ownership out of the index.",
        ],
        [22.32, 24.4, "Filter the search by customer."],
        [
          24.4,
          29.57,
          "Then check access to each passage again before sending anything to the model.",
        ],
        [30.38, 33.33, "Now suppose we just revoked that permission."],
        [33.33, 36.85, "Even a cached answer needs to pass the same check."],
        [38.24, 41.81, "Before sending the answer, check every citation, too."],
        [
          41.81,
          45.71,
          "A single link could expose another customer’s document.",
        ],
      ],
      [
        [0.04, 2.66, "You asked for contract CR-42."],
        [2.66, 5.88, "Why did the search engine suggest number twenty-four?"],
        [6.32, 9.06, "We’ve already applied the access filter."],
        [
          9.06,
          13.56,
          "Keyword search recognizes the exact reference and puts it first.",
        ],
        [14.38, 17.05, "Vector search picks contract twenty-four."],
        [
          17.05,
          21.06,
          "But look at the runner-up. Forty-two shows up in both lists.",
        ],
        [22.38, 25.28, "Let’s merge the rankings. For each list,"],
        [25.28, 28.72, "add sixty to the rank and divide one by that sum."],
        [
          30.35,
          34.06,
          "Contract forty-two gets a contribution from each list.",
        ],
        [34.06, 37.52, "That puts it ahead of both single-list results."],
        [
          38.38,
          42.38,
          "A fusion score helps rank matches. Before quoting the clause,",
        ],
        [42.38, 45.1, "check the signed version of the contract."],
      ],
      [
        [0.16, 3.45, "A hundred requests just came back with a 429 error."],
        [3.45, 5.86, "Would you retry them all at once?"],
        [6.25, 9.87, "Each dot is a rejected call. Before retrying,"],
        [
          9.87,
          13.7,
          "check the quota and the capacity available to your model.",
        ],
        [14.23, 17.54, "Look at the three waves. If every attempt fails,"],
        [
          17.54,
          21.72,
          "two retries per request bring the total to three hundred calls.",
        ],
        [
          22.28,
          26.25,
          "For requests that are safe to repeat, pick a random delay.",
        ],
        [26.25, 29.64, "Widen the window on each retry, up to a limit."],
        [30.34, 33.07, "There are three hundred milliseconds left."],
        [
          33.07,
          37.53,
          "The delay alone would take four hundred and ten. Defer the batch.",
        ],
        [
          38.38,
          42.04,
          "So, spreading calls out can help prevent another spike.",
        ],
        [42.04, 45.15, "It still won’t give you any extra capacity."],
      ],
      [
        [
          0.09,
          5.88,
          "“Stop my subscription” or “cancel my contract.” How can we bring these phrases together?",
        ],
        [6.38, 8.38, "Let’s work in two dimensions."],
        [
          8.38,
          12.51,
          "The first arrow stands for your question. Its length is one.",
        ],
        [14.38, 17.44, "The other arrow represents a contract clause."],
        [17.44, 21.3, "It’s just as long, but it’s tilted by thirty degrees."],
        [22.38, 25.92, "See the shadow of that arrow on the horizontal axis?"],
        [25.92, 29.4, "Its length here is the cosine of thirty degrees."],
        [
          30.32,
          34.99,
          "Rotate the arrow. At ninety degrees its projection drops to zero,",
        ],
        [34.99, 37.56, "even though its length hasn’t changed."],
        [
          38.38,
          42.24,
          "A small angle means the vectors point in similar directions.",
        ],
        [42.24, 44.87, "You still need to check the contract."],
      ],
      [
        [
          0.38,
          5.23,
          "Can a summary get every detail right and still leave out the most important one?",
        ],
        [
          6.26,
          10.72,
          "Here are three facts from the report. Twelve million euros in sales,",
        ],
        [10.72, 13.67, "eight percent growth and a stable margin."],
        [14.38, 16.94, "The summary mentions sales and growth."],
        [
          16.94,
          21.25,
          "Both claims are supported, but there’s nothing about the margin.",
        ],
        [
          22.38,
          28.68,
          "Let’s add the margin. Now all three facts are covered and the report backs up every claim.",
        ],
        [30.36, 32.97, "What if we attribute that growth to Italy?"],
        [
          32.97,
          37.49,
          "The report never says that. We’ve introduced an unsupported claim.",
        ],
        [38.33, 40.49, "All three facts are still there."],
        [
          40.49,
          45.55,
          "But only three out of four claims are supported. That’s seventy-five percent.",
        ],
      ],
      [
        [0.38, 3.11, "You asked for a refund and never heard back."],
        [3.11, 5.42, "Would you send the request again?"],
        [
          6.25,
          10.4,
          "Before calling the provider, record the amount and currency.",
        ],
        [10.4, 13.7, "Give the operation a unique idempotency key."],
        [
          14.38,
          18.26,
          "The provider debits the merchant, but the reply gets lost.",
        ],
        [18.26, 21.08, "All you see on your side is a timeout."],
        [22.38, 25.07, "Look up the transaction with the provider."],
        [25.07, 28.91, "Check the reference, amount, currency and recipient."],
        [30.38, 33.26, "The receipt confirms the refund went through."],
        [33.26, 36.81, "Return that receipt without sending a second request."],
        [38.28, 41.05, "Still unsure? Pause the action. Before retrying,"],
        [
          41.05,
          45.64,
          "check the provider’s guarantees and when the key expires.",
        ],
      ],
      [
        [0.36, 2.74, "Five out of twenty cases are urgent."],
        [2.74, 5.49, "Which threshold will cost us the least?"],
        [6.38, 9.2, "The diamonds mark genuine emergencies."],
        [9.2, 13.23, "A score of fifty percent or higher triggers an alert."],
        [14.14, 16.89, "Six false alarms cost four euros each."],
        [
          16.89,
          21.88,
          "Add fifteen euros for one missed emergency. That’s thirty-nine euros.",
        ],
        [22.2, 24.81, "Raise the threshold to seventy percent."],
        [
          24.81,
          29.78,
          "We get fewer false alarms but miss two emergencies. The cost goes up.",
        ],
        [30.24, 33.56, "At thirty percent, we catch every emergency."],
        [33.56, 37.71, "The nine false alarms cost thirty-six euros in total."],
        [
          38.32,
          41.97,
          "Of the three thresholds, the lowest costs the least here.",
        ],
        [41.97, 45.57, "Check that choice on cases you held back from tuning."],
      ],
      [
        [0.38, 2.46, "Look at these three words."],
        [2.46, 5.12, "Why does the word “train” carry so much more weight?"],
        [6.34, 9.49, "For a single query, we have three attention scores."],
        [
          9.49,
          13.53,
          "They’re already scaled, and their values are zero, two and one.",
        ],
        [14.22, 17.48, "Subtract the highest score, two, from each value."],
        [
          17.48,
          21.74,
          "The exponentials stay small and the proportions stay the same.",
        ],
        [22.36, 25.87, "Divide each exponential by the sum of all three."],
        [25.87, 29.49, "The second word gets almost two thirds of the weight."],
        [30.23, 32.8, "Multiply each value by its weight."],
        [
          32.8,
          37.72,
          "Add the products before rounding. We get about three point two four.",
        ],
        [
          38.38,
          42.19,
          "These weights describe one attention head. On their own,",
        ],
        [42.19, 45.3, "they can’t explain the model’s final decision."],
      ],
      [
        [
          0.38,
          5.18,
          "Can you adapt a matrix with over sixteen million weights without changing them all?",
        ],
        [6.29, 8.49, "Keep the large matrix frozen."],
        [
          8.49,
          13.63,
          "It maps four thousand and ninety-six inputs to the same number of outputs.",
        ],
        [
          14.33,
          18.58,
          "With LoRA, the first small matrix takes us down to eight dimensions.",
        ],
        [18.58, 21.55, "That’s the rank we picked for this example."],
        [
          22.38,
          25.78,
          "The second matrix brings us back to the original size.",
        ],
        [25.78, 29.21, "Together they produce an update of the right shape."],
        [
          30.22,
          37.75,
          "For this projection, we train just sixty-five thousand five hundred and thirty-six parameters, excluding biases.",
        ],
        [
          38.38,
          42.01,
          "Doubling the rank doubles the number of extra parameters.",
        ],
        [42.01, 45.3, "Whether quality improves is a separate question."],
      ],
      [
        [0.29, 2.92, "Twelve sequences fit in memory just fine."],
        [2.92, 5.62, "So why does one more put us over budget?"],
        [
          6.38,
          12.93,
          "To start with, eight billion parameters at two bytes each take up just under fifteen gibibytes.",
        ],
        [14.32, 17.33, "Let’s reserve three gibibytes for the runtime."],
        [
          17.33,
          21.57,
          "That’s an assumption. Measure the actual cost on your hardware.",
        ],
        [22.38, 25.76, "Here each sequence adds half a gibibyte of cache."],
        [25.76, 29.46, "With twelve sequences there’s hardly any room left."],
        [
          30.38,
          35.15,
          "Add one more sequence and we go over the twenty-four gibibytes available.",
        ],
        [35.15, 37.06, "Look at the red section."],
        [
          38.15,
          42.3,
          "This estimate assumes equal sequence lengths and no cache sharing.",
        ],
        [42.3, 45.87, "The model determines the size of the keys and values."],
      ],
      [
        [0.38, 2.24, "A teacher just signed in."],
        [
          2.24,
          5.27,
          "Does that mean she’s allowed to open this student’s file?",
        ],
        [
          6.28,
          10.4,
          "The identity service confirms her school. She works in Athens.",
        ],
        [10.4, 13.64, "Now we know who she is and where she teaches."],
        [
          14.35,
          18.37,
          "There’s a catch. This record belongs to a school in Sparta,",
        ],
        [18.37, 21.52, "and our policy blocks access across schools."],
        [
          22.21,
          26.74,
          "What about an Athens record? We still need explicit permission to read it.",
        ],
        [26.74, 29.76, "If we can’t verify that, we deny access."],
        [30.35, 33.19, "Her access is revoked during the session."],
        [
          33.19,
          37.52,
          "On the next request, even a cached excerpt must stay private.",
        ],
        [38.38, 40.72, "The server has to check every read."],
        [40.72, 44.21, "Hiding a button on screen won’t protect the record."],
      ],
      [
        [0.05, 1.95, "Nine hundred milliseconds of work,"],
        [
          1.95,
          5.88,
          "but the answer comes back in seven hundred. How is that possible?",
        ],
        [
          6.2,
          10.05,
          "Watch the two bars. Search takes two hundred milliseconds.",
        ],
        [10.05, 13.78, "The catalog takes three hundred. Both start together."],
        [
          14.35,
          17.58,
          "We need both results before we can generate an answer.",
        ],
        [
          17.58,
          21.51,
          "So we start at three hundred and add four hundred milliseconds.",
        ],
        [
          22.38,
          29.25,
          "Cut search time in half. The answer still arrives at the same time because we’re waiting on the catalog.",
        ],
        [30.22, 33.13, "Now search takes five hundred milliseconds."],
        [
          33.13,
          37.74,
          "It becomes the slower branch, and total time rises to nine hundred.",
        ],
        [
          38.09,
          43.3,
          "When two tasks start together, take the longer duration before adding the next step.",
        ],
        [43.3, 45.88, "Otherwise you count the overlap twice."],
      ],
    ],
  };
  const shot = (time) => starts.reduce((n, t, i) => (time >= t ? i : n), 0);
  const two = (x) => String(x).padStart(2, "0");
  function info(id, english = false) {
    const n = ids.indexOf(id);
    if (n < 0) return null;
    const words = (english ? en : fr)[n];
    return {
      id,
      n,
      category: words[0],
      title: words[1],
      cues: captions[english ? "en" : "fr"][n],
      chapters: starts.map((at, i) => ({
        at,
        title: words[i + 1],
        text: captions[english ? "en" : "fr"][n]
          .filter(([s]) => shot(s) === i)
          .map((c) => c[2])
          .join(" "),
      })),
      route: n < 3 ? "cloud/" + id : "schemas/" + (n - 3),
    };
  }
  const tau = Math.PI * 2;
  const gold = "#ffcf89",
    ivory = "#fff5df",
    mint = "#86edd1",
    salmon = "#ff9b83",
    sky = "#9fd9ff",
    ink = "#0a1e2b",
    pale = "#c4dce4";
  const accent = [
    gold,
    sky,
    mint,
    sky,
    gold,
    salmon,
    mint,
    sky,
    gold,
    salmon,
    mint,
    sky,
  ];
  const motifs = [
    "M-45 -10H45V59H-45Z M-28 -10V-27a28 28 0 0 1 56 0v17 M0 12a5 5 0 1 0 .1 0M0 22v18",
    "M-62 -40Q-20 -50 0 -29Q24 -50 62 -40V42Q24 32 0 53Q-20 32 -62 42Z M0 -29V51M-49 -20l33 6m-33 13 33 6m-33 13 33 6M49 -20l-33 6M49 -1 16 5M49 18l-33 6",
    "M-64 28Q-54 -7 -8 -9L27 -23Q49 -29 64 -47Q60 8 9 10L-27 13 M42 7Q35 30 -9 29L-33 31M16 32Q8 53 -28 50L-42 49M-66 44Q-49 -4 1 -3",
    "M-54 42H58M-54 42L33 -43M17 -43H33V-27M41 27L58 42 41 57M-15 42Q-14 25 -26 15M33 -13V42",
    "M-60 -33H-28L0 -47L28 -33H60L46 -12Q62 33 0 59Q-62 33 -46 -12Z M-40 1a18 18 0 1 0 36 0 18 18 0 1 0-36 0M4 1a18 18 0 1 0 36 0 18 18 0 1 0-36 0M-22 0v3M22 0v3M-7 20 0 33 7 20",
    "M-56 -8A56 56 0 1 1-44 35M-56 -8l19 -17M-56 -8l-11 -24 M-23 0l17 20 33 -39",
    "M0 -58V45M-30 52H30M-55 -35H55M-41 -35 -63 14H-19ZM41 -35 19 14H63ZM-63 14Q-41 50 -19 14M19 14Q41 50 63 14",
    "M-66 0Q0 -82 66 0Q0 82 -66 0Z M-22 0a22 22 0 1 0 44 0 22 22 0 1 0-44 0M0 -49V-64M-38 -37l-12 -14M38 -37l12 -14M0 49v15",
    "M-58 -42H25V41H-58ZM-36 -61H49V22M-39 -24V23H7M-19 -5V5H-8",
    "M-54 -41H54V40H-54ZM-40 -23H40M-40 -4H40M-40 15H40M-38 40V55M-18 40V55M2 40V55M22 40V55M42 40V55",
    "M-58 -14 0 -55 58 -14ZM-53 -4H53M-43 9V42M-15 9V42M15 9V42M43 9V42M-53 53H53M-62 65H62",
    "M-45 -54H45M-45 54H45M-34 -54C-34 7 34 -7 34 54M34 -54C34 7 -34 -7 -34 54M-21 -23H21M-21 42 0 27 21 42Z",
  ];

  // A slash between braces is a typeset fraction. Other terms reveal in order.
  function notation(n, j, en) {
    const t = (fr, english) => (en ? english : fr);
    const eq = [
      [
        t("Client A → contrat B ?", "Customer A → contract B?"),
        "IAM ≠ " + t("droits du lecteur", "reader permissions"),
        "contract.owner = A",
        "tenant_id = A  | +  |" + t("droits vérifiés", "access verified"),
        "allow = false  | →  |" + t("refus", "deny"),
        t(
          "Sources + citations  | →  | contrôle",
          "Sources + citations  | →  | check",
        ),
      ],
      [
        "CR-42  | ou | CR-24 ?",
        t("Texte", "Text") + "   ·   CR-42  | →  | " + t("rang 1", "rank 1"),
        t("Sens", "Meaning") + "   ·   CR-42  | →  | " + t("rang 2", "rank 2"),
        "RRF(d)  | =  | Σ   |{1/60 + r}",
        "{1/61}|  +  |{1/62}|  ≈  |0,03252",
        t("Classement  | ≠  | probabilité", "Ranking  | ≠  | probability"),
      ],
      [
        "HTTP 429   ×   100",
        "N  | =  | 100",
        "100  | ×  (1 + 2)  | =  | 300",
        "U ( 0, min (cap, 500 × 2ⁱ) )",
        "410 ms  | >  | 300 ms",
        "100 ≤ " + t("appels", "calls") + " ≤ 300",
      ],
      [
        "q   ·   d",
        "q  | =  | (1, 0)",
        "d  | =  | (cos θ, sin θ)",
        "cos θ  | =  |{q · d/‖q‖  ‖d‖}|  ≈  |0,866",
        "cos (90°)  | =  | 0",
        "−1  | ≤  cos θ  | ≤  | 1",
      ],
      [
        t("Fidélité  | ≠  | couverture", "Faithfulness  | ≠  | coverage"),
        t("3 faits attendus", "3 expected facts"),
        "F =  |{2/2}|     C =  |{2/3}",
        "F =  |{3/3}|     C =  |{3/3}",
        "F =  |{3/4}|     C =  |{3/3}",
        "F  =  75 %  | ·  | C  =  100 %",
      ],
      [
        t("Un ordre  | ·  | un reçu", "One request  | ·  | one receipt"),
        "order-42  | ·  | 150 EUR",
        "timeout  | ≠  | " + t("échec certain", "confirmed failure"),
        "ref + " +
          t("montant + devise + bénéficiaire", "amount + currency + recipient"),
        t("1 reçu  | ·  | 0 nouvel ordre", "1 receipt  | ·  | 0 new orders"),
        t("Résultat inconnu  | →  | pause", "Unknown outcome  | →  | pause"),
      ],
      [
        "C = 4 € × FP  | +  | 15 € × FN",
        t("Alerte si", "Alert if") + "   s  | ≥  | 0,50",
        "6 × 4  | +  1 × 15  | =  | 39 €",
        "3 × 4  | +  2 × 15  | =  | 42 €",
        "9 × 4  | +  0 × 15  | =  | 36 €",
        "min (39, 42, 36)  | =  | 36 €",
      ],
      [
        "softmax (s)  | ·  | V",
        "s  | =  | (0, 2, 1)",
        "s − max (s)  | =  | (−2, 0, −1)",
        "w₂  | =  |{1/exp(−2) + 1 + exp(−1)}|  ≈  |0,665",
        "Σ wᵢ vᵢ  | ≈  | 3,240",
        "Σ wᵢ  | =  | 1",
      ],
      [
        "W  | +  | ΔW",
        "4 096  | ×  4 096  | =  | 16 777 216",
        "A   ·   8  | ×  | 4 096",
        "B A   ·   (4 096 × 8) | (8 × 4 096)",
        "8 × (4 096 + 4 096)  | =  | 65 536",
        "16 × 8 192  | =  | 131 072",
      ],
      [
        "24 GiB   | ·   | 13 ?",
        "{8 × 10⁹ × 2/2³⁰}|  ≈  | 14,90 GiB",
        "14,90  | +  3  | ≈  | 17,90 GiB",
        "17,90  | +  12 × 0,5  | ≈  | 23,90 GiB",
        "17,90  | +  13 × 0,5  | ≈  | 24,40 GiB",
        "KV  | =  | 2 × L × H × D × T × b",
      ],
      [
        t("Identité  | ≠  | autorisation", "Identity  | ≠  | authorization"),
        "school_id  | =  | Athens",
        "Sparta  | ≠  | Athens",
        t("Même école ET droit de lecture", "Same school AND read permission"),
        "can_read  | =  | false",
        t(
          "Vérifier  | →  | décider  | →  | lire",
          "Check  | →  | decide  | →  | read",
        ),
      ],
      [
        "900 ms  | ≠  | 700 ms",
        "max (200, 300)   | =   |300 ms",
        "300  | +  400  | =  | 700 ms",
        "max (100, 300) + 400  | =  | 700 ms",
        "max (500, 300) + 400  | =  | 900 ms",
        "T  | =  | max (A, B)  | +  | G",
      ],
    ][n][j];
    const localized = en
      ? eq.replace(/(\d),(\d)/g, "$1.$2").replace(" ou ", " or ")
      : eq
          .replaceAll("GiB", "Gio")
          .replace("Athens", "Athènes")
          .replace("Sparta", "Sparte");
    return localized;
  }
  function equation(c, film, seconds, en) {
    const j = shot(seconds),
      t = seconds - starts[j],
      rem = (starts[j + 1] ?? duration) - seconds;
    const col = accent[film.n],
      tokens = notation(film.n, j, en).split("|");
    c.save();
    c.fillStyle = "#091925";
    c.fillRect(0, 540, 1280, 180);
    c.fillStyle = "#385364";
    c.fillRect(0, 540, 1280, 2);
    c.fillStyle = col;
    c.fillRect(0, 540, (1280 * seconds) / duration, 2);
    c.textAlign = "center";
    c.textBaseline = "middle";
    const inked = (s, x, y, sz, color, progress = 1) => {
      c.font = "700 " + sz + "px DM,Arial,sans-serif";
      c.fillStyle = color;
      c.fillText(s, x, y);
    };
    const pieces = tokens.map((str, i) => {
      const frac = str.startsWith("{");
      const lines = frac ? str.slice(1, -1).split("/") : [str];
      const size = frac ? 40 : 54;
      c.font = "700 " + size + "px DM,Arial,sans-serif";
      const w =
        Math.max(...lines.map((s) => c.measureText(s).width)) + (frac ? 30 : 0);
      return { i, lines, w, size, frac };
    });
    const width = pieces.reduce((v, p) => v + p.w, 0);
    c.translate(640, 625);
    const scale = Math.min(1, 1114 / width);
    c.scale(scale, scale);
    c.translate(-width / 2, 0);
    let x = 0;
    for (const { i, lines, w, size, frac } of pieces) {
      const offset = pieces.slice(0, i).reduce((a, p) => a + p.w, 0);
      const start = 0.38 + (3.75 * offset) / width;
      const p = ease((t - start) / (0.35 + (2.55 * w) / width));
      const color = i === pieces.length - 1 && pieces.length > 1 ? col : ivory;
      if (p > 0) {
        c.save();
        c.globalAlpha = clamp(rem / 0.32) * clamp(p * 6);
        c.beginPath();
        c.rect(x - 3, -75, (w + 7) * p, 150);
        c.clip();
        lines.forEach((s, k) =>
          inked(s, x + w / 2, frac ? (k ? 32 : -32) : 0, size, color),
        );
        if (frac) {
          c.fillStyle = col;
          c.fillRect(x + 5, -1, w - 10, 3);
        }
        c.restore();
        if (p < 1) {
          c.save();
          c.globalAlpha = 0.8 * Math.sin(p * Math.PI);
          c.fillStyle = gold;
          c.beginPath();
          c.arc(x + w * p, 15 + Math.sin(22 * p) * 11, 4, 0, tau);
          c.fill();
          c.restore();
        }
      }
      x += w;
    }
    const u = ease((t - 4.45) / 1.4);
    if (u > 0) {
      const w = Math.min(280, width * 0.36);
      c.strokeStyle = col;
      c.globalAlpha = clamp(rem / 0.32) * 0.85;
      c.lineWidth = 3.5;
      c.lineCap = "round";
      c.beginPath();
      for (let i = 0; i <= Math.floor(85 * u); i++) {
        const q = i / 85;
        c.lineTo(
          width / 2 + w * (q - 0.5),
          77 - 5 * Math.sin(q * 2.85) + q * 2,
        );
      }
      c.stroke();
    }
    c.restore();
  }

  function paint(c, episode, seconds, english = false) {
    const { n, category, chapters } = episode,
      time = Math.min(duration, Math.max(0, seconds)),
      j = shot(time);
    const t = time - starts[j],
      end = (starts[j + 1] ?? duration) - time,
      p = ease((t - 0.24) / 3.45),
      a = accent[n];
    const T = (f, b) => (english ? b : f),
      num = (x, d = 0) => x.toFixed(d).replace(".", T(",", "."));
    const save = (fn) => {
      c.save();
      fn();
      c.restore();
    };
    function alpha(k, fn) {
      if (k > 0)
        save(() => {
          c.globalAlpha *= clamp(k);
          fn();
        });
    }
    function path(d, col, w = 2, fill = false) {
      const shape = new Path2D(d);
      if (fill) {
        c.fillStyle = col;
        c.fill(shape);
      } else {
        c.strokeStyle = col;
        c.lineWidth = w;
        c.stroke(shape);
      }
    }
    function line(x, y, r, s, col, w = 2) {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(r, s);
      c.stroke();
    }
    function ball(x, y, r, col, w = 0) {
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      if (w) {
        c.lineWidth = w;
        c.strokeStyle = col;
        c.stroke();
      } else {
        c.fillStyle = col;
        c.fill();
      }
    }
    function rect(x, y, w, h, col, r = 0, border = null) {
      if (w < 0.1 || h < 0.1) return;
      c.beginPath();
      if (c.roundRect) c.roundRect(x, y, w, h, Math.min(w / 2, h / 2, r));
      else c.rect(x, y, w, h);
      c.fillStyle = col;
      c.fill();
      if (border) {
        c.lineWidth = 2;
        c.strokeStyle = border;
        c.stroke();
      }
    }
    function text(
      s,
      x,
      y,
      size,
      color = ivory,
      align = "center",
      max = 1100,
      serif = false,
    ) {
      c.fillStyle = color;
      c.textAlign = align;
      c.textBaseline = "middle";
      c.font =
        "700 " +
        size +
        "px " +
        (serif ? "FR,Georgia,serif" : "DM,Arial,sans-serif");
      c.fillText(String(s), x, y, max);
    }
    function gradient(y, h, top, bottom) {
      const g = c.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, top);
      g.addColorStop(1, bottom);
      return g;
    }
    function glow(x, y, r, col) {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, col);
      g.addColorStop(1, col.slice(0, 7) + "00");
      rect(x - r, y - r, 2 * r, 2 * r, g);
    }
    function star(x, y, r, col) {
      save(() => {
        c.translate(x, y);
        c.scale(r, r);
        path(
          "M0 -1Q.1 -.12 .82 0Q.1 .12 0 1Q-.1 .12 -.82 0Q-.1 -.12 0 -1Z",
          col,
          1,
          true,
        );
      });
    }
    function mark(k, x, y, scale, col) {
      save(() => {
        c.translate(x, y);
        c.scale(scale, scale);
        path(motifs[k], col, 5);
      });
    }
    function pulse(x, y, col, s = 1) {
      glow(x, y, 30 * s, col + "75");
      ball(x, y, 7 * s, col);
      ball(x, y, 3 * s, ivory);
    }
    function dial(x, y, r, col, rotate) {
      save(() => {
        c.translate(x, y);
        c.rotate(rotate);
        ball(0, 0, r, col + "95", 1.3);
        ball(0, 0, r - 20, col + "50", 1);
        ball(0, 0, r + 10, col + "40", 1);
        for (let i = 0; i < 80; i++) {
          c.rotate(tau / 80);
          if (i % 20 === 0) star(0, -r, 15, col);
          else
            line(
              0,
              -r - 3,
              0,
              -r + (i % 5 === 0 ? 13 : 3),
              i % 5 === 0 ? col : col + "88",
              1.8,
            );
        }
      });
    }
    function temple(x, y, s) {
      save(() => {
        c.translate(x, y);
        c.scale(s, s);
        path("M-128 -110 0 -171 128 -110Z", "#b16f51", 1, true);
        path("M-132 -113 0 -177 132 -113L0 -165Z", ivory, 1, true);
        path("M-86 -119 0 -158 86 -119Z", "#583f44", 1, true);
        star(0, -135, 14, gold);
        rect(-119, -111, 238, 12, ivory);
        rect(-116, -99, 232, 7, "#a56650");
        rect(-95, -92, 190, 92, "#362939");
        for (let k = 0; k < 8; k++) {
          const x = k * 30 - 105;
          rect(x - 9, -91, 18, 91, "#ab6a52");
          rect(x - 9, -91, 10, 91, "#ffe3ae");
          rect(x - 3, -88, 2, 86, "#bd8562");
          rect(x - 12, -92, 24, 8, gold);
          rect(x - 12, -6, 24, 8, ivory);
        }
        for (let k = 0; k < 4; k++)
          rect(
            -123 - k * 6,
            k * 6,
            246 + k * 12,
            6,
            k % 2 ? "#9b6150" : "#ffe8b7",
          );
      });
    }
    function skyScene(cover) {
      const night = ["#402d46", "#132d55", "#113c45"][n % 3];
      rect(0, 0, 1280, 540, gradient(0, 540, "#081622", night));
      const x = 949 + Math.cos(time * 0.12 + n) * 16,
        y = 225 + Math.sin(time * 0.12) * 12;
      glow(
        x,
        y,
        485,
        cover ? ["#f48b5177", "#539af686", "#31a79b7d"][n % 3] : a + "1a",
      );
      for (let k = 1; k < 95; k++) {
        const sx = ((k * 251 + n * 121) % 1260) + 10,
          sy = ((k * k * 41) % 387) + 6;
        const rad = 1.5 + Math.sin(k + time * 0.94) * 0.85;
        if (k % 11 === 0) star(sx, sy, rad * 4, gold + "9a");
        else ball(sx, sy, rad * 0.63, "#e8e7d36b");
      }
      if (cover) {
        dial(x, y, 193, gold, time * 0.049);
        ball(
          x,
          y,
          153,
          gradient(
            y - 150,
            310,
            ["#ffdfa1", "#e0eaff", "#d5f8ec"][n % 3],
            ["#f47b4b", "#88bffc", "#6ac1a3"][n % 3],
          ),
        );
        ball(x, y, 139, "#432e3754", 2);
        ball(x, y, 131, "#442f3835", 1);
        mark(n, x, y - 18, 1.22, night);
        for (let k = 0; k < 3; k++) {
          let bx = 650 + k * 48 + 12 * t,
            by = 100 + (k % 2) * 34 + 4 * Math.sin(2 * t + k),
            h = 5 + 3 * Math.sin(4 * t + k);
          path(
            `M${bx - 14} ${by - h}q9 -1 14 ${h}q5 ${-h - 1} 15 ${-h}`,
            ivory,
            2.1,
          );
        }
      }
      for (let k = 0; k < 3; k++) {
        const offset = Math.sin(n + time * 0.12) * [7, 17, 31][k],
          bottom = 425 + k * 40;
        let d = "M-70 540";
        for (let q = -1; q <= 24; q++) {
          const u = q * 59 + offset,
            h =
              bottom -
              (cover ? 1 : 0.5) *
                (49 * Math.sin(q * 0.67 + k * 2) +
                  14 * Math.cos(q * 2.7 + n) +
                  24 * Math.cos(q));
          d += "L" + u + " " + h;
        }
        path(
          d + "L1350 540Z",
          (cover
            ? ["#855967", "#394561", "#153343"]
            : ["#142d40", "#122339", "#0d1d2b"])[k],
          1,
          true,
        );
      }
      if (cover) {
        const dx = 16 * Math.sin(0.28 * time);
        temple(935 + dx, 415, 0.72);
        for (const [u, s] of [
          [789, 0.8],
          [828, 0.53],
          [1051, 0.94],
          [1081, 0.56],
          [1108, 1.21],
          [1140, 0.78],
          [1184, 1.1],
          [1210, 0.7],
        ]) {
          save(() => {
            c.translate(u + dx, 435);
            c.scale(s, s);
            path(
              "M-3 0L-3 -14Q-31 -26 0 -110Q29 -15 3 -14L3 0Z",
              "#0a2230",
              0,
              true,
            );
            path("M0 0L2 -86M2 -30l9 -21", "#608777", 1.8);
          });
        }
        path(
          `M0 490Q275 414 580 462L${799 + dx} 428H1090L1280 407V540H0Z`,
          "#0a1f2c",
          0,
          true,
        );
        for (let i = 0; i < 11; i++) {
          let cx = 930 + dx + Math.sin(i * 0.52) * 40;
          line(
            cx - 32 - i * 5,
            437 + i * 10,
            cx + 22 + i * 6,
            437 + i * 10,
            ["#ffdf95", "#b78b63", "#dfb26c"][i % 3] + "be",
            2.5,
          );
        }
        const shade = c.createLinearGradient(80, 0, 800, 0);
        shade.addColorStop(0, "#071826eb");
        shade.addColorStop(0.7, "#071826ad");
        shade.addColorStop(1, "#07182600");
        rect(0, 0, 815, 540, shade);
      } else rect(0, 0, 1280, 540, "#08182386");
    }
    function plate(x, y, w, h, stroke = a) {
      rect(x - w / 2, y - h / 2, w, h, "#102d40", 15, stroke + "89");
    }
    function label(s, x, y, col = a, size = 33, max = 330) {
      text(s, x, y, size, col, "center", max);
    }
    function row(name, y, col, values, lens) {
      text(name, 72, y, 33, col, "left", 266);
      let offset = 362;
      values.forEach((v, k) => {
        const w = lens[k];
        plate(offset + w / 2, y, w - 12, 65, col);
        label(v, offset + w / 2, y, col, 36, w - 36);
        offset += w;
      });
    }
    function badge(x, y, w, capt, col) {
      rect(x - w / 2, y - 32, w, 64, col, 30);
      text(capt, x, y, 31, ink, "center", w - 22);
    }
    function arrow(x, y, u, v, col) {
      line(x, y, u, v, col, 3);
      save(() => {
        c.translate(u, v);
        c.rotate(Math.atan2(v - y, u - x));
        path("M-14 -8L0 0L-14 8", col, 3);
      });
    }
    function ribbon(x, y, u, v, col, k) {
      const h = (u - x) * 0.48;
      const d = `M${x} ${y}C${x + h} ${y} ${u - h} ${v} ${u} ${v}`;
      path(d, col + "44", 5);
      const q = clamp(k),
        r = 1 - q;
      const xx =
        x * r * r * r +
        3 * (x + h) * q * r * r +
        3 * (u - h) * q * q * r +
        u * q * q * q;
      const yy = mix(y, v, ease(q));
      if (k > 0 && k <= 1) pulse(xx, yy, col);
    }
    function check(x, y, ok, col) {
      ball(x, y, 23, col, 3);
      if (ok) path(`M${x - 11} ${y}l8 8 15 -17`, col, 4);
      else {
        line(x - 9, y - 9, x + 9, y + 9, col, 4);
        line(x - 9, y + 9, x + 9, y - 9, col, 4);
      }
    }
    function gate() {
      const aws = n === 0;
      const tenants = aws
        ? ["A", "B", "?"]
        : [T("Athènes", "Athens"), T("Sparte", "Sparta"), "?"];
      let open = j >= 2 && j < 4;
      for (let i = 0; i < 3; i++) {
        const y = 188 + 110 * i,
          ok = i === 0 && open;
        const col = j === 1 ? sky : ok ? mint : salmon;
        ribbon(326, y, 565, 295, col, (t * 0.48 + 0.67 - i * 0.17) % 1);
        plate(206, y, 240, 84, col);
        mark(1, 140, y, 0.31, col);
        label(tenants[i], 238, y, col, 33, 151);
        if (j > 1) check(369, y, ok, col);
      }
      const col = j === 1 ? gold : open ? mint : salmon;
      dial(655, 295, 91, col, t * 0.17);
      mark(0, 655, 291, 0.76, col);
      label(
        j === 1
          ? T("Identité", "Identity")
          : j === 4
            ? T("Révoqué", "Revoked")
            : aws
              ? "tenant_id = A"
              : "scope + grant",
        655,
        448,
        col,
        31,
        354,
      );
      if (j === 1) {
        ribbon(969, 295, 745, 295, sky, t / 3);
        plate(1080, 295, 240, 140, sky);
        label("API", 1080, 272, ivory, 40);
        label(aws ? "client A" : tenants[0], 1080, 325, sky);
      } else {
        ribbon(748, 295, 945, 295, col, open && j === 3 ? (t * 0.45) % 1 : -1);
        plate(1070, 295, 250, 146, col);
        if (j === 2) {
          text(
            aws ? T("Index", "Index") : T("Périmètre", "Scope"),
            1070,
            267,
            32,
            ivory,
          );
          label(tenants[0], 1070, 323, mint, 39);
        } else if (open) {
          mark(1, 1070, 272, 0.49, mint);
          label(aws ? "Prompt" : T("Lecture", "Read"), 1070, 335, mint);
        } else {
          label(T("Cache", "Cache"), 1070, 270, pale);
          label("0 " + T("extrait", "excerpts"), 1070, 325, salmon, 33);
          check(855, 295, false, salmon);
        }
      }
    }
    function ranking() {
      if (j <= 2) {
        label(T("Rang 1", "Rank 1"), 536, 172, pale, 30);
        label(T("Rang 2", "Rank 2"), 933, 172, pale, 30);
        [
          [T("Texte", "Text"), "CR-42", "CR-12"],
          [T("Vecteurs", "Vectors"), "CR-24", "CR-42"],
        ].forEach(([name, one, two], k) => {
          if (k >= j) return;
          const y = 263 + k * 119;
          text(name, 83, y, 37, ivory, "left");
          [one, two].forEach((code, m) => {
            const q = k === j - 1 ? ease((t - 0.18 - m * 0.48) / 1.1) : 1;
            const x = 536 + m * 397;
            alpha(q, () => {
              let col = code === "CR-42" ? mint : sky;
              plate(x, y + 30 * (1 - q), 319, 86, col);
              label(code, x, y + 30 * (1 - q), col, 43);
            });
          });
        });
        if (j === 2) ribbon(692, 264, 775, 382, mint, (t * 0.55) % 1);
      } else if (j === 3) {
        const x = 258;
        [61, 62].forEach((v, m) => {
          const y = 216 + 164 * m;
          ribbon(
            x + 142,
            y,
            842,
            298,
            m === 0 ? mint : gold,
            ease((t - 0.7 - m * 0.5) / 2.6),
          );
          plate(x, y, 281, 108, m === 0 ? mint : gold);
          label("1 / " + v, x, y, m === 0 ? mint : gold, 46);
        });
        text("CR-42", 1010, 242, 48, ivory);
        alpha(ease((t - 2.8) / 0.8), () =>
          badge(1010, 322, 350, "≈ " + num(1 / 61 + 1 / 62, 5), mint),
        );
        text("1 / (60 + " + T("rang", "rank") + ")", 635, 458, 34, pale);
      } else {
        ["CR-42", "CR-24", "CR-12"].forEach((name, m) => {
          const y = 192 + 103 * m,
            val = [1 / 61 + 1 / 62, 1 / 61, 1 / 62][m],
            col = [mint, sky, gold][m];
          text(name, 80, y, 39, col, "left");
          rect(286, y - 17, 650, 34, "#ffffff15", 10);
          const q = ease((t - m * 0.18) / 2.2);
          rect(286, y - 17, q * val * 19400, 34, col, 10);
          text(num(val, 5), 1190, y, 38, ivory, "right");
        });
      }
    }
    function surge() {
      if (j < 3) {
        const count = j === 1 ? 1 : 3;
        for (let k = 0; k < count; k++) {
          const x = count === 1 ? 610 : 231 + k * 409;
          for (let m = 0; m < 100; m++) {
            const cx = x + ((m % 10) - 4.5) * 22,
              cy = 280 + (Math.floor(m / 10) - 4.5) * 21;
            const q =
              j === 2 && k === 0 ? 1 : ease((t - 0.9 * k - m * 0.009) / 0.85);
            alpha(q, () =>
              ball(cx, cy - 65 * (1 - q), 6.4, q > 0.95 ? salmon : gold),
            );
          }
          label(k ? "Retry " + k : "HTTP 429", x, 437, k ? gold : salmon, 32);
        }
        if (j === 1)
          alpha(p, () => {
            text("100", 927, 262, 76, ivory);
            label(T("requêtes", "requests"), 927, 328, pale);
          });
      } else if (j === 3) {
        const caps = [500, 1000, 2000];
        caps.forEach((cap, k) => {
          const y = 191 + k * 102;
          text("Retry " + (k + 1), 84, y, 33, pale, "left");
          const w = cap * 0.345;
          rect(275, y - 24, w, 48, "#82e5d125", 10, mint + "99");
          for (let i = 0; i < 15; i++) {
            const dest = ((i * 43 + k * 21 + 7) % 101) / 101;
            const q = ease((t - 0.018 * i - 0.45 * k) / 2.2);
            ball(
              283 + (w - 16) * dest * q,
              y + ((i % 3) - 1) * 11,
              4.7,
              i % 3 === 0 ? gold : mint,
            );
          }
          text(cap + " ms", 1190, y, 33, ivory, "right");
        });
        text(
          T(
            "Exemple de fenêtres par tentative",
            "Example delay windows by attempt",
          ),
          640,
          469,
          29,
          pale,
        );
      } else {
        text(T("Temps restant", "Time left"), 110, 184, 30, pale, "left");
        rect(112, 234, 600, 56, mint, 8);
        label("300 ms", 410, 262, ink, 35);
        const q = ease((t - 0.3) / 2.8);
        rect(112, 327, 820 * q, 56, salmon, 8);
        line(712, 171, 712, 420, ivory, 3);
        alpha(q, () => {
          label("410 ms", 410, 355, ink, 35);
          check(1020, 355, false, salmon);
        });
        label(
          T("Attente proposée", "Proposed wait"),
          357,
          442,
          salmon,
          32,
          470,
        );
      }
    }

    function geometry() {
      const X = 284,
        Y = 417,
        r = 279;
      const angle =
        ((j === 1 ? 0 : j === 2 ? 30 * p : j === 3 ? 30 : 30 + 60 * p) * tau) /
        360;
      const x = X + r * Math.cos(angle),
        y = Y - r * Math.sin(angle);
      c.strokeStyle = "#ffffff36";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(X, Y, r, -tau / 4, 0);
      c.stroke();
      line(X, 115, X, Y + 18, pale + "75");
      line(X - 28, Y, 680, Y, sky + "66");
      arrow(X, Y, X + r * (j === 1 ? p : 1), Y, sky);
      ball(X, Y, 7, ivory);
      label(T("Requête", "Query"), 521, 463, sky, 30);
      if (j > 1) {
        c.beginPath();
        c.moveTo(X, Y);
        c.arc(X, Y, 85, -angle, 0);
        c.closePath();
        c.fillStyle = "#ffcc8350";
        c.fill();
        arrow(X, Y, x, y, mint);
        pulse(x, y, mint);
        label(T("Clause", "Clause"), x + 14, y - 37, mint, 31);
        if (j >= 3) {
          save(() => {
            c.setLineDash([6, 7]);
            line(x, y, x, mix(y, Y, j === 3 ? p : 1), gold, 3);
          });
          const v = j === 3 ? ease((t - 1.6) / 1.4) : 1;
          line(X, Y + 3, X + (x - X) * v, Y + 3, gold, 6);
        }
      }
      text(
        j === 1 ? "‖q‖ = 1" : Math.round((angle * 360) / tau) + "°",
        963,
        236,
        76,
        ivory,
      );
      if (j >= 3)
        label("cos θ ≈ " + num(Math.cos(angle), 3), 962, 343, gold, 43, 464);
      else label(j === 1 ? "q = (1, 0)" : "‖d‖ = 1", 962, 337, mint, 39);
    }
    function claims() {
      const items = [
        T("12 M€", "€12M"),
        "+8 %",
        T("Marge stable", "Flat margin"),
        T("Italie ?", "Italy?"),
      ];
      const count = [0, 3, 2, 3, 4][j];
      for (let k = 0; k < 4; k++) {
        if (k === 3 && count < 4) continue;
        const x = 185 + k * 305,
          col = k === 3 ? salmon : k < count ? mint : "#617988";
        const q = ease((t - 0.18 * k) / 0.95);
        alpha(q, () => {
          const y = 254 + 38 * (1 - q);
          plate(x, y, 268, 163, col);
          mark(1, x, y - 37, 0.43, col);
          label(items[k], x, y + 35, col, 35, 222);
          if (k < count) check(x, y + 125, k < 3, col);
        });
      }
      text(
        j === 1
          ? T("3 faits de référence", "3 reference facts")
          : T("Fidélité", "Faithfulness") +
              "   " +
              Math.min(count, 3) +
              " / " +
              count +
              "       ·       " +
              T("Couverture", "Coverage") +
              "   " +
              Math.min(count, 3) +
              " / 3",
        640,
        459,
        36,
        ivory,
      );
    }
    function payment() {
      const x = [194, 640, 1086],
        y = 290;
      const captions = [
        T("Agent", "Agent"),
        T("Registre", "Ledger"),
        T("Prestataire", "Provider"),
      ];
      for (let k = 0; k < 3; k++) {
        const col = [sky, gold, mint][k];
        dial(x[k], y, 91, col, 0.04 * t);
        mark([5, 1, 6][k], x[k], y, 0.67, col);
        label(captions[k], x[k], 445, col, 34);
      }
      const m = j === 1 ? 0 : j === 2 ? 1 : j === 3 ? 1 : 0;
      const q = ease((t - 0.15) / 2.3);
      if (j < 4) arrow(x[m] + 120, y - 23, x[m + 1] - 120, y - 23, gold);
      if (j > 1)
        arrow(
          x[m + 1] - 120,
          y + 22,
          x[m] + 120,
          y + 22,
          j === 2 ? salmon : mint,
        );
      if (j < 4) pulse(x[m] + 120 + q * 206, y - 23, gold);
      if (j > 1) {
        const k = ease((t - (j === 4 ? 0 : 2.55)) / 1.85);
        if (j === 2 && k > 0.5) check(862, y + 22, false, salmon);
        else pulse(x[m + 1] - 120 - k * 206, y + 22, mint);
      }
      label(
        [
          "",
          "order-42   ·   150 EUR",
          "Timeout",
          "order-42   ·   " + T("Vérifier le reçu", "Check receipt"),
          T("Un débit confirmé", "One confirmed debit"),
        ][j],
        640,
        136,
        j === 2 ? salmon : ivory,
        38,
        745,
      );
    }
    function threshold() {
      const m = AtlasMetrics,
        { scores, positives } = m.tickets();
      const cut = [50, 50, 50, 70, 30][j],
        previous = [50, 50, 50, 50, 70][j];
      const v = Math.round(mix(previous, cut, p));
      const [tp, fp, fn] = m.classify(v),
        X = (s) => 280 + 8.8 * s;
      rect(X(v), 171, 1167 - X(v), 181, "#ffca8017", 4);
      [0, 1].forEach((k) => {
        text(
          k ? T("Ordinaires", "Routine") : T("Urgences", "Urgent"),
          64,
          209 + k * 101,
          32,
          ivory,
          "left",
        );
        line(271, 209 + k * 101, 1165, 209 + k * 101, "#ffffff42");
      });
      scores.forEach((s, k) => {
        const u = positives.has(k),
          x = X(s),
          y = (u ? 209 : 310) + (k % 2 ? 7 : -7);
        const good = s >= v === u,
          col = j === 1 ? sky : good ? mint : salmon;
        if (u) path(`M${x} ${y - 13}l13 13 -13 13 -13 -13Z`, col, 1, true);
        else ball(x, y, 10, col);
      });
      line(X(v), 149, X(v), 368, gold, 4);
      label(v + " %", X(v), 126, gold, 32);
      for (let i = 0; i < 5; i++) label(25 * i, X(i * 25), 384, pale, 26);
      text(
        j === 1
          ? T("Alerte si score ≥ 50 %", "Alert when score ≥ 50%")
          : T("Coût", "Cost") +
              "     " +
              fp +
              " × 4 €  +  " +
              fn +
              " × 15 €  =  " +
              (fp * 4 + fn * 15) +
              " €",
        640,
        462,
        39,
        ivory,
      );
    }
    function attention() {
      const w = AtlasMetrics.attention([0, 2, 1], [1, 4, 2]);
      [T("Le", "The"), "train", T("arrive", "arrives")].forEach((word, k) => {
        const col = [sky, gold, mint][k],
          y = 180 + k * 103;
        plate(172, y, 209, 71, col);
        label(word, 172, y, col, 38);
        const val = [0, 2, 1][k];
        const shown =
          j === 1
            ? String(val)
            : j === 2
              ? val + " − 2 = " + (val - 2)
              : num(w.w[k] * 100, 1) + " %";
        label(shown, 450, y, ivory, 37, 310);
        if (j <= 2) {
          const z = j === 1 ? val : val - 2 * p;
          line(820, y - 40, 820, y + 40, pale, 2);
          rect(
            820 + Math.min(0, z * 110),
            y - 13,
            Math.max(3, Math.abs(z * 110)),
            26,
            col,
            5,
          );
          pulse(820 + z * 110, y, col);
        } else {
          const len = 530 * w.w[k] * (j === 3 ? p : 1);
          rect(608, y - 13, 367, 26, "#ffffff1c", 9);
          rect(608, y - 13, len, 26, col, 8);
          if (j === 4) {
            ribbon(987, y, 1068, y, col, (t * 0.56 + 0.2 * k) % 1);
            label("× " + [1, 4, 2][k], 1120, y, col, 39);
          }
        }
      });
      label(
        [
          "",
          T("Scores mis à l’échelle", "Scaled scores"),
          T("Maximum = 2", "Maximum = 2"),
          "softmax   ·   Σ w = 1",
          "Σ wᵢ vᵢ  ≈  " + num(w.out, 3),
        ][j],
        640,
        474,
        ivory,
        36,
        840,
      );
    }
    function lora() {
      const m = AtlasMetrics.lora(4096, 8, 1, 1);
      const matrix = (x, y, w, h, col) => {
        rect(x, y, w, h, col + "35", 3, col);
        const focus = ease((t - 0.8) / 4);
        rect(x + 1, y + 1, (w - 2) * focus, h - 2, col + "20", 1);
        line(x + focus * w, y, x + focus * w, y + h, col, 2);
        for (let i = 1; i < Math.round(w / 19); i++)
          line(x + i * 19, y, x + i * 19, y + h, col + "70", 1.3);
        for (let i = 1; i < Math.round(h / 19); i++)
          line(x, y + i * 19, x + w, y + i * 19, col + "70", 1.3);
      };
      matrix(125, 154, 228, 228, sky);
      label("W", 239, 111, sky, 35);
      label("4096 × 4096", 239, 426, sky, 33);
      if (j > 1) {
        alpha(j === 2 ? p : 1, () => {
          matrix(898, 249, 228, 38, gold);
          label("A", 1012, 170, gold, 39);
          label("8 × 4096", 1012, 426, gold, 33);
        });
      }
      if (j > 2) {
        alpha(j === 3 ? p : 1, () => {
          matrix(619, 154, 38, 228, mint);
          label("B", 638, 111, mint, 35);
          label("4096 × 8", 638, 426, mint, 33);
          label("+", 450, 270, ivory, 56);
          label("×", 777, 270, ivory, 56);
        });
      }
      if (j === 1) text("16 777 216", 803, 266, 72, ivory);
      if (j === 4) text("2 × 4096 × 8 = " + m.add, 640, 497, 34, gold);
    }
    function memory() {
      const model = AtlasMetrics.memory(8, 16, 4096, 12, 3);
      const kv = j < 3 ? 0 : j === 3 ? Math.ceil(12 * p) : 12 + Number(t > 1.3);
      const unit = T(" Gio", " GiB"),
        budget = 24,
        x = 98,
        k = 42;
      const total = model.weights + (j > 1 ? 3 : 0) + kv * 0.5;
      rect(x, 224, 1090, 94, "#ffffff19", 9);
      rect(x, 224, k * model.weights * (j === 1 ? p : 1), 94, sky, 5);
      if (j > 1)
        rect(
          x + model.weights * k,
          224,
          3 * k * (j === 2 ? p : 1),
          94,
          gold,
          5,
        );
      for (let i = 0; i < kv; i++)
        rect(
          x + (model.weights + 3 + i * 0.5) * k,
          224,
          k / 2 - 2,
          94,
          i >= 12 ? salmon : mint,
          3,
        );
      line(x + k * budget, 177, x + k * budget, 365, ivory, 3);
      text("24" + unit, x + k * budget, 143, 32, ivory);
      label(T("Poids", "Weights"), 378, 375, sky, 33);
      if (j > 1) label("+ 3" + unit, 780, 375, gold, 32);
      if (j >= 3) label("KV × " + kv, 971, 375, mint, 31, 171);
      text(
        "≈ " + num(total, 2) + unit,
        640,
        464,
        48,
        total > 24 ? salmon : ivory,
      );
    }
    function latency() {
      const search = Math.round(
        mix([200, 200, 200, 200, 100][j], [200, 200, 200, 100, 500][j], p),
      );
      const m = AtlasMetrics.trace(search);
      const X = (t) => 334 + 0.89 * t;
      for (let k = 0; k < 10; k++) {
        const x = X(100 * k);
        line(x, 133, x, 414, "#b6dce82a", 1.5);
        if (!(k % 2)) label(k * 100, x, 119, pale, 26);
      }
      [
        T("Recherche", "Search"),
        T("Catalogue", "Catalog"),
        T("Génération", "Generation"),
      ].forEach((name, k) => {
        if (j === 1 && k === 2) return;
        const y = k * 96 + 184,
          col = [sky, gold, mint][k],
          start = k === 2 ? m.start : 0,
          len = [search, 300, 400][k];
        const w = 0.89 * len * (j === 1 || (j === 2 && k === 2) ? p : 1);
        text(name, 73, y, 33, ivory, "left", 239);
        rect(X(start), y - 27, w, 54, col, 9);
        if (w > 66) text(len, X(start) + w / 2, y, 30, ink);
      });
      if (j >= 2) line(X(m.start), 142, X(m.start), 414, ivory, 2);
      label(
        j === 1
          ? T("Départ simultané", "Simultaneous start")
          : "max(" + search + ", 300) + 400 = " + m.end + " ms",
        640,
        473,
        ivory,
        38,
        1040,
      );
    }
    c.save();
    c.lineJoin = "round";
    c.lineCap = "round";
    const cover = j === 0 || j === 5;
    c.save();
    c.beginPath();
    c.rect(0, 0, 1280, 540);
    c.clip();
    // Gentle camera move and depth layers, bounded by the artwork.
    const zoom = 1 + 0.022 * ease(t / 8);
    c.translate(640, 270);
    c.scale(zoom, zoom);
    c.translate(-640, -270);
    skyScene(cover);
    if (cover) {
      const orbit = 193,
        ox = 949 + Math.cos(time * 0.12 + n) * 16,
        oy = 225 + Math.sin(time * 0.12) * 12;
      for (let d = 0; d < 3; d++) {
        const angle = time * 0.34 + d * 2.094;
        const x = ox + orbit * Math.cos(angle),
          y = oy + orbit * Math.sin(angle);
        glow(x, y, 18, gold + "70");
        star(x, y, 5 + Math.sin(time * 2 + d) * 2, gold);
      }
    }
    const slide = 1 - ease(t / 1.1);
    c.translate(0, slide * (cover ? 7 : 13));

    if (cover) {
      const offset = 18 * (1 - ease(t / 1.1));
      text("ATLAS   /   " + two(n + 1), 72, 87, 28, gold, "left");
      line(72, 127, 253, 127, gold, 2);
      star(271, 127, 9, gold);
      text(category.toUpperCase(), 72, 209, 31, a, "left", 657);
      const title = chapters[j].title;
      c.font = "700 72px FR,Georgia,serif";
      let lines = [title];
      if (c.measureText(title).width > 638) {
        const words = title.split(" ");
        let split = 1;
        for (let i = 1; i < words.length; i++)
          if (
            Math.abs(words.slice(0, i).join(" ").length - title.length / 2) <
            Math.abs(words.slice(0, split).join(" ").length - title.length / 2)
          )
            split = i;
        lines = [words.slice(0, split).join(" "), words.slice(split).join(" ")];
      }
      lines.forEach((s, i) =>
        text(
          s,
          72,
          326 + offset + (i - (lines.length - 1) / 2) * 84,
          72,
          ivory,
          "left",
          657,
          true,
        ),
      );
      line(72, 457, 72 + 323 * (0.44 + 0.56 * ease(t / 1.6)), 457, a, 2);
    } else {
      text(chapters[j].title, 69, 67, 46, ivory, "left", 905, true);
      for (let k = 1; k <= 4; k++)
        star(1005 + k * 42, 66, k === j ? 16 : 9, k <= j ? a : "#516477");
      [
        gate,
        ranking,
        surge,
        geometry,
        claims,
        payment,
        threshold,
        attention,
        lora,
        memory,
        gate,
        latency,
      ][n]();
    }
    c.restore();
    // The pen trace doubles as a cue for the next term.
    equation(c, episode, time, english);
    if (j && t < 0.42)
      rect(0, 0, 1280, 540, "#081926" + twoHex(1 - ease(t / 0.42)));
    if (j < 5 && end < 0.26)
      rect(0, 0, 1280, 540, "#081926" + twoHex(1 - ease(end / 0.26)));
    c.restore();
  }
  function twoHex(n) {
    return Math.round(255 * clamp(n))
      .toString(16)
      .padStart(2, "0");
  }
  // Short, original modal score. Synthesize only after a listener opts in.
  const rate = 24000;
  function score(n) {
    const data = new Float32Array(rate * duration);
    const root = [50, 53, 48, 55, 50, 45][n % 6];
    function note(at, key, length, strength, pad = false) {
      const offset = Math.round(at * rate),
        total = Math.min(Math.floor(length * rate), data.length - offset);
      const step = (tau * 440 * 2 ** ((root + key - 69) / 12)) / rate;
      const fall = Math.exp(-(pad ? 1.8 : 5.5) / (rate * length));
      const attack = Math.round(rate * (pad ? 0.43 : 0.009));
      for (const [h, weight] of pad
        ? [
            [1, 1],
            [2, 0.19],
          ]
        : [
            [1, 1],
            [2, 0.25],
            [3.005, 0.13],
            [4.01, 0.04],
          ]) {
        const sn = Math.sin(step * h),
          cs = Math.cos(step * h);
        let x = 0,
          y = strength * weight;
        for (let i = 0; i < total; i++) {
          data[offset + i] +=
            x * Math.min(1, i / attack, (total - i) / (rate * 0.35));
          const tmp = x;
          x = (x * cs + y * sn) * fall;
          y = (y * cs - tmp * sn) * fall;
        }
      }
    }
    const harmony = [
      [0, 7, 12, 15, 19],
      [0, 7, 14, 15, 22],
      [-4, 3, 12, 15, 19],
      [-2, 5, 10, 14, 17],
      [-5, 2, 10, 14, 19],
      [0, 7, 12, 15, 19],
    ];
    starts.forEach((at, i) => {
      const chord = harmony[i],
        span = (starts[i + 1] ?? duration) - at;
      note(at, chord[0] - 12, span + 0.25, 0.098, true);
      note(at + 0.12, chord[1], span - 0.1, 0.048, true);
      const pattern =
        i === 5
          ? [0, 1, 2, 4, 3, 2]
          : [
              [1, 2, 4, 3, 1, 2],
              [0, 3, 2, 4, 3, 1],
              [2, 4, 3, 1, 2, 3],
            ][(n + i) % 3];
      pattern.forEach((idx, k) =>
        note(
          at + [0, 0.5, 1.25, 2.5, 3, 4][k],
          chord[idx] + (k === 0 ? 12 : 0),
          k === 5 ? 2.8 : 2.1,
          [0.105, 0.076, 0.064, 0.071, 0.044, 0.058][k],
        ),
      );
    });
    return data;
  }
  return { info, paint, notation, ids, starts, duration, shot, score, rate };
})();
