// One entry point, three mechanisms, three checkpoints and a change of assumption.
const LessonDepth = {
  "debutant/0": tr(
    {
      opening:
        "Une caisse est bloquée. Le message « Je ne peux plus encaisser » doit passer avant « Merci, ce n’est plus urgent ». Comment faire le tri ?",
      reason: [
        "Une règle relie un test à une action. Pour la vérifier, garde le même message et change un seul mot. Si la priorité bascule, tu as identifié l’indice décisif.",
        "Un modèle supervisé reçoit aussi la réponse attendue pendant l’entraînement. Quand il se trompe, une mesure de l’erreur guide la modification de ses poids. Ensuite, il doit classer des messages sans voir la réponse.",
        "Un score devient une décision quand on choisit un seuil. Baisser ce seuil envoie davantage de messages dans la file urgente. Il faut regarder à la fois les urgences retrouvées et les fausses alertes.",
      ],
      landmarks: [
        "2 messages à trier",
        "1 fausse alerte + 1 oubli",
        "Contrôle sur des messages inédits",
      ],
      change: "Et si on exclut « pas urgent » ?",
      outcome:
        "Le premier message retrouve sa place. La panne sans le mot « urgent » reste invisible. Ajoute les deux messages au test de la prochaine règle.",
    },
    {
      opening:
        "A checkout is down. “I can’t take payments” should come before “Thanks, it’s no longer urgent.” How would you sort them?",
      reason: [
        "A rule connects a test to an action. Change just one word in a message. If the priority flips, you have found the clue that triggered the rule.",
        "During training, a supervised model sees the expected answer too. A measure of its error guides adjustments to its weights. Later it must classify messages without seeing the answer.",
        "A threshold turns a score into a decision. A lower threshold sends more messages to the urgent queue. Count both the emergencies recovered and the false alarms.",
      ],
      landmarks: [
        "2 messages to sort",
        "1 false alarm + 1 missed outage",
        "Check on unseen messages",
      ],
      change: "What if we exclude “not urgent”?",
      outcome:
        "That fixes the first message. The outage still lacks the keyword. Keep both messages in the test set for the next rule.",
    },
  ),
  "debutant/1": tr(
    {
      opening:
        "À 8 h, tu sais où va partir ton colis. Tu apprendras ce soir s’il est arrivé à temps. Qu’avais-tu le droit de savoir ce matin ?",
      reason: [
        "Choisis ce que tu veux compter avant de remplir la table. Une ligne par colis permet d’estimer une proportion de colis en retard. Une ligne par scan répondrait à une autre question.",
        "Une feature doit pouvoir être calculée à l’instant où tu prédis. Pour le vérifier, cache tout ce qui arrive après cet instant et reconstruis la ligne.",
        "Le label décrit le résultat observé une fois le délai écoulé. Tant que ce résultat est inconnu, exclure la ligne du calcul évite de compter à tort un succès.",
      ],
      landmarks: [
        "8 h · départ, 12 km",
        "2 scans, toujours 1 colis",
        "18 h 20 · retard de 20 min",
      ],
      change: "Et si la prévision a lieu à midi ?",
      outcome:
        "Le scan de 10 h devient utilisable s’il est déjà remonté. Celui de 14 h reste dans le futur. Change aussi l’heure de référence des exemples d’entraînement.",
    },
    {
      opening:
        "At 8 am you know where a parcel is going. This evening you’ll find out whether it was on time. What could you have known this morning?",
      reason: [
        "Decide what you are counting before you build a table. One row per parcel lets you estimate the proportion of late parcels. One row per scan answers a different question.",
        "A feature must be available when you make the prediction. Hide everything that happens after that instant and try rebuilding the row.",
        "A label records the outcome once it can be observed. Excluding pending outcomes from the calculation prevents counting them as successes.",
      ],
      landmarks: [
        "8 am · departure, 12 km",
        "2 scans, still 1 parcel",
        "6:20 pm · 20 minutes late",
      ],
      change: "What if we predict at noon?",
      outcome:
        "The 10 am scan can now be used if it has arrived. The 2 pm scan is still in the future. Change the prediction time in the training examples too.",
    },
  ),
  "debutant/2": tr(
    {
      opening:
        "Relire dix fois le même sujet aide à retenir les réponses. Pour vérifier ce que tu as appris, il te faut des questions inédites.",
      reason: [
        "Un modèle peut retenir les particularités d’une facture, comme sa disposition exacte. Une copie dans un autre lot réutilise ces indices et donne l’illusion d’une capacité nouvelle.",
        "Chaque fois qu’un score te fait changer un réglage, les données qui l’ont produit ont influencé le choix. C’est le rôle du lot de validation.",
        "Le test estime la performance après les choix. Pour mesurer la lecture de nouveaux documents, garde les copies d’une même facture ensemble et vérifie que les groupes sont disjoints.",
      ],
      landmarks: [
        "20 images, dont 8 copies",
        "14 bonnes lectures sur 20",
        "6 sur 12 inédites · 50 %",
      ],
      change: "Et si les copies changent de nom ?",
      outcome:
        "Deux noms différents peuvent désigner le même contenu. Compare les empreintes des fichiers identiques et regroupe aussi les variantes par identifiant de facture.",
    },
    {
      opening:
        "Reading one exam ten times helps you remember the answers. To check what you learned, you need questions you have never seen.",
      reason: [
        "A model can memorize a particular invoice layout. A copy in another set reuses those clues and creates the illusion that the model can handle something new.",
        "Whenever a score changes your choice of settings, the data behind it has influenced your decision. That is what validation data is for.",
        "The test estimates performance after the choices are fixed. To measure performance on new documents, group copies by invoice and check that no group crosses the split.",
      ],
      landmarks: [
        "20 images including 8 copies",
        "14 correct out of 20",
        "6 out of 12 new images · 50%",
      ],
      change: "What if the copies are renamed?",
      outcome:
        "Different file names can hide identical content. Compare file hashes for exact copies and group variants by invoice ID as well.",
    },
  ),
  "debutant/3": tr(
    {
      opening:
        "Sur dix alertes, quatre sont justifiées. Mais combien d’urgences n’ont jamais déclenché d’alerte ? Ce sont deux questions différentes.",
      reason: [
        "La precision répond à la personne qui traite les alertes. Parmi toutes celles reçues, quelle proportion mérite son attention ? Une fausse alerte augmente le dénominateur sans augmenter le numérateur.",
        "Le recall répond à la personne responsable des incidents. Il faut donc retrouver les urgences qui n’ont déclenché aucune alerte, par exemple en auditant aussi les messages ignorés.",
        "Chaque dossier pèse autant dans l’accuracy. Si les urgences sont rares, ignorer toutes les demandes peut donner un score élevé. Compare ce score au coût des deux types d’erreur.",
      ],
      landmarks: [
        "4 vraies alertes, 6 fausses, 1 oubli",
        "4 ÷ 10 contre 4 ÷ 5",
        "6 × 4 € + 1 × 15 € = 39 €",
      ],
      change: "Et sans aucune alerte ?",
      outcome:
        "15 dossiers sur 20 seraient bien classés, soit 75 % d’accuracy. Mais le recall tomberait à 0 % et les cinq oublis coûteraient 75 €. La precision serait indéfinie.",
    },
    {
      opening:
        "Four out of ten alerts were real emergencies. How many emergencies never triggered an alert? That is a different question.",
      reason: [
        "Precision takes the operator’s perspective. What share of incoming alerts deserves attention? A false alarm increases the denominator without adding a correct detection.",
        "Recall takes the incident owner’s perspective. You need to find emergencies that never triggered an alert, for instance by auditing ignored messages too.",
        "Accuracy gives every case the same weight. If emergencies are rare, ignoring them all can produce a high score. Compare that score with the cost of each type of mistake.",
      ],
      landmarks: [
        "4 true alerts, 6 false, 1 missed",
        "4 ÷ 10 versus 4 ÷ 5",
        "6 × €4 + 1 × €15 = €39",
      ],
      change: "What if there are no alerts?",
      outcome:
        "Accuracy would reach 75% with 15 correct cases out of 20. Recall would fall to 0% and the five misses would cost €75. There would be no alerts from which to compute precision.",
    },
  ),
  "debutant/4": tr(
    {
      opening:
        "Complète « La gare est… ». Plusieurs mots conviennent. Même une phrase parfaite ne te dit pas si tu peux prendre ton train ce soir.",
      reason: [
        "Le tokenizer associe à chaque fragment un identifiant numérique. Un mot rare peut nécessiter plusieurs fragments. On compte donc les tokens avec le tokenizer du modèle choisi.",
        "La fenêtre de contexte délimite ce que le modèle peut prendre en compte pendant cet appel. Si un passage est retiré pour tenir dans la fenêtre, il ne peut plus servir de preuve dans le texte fourni.",
        "Le modèle donne un score aux suites possibles. Après conversion en probabilités, on peut prendre la plus élevée ou tirer au hasard selon ces poids. Le token choisi change la suite du calcul.",
      ],
      landmarks: [
        "60 % + 30 % + 10 % = 100 %",
        "« ouverte » rejoint le contexte",
        "Horaire réel encore inconnu",
      ],
      change: "Et avec un tirage aléatoire ?",
      outcome:
        "Si on attribue les nombres de 1 à 60 à « ouverte », de 61 à 90 à « fermée » et le reste à « loin », le tirage 74 donne « fermée ». Les faits, eux, n’ont pas changé.",
    },
    {
      opening:
        "Complete “The station is…”. Several words fit. Even a perfect sentence cannot tell you whether you can catch a train there tonight.",
      reason: [
        "The tokenizer assigns an integer ID to each fragment. A rare word may take several fragments. Count tokens using the tokenizer for the model you plan to use.",
        "The context window limits what the model can use during this call. A passage removed to fit the window can no longer serve as evidence in the supplied text.",
        "The model scores possible continuations. Once these become probabilities, you can take the highest or sample according to their weights. The chosen token changes what is computed next.",
      ],
      landmarks: [
        "60% + 30% + 10% = 100%",
        "“open” joins the context",
        "Actual hours still unknown",
      ],
      change: "What if we sample instead?",
      outcome:
        "Assign numbers 1 to 60 to “open”, 61 to 90 to “closed” and the rest to “far”. Drawing 74 gives “closed”. The facts have not changed.",
    },
  ),
  "debutant/5": tr(
    {
      opening:
        "Tu veux inscrire le total d’un reçu dans un tableur. Écrire 42 dans une colonne prévue pour les centimes transforme 42 € en 0,42 €.",
      reason: [
        "Une consigne d’extraction doit préciser le champ, son unité et le comportement si la donnée manque. Cela distingue une valeur nulle réellement lue d’un montant inconnu.",
        "Le JSON distingue un nombre, une chaîne entre guillemets et la valeur null. Un programme qui additionne des montants a besoin de connaître à la fois le type et l’unité.",
        "Un schéma vérifie des contraintes déclarées, comme la présence d’une clé ou le type entier. Une seconde vérification rapproche la valeur du reçu, car une somme fausse peut respecter toutes ces règles.",
      ],
      landmarks: [
        "42 € TTC × 100",
        "amount_cents = 4200",
        "700 centimes correspondraient à la TVA",
      ],
      change: "Et si le modèle renvoie 42 ?",
      outcome:
        "42 est un entier valide. Converti depuis les centimes, il donne 0,42 €. Compare cette valeur au total TTC de 42 € pour détecter l’erreur d’unité.",
    },
    {
      opening:
        "You want to enter a receipt total in a spreadsheet. Typing 42 in a cents column turns €42 into €0.42.",
      reason: [
        "An extraction instruction should specify the field, its unit and what to do if it is missing. This separates a genuine zero from an unknown amount.",
        "JSON distinguishes a number, a quoted string and null. Code that adds amounts needs to know both their type and their unit.",
        "A schema checks explicit constraints such as required keys and integer types. Reconcile the value with the receipt separately. A wrong amount can still satisfy every schema rule.",
      ],
      landmarks: [
        "€42 total × 100",
        "amount_cents = 4200",
        "700 cents would be the tax",
      ],
      change: "What if the model returns 42?",
      outcome:
        "42 is a valid integer. Converted from cents, it means €0.42. Reconcile it with the €42 total to catch the unit error.",
    },
  ),
  "debutant/6": tr(
    {
      opening:
        "Un magasin promet des retours sous 30 jours. Peux-tu en conclure que le retour est gratuit ? Il te manque encore une information.",
      reason: [
        "Sépare les faits demandés. Une question sur un retour gratuit contient deux recherches différentes, l’une sur le délai, l’autre sur le coût. Un seul extrait peut couvrir la première seulement.",
        "Une preuve doit permettre de retrouver la conclusion en respectant les conditions du texte. Vérifie le produit, les dates et les exceptions avant d’appliquer la règle.",
        "Place la citation près du fait qu’elle justifie. Un lecteur doit pouvoir relire la phrase et reconstruire la conclusion sans deviner le lien.",
      ],
      landmarks: [
        "2 faits demandés",
        "2 jours après réception, limite de 30",
        "1 fait établi sur 2",
      ],
      change: "Et si le tarif concerne un autre pays ?",
      outcome:
        "Même si le texte dit « gratuit », son champ d’application diffère. Cherche les conditions du bon pays et garde la réponse sur le délai si elle reste applicable.",
    },
    {
      opening:
        "A shop allows returns within 30 days. Can you conclude that returns are free? One piece of information is still missing.",
      reason: [
        "Separate the facts being requested. A question about a free return involves two searches, one for the deadline and one for the cost. A passage may cover just the first.",
        "Evidence has to support the conclusion under the stated conditions. Check the product, dates and exceptions before applying a rule.",
        "Place the citation next to the claim it supports. A reader should be able to reconstruct the conclusion by reading the passage.",
      ],
      landmarks: [
        "2 facts requested",
        "2 days after delivery, 30 allowed",
        "1 of 2 facts established",
      ],
      change: "What if the price is for a different country?",
      outcome:
        "Even if it says “free”, the policy applies elsewhere. Look up terms for the right country and keep the deadline only if it still applies.",
    },
  ),
  "debutant/7": tr(
    {
      opening:
        "Un portique laisse entrer les personnes de 18 ans ou plus. À 18 ans pile, la différence entre « plus de » et « au moins » décide du passage.",
      reason: [
        "Une affectation comme status = 503 lie un nom à une valeur. Le programme peut relire ce nom plusieurs fois. Vérifie que le code HTTP a été converti en entier avant de le comparer à des nombres.",
        "La comparaison chaînée 500 <= status < 600 vérifie deux bornes. Elle s’arrête dès que la première est fausse. Le signe égal inclut 500, la borne stricte exclut 600.",
        "L’indentation regroupe les lignes exécutées ensemble. Avec if et else, un seul des deux blocs est choisi, puis le programme reprend après les deux blocs.",
      ],
      landmarks: ["500 ≤ 503 < 600", "True → 5xx", "429 < 500 → other"],
      change: "Et aux limites ?",
      outcome:
        "499 et 600 passent dans else. 500 et 599 passent dans if. Ces quatre tests révèlent aussitôt une confusion entre < et <=.",
    },
    {
      opening:
        "A gate admits people aged 18 or over. On your 18th birthday the difference between “over” and “at least” decides whether you get in.",
      reason: [
        "An assignment such as status = 503 binds a name to a value. The program can reuse that name. Check that the HTTP status is an integer before comparing it with numbers.",
        "The chained comparison 500 <= status < 600 checks two bounds. It stops if the first is false. The equality sign includes 500 and the strict upper bound excludes 600.",
        "Indentation groups statements that execute together. With if and else, one block runs and execution resumes after both blocks.",
      ],
      landmarks: ["500 ≤ 503 < 600", "True → 5xx", "429 < 500 → other"],
      change: "What about the boundaries?",
      outcome:
        "499 and 600 take the else branch. 500 and 599 take the if branch. These four tests catch a misplaced equality sign.",
    },
  ),
  "debutant/8": tr(
    {
      opening:
        "Dix carreaux à peindre et des équipes de quatre. Il faut trois équipes. Comment éviter que les deux dernières personnes peignent hors du cadre ?",
      reason: [
        "Une équipe représente un bloc et chaque peintre un thread. Ce découpage décrit le travail à faire, sans imposer que tous les threads démarrent ensemble. Le CPU prépare les données et lance une fonction sur le GPU. Copier puis récupérer les données prend du temps. Sur un petit tableau, ce coût peut dominer le calcul.",
        "Des threads exécutent le même programme sur des indices différents. Pour écrire sans conflit, attribue à chaque pixel une seule destination et vérifie que deux threads ne la modifient pas ensemble.",
        "Dans une grille à une dimension, on numérote les blocs et les threads à partir de zéro. L’indice global indique combien de threads précèdent celui-ci. La borne du tableau doit être vérifiée avant tout accès.",
      ],
      landmarks: [
        "3 blocs × 4 threads = 12",
        "Bloc 2, position 1 → indice 9",
        "10 écritures, 2 threads écartés",
      ],
      change: "Et pour 12 pixels ?",
      outcome:
        "La grille de trois blocs suffit toujours. Les indices 10 et 11 deviennent valides. Garder la condition i < nombre_de_pixels protège aussi les prochaines tailles.",
    },
    {
      opening:
        "Ten tiles to paint and teams of four. You need three teams. How do you keep the last two people from painting outside the frame?",
      reason: [
        "A team represents a block and each painter a thread. This divides up the work without requiring every thread to start together. The CPU prepares the data and launches a function on the GPU. Moving data there and back takes time. For a small array that cost can dominate the computation.",
        "Threads run the same program at different indices. Give each pixel a single destination and make sure no two threads write it at once.",
        "In a one-dimensional grid, blocks and threads are numbered from zero. The global index counts the threads before this one. Check the array bound before accessing it.",
      ],
      landmarks: [
        "3 blocks × 4 threads = 12",
        "Block 2, position 1 → index 9",
        "10 writes, 2 threads skip",
      ],
      change: "What about 12 pixels?",
      outcome:
        "Three blocks still suffice. Indices 10 and 11 become valid. Keeping the guard i < pixel_count protects future sizes too.",
    },
  ),
  "module/0": tr(
    {
      opening:
        "Tu cherches le préavis dans un classeur de contrats. L’index t’amène à la bonne page. Encore faut-il lire la version signée avant de donner un chiffre.",
      reason: [
        "L’index garde des passages associés à un document, une version et des droits. Le découpage détermine ce qui pourra ressortir ensemble. Si la durée et son exception sont séparées, conserve un lien vers la clause complète.",
        "Un embedding transforme un passage en liste de nombres. Pour comparer une requête à un passage, les deux représentations doivent être compatibles. Le cosinus compare leurs directions et ignore leur longueur lorsqu’elles sont non nulles.",
        "Le premier classement réduit la liste à quelques candidats. Un reranker peut ensuite examiner ensemble chaque paire question et passage. Vérifie que le bon passage a survécu à la première sélection avant de régler la seconde.",
      ],
      landmarks: [
        "Ancienne version · 3 ÷ 5 = 0,6",
        "Version signée · 4 ÷ 5 = 0,8",
        "60 jours seulement si la clause le confirme",
      ],
      change: "Et si on double le vecteur signé ?",
      outcome:
        "Il devient (8, 6), de longueur 10. Le cosinus reste 8 ÷ 10 = 0,8. Un produit scalaire brut passerait de 4 à 8. Vérifie la métrique utilisée par l’index.",
    },
    {
      opening:
        "You need the notice period in a binder of contracts. The index leads you to a page. You still need to read the signed version before quoting a number.",
      reason: [
        "The index ties passages to a document, version and access rules. Chunk boundaries determine what comes back together. If a duration and its exception are split, keep a link to the full clause.",
        "An embedding represents text as a list of numbers. Query and document representations must be compatible. Cosine compares the directions of nonzero vectors regardless of their length.",
        "The first ranking selects a shortlist. A reranker can then read each question and passage together. Check that the right passage reached the shortlist before tuning the second ranking.",
      ],
      landmarks: [
        "Old version · 3 ÷ 5 = 0.6",
        "Signed version · 4 ÷ 5 = 0.8",
        "60 days only if the clause confirms it",
      ],
      change: "What if we double the signed vector?",
      outcome:
        "It becomes (8, 6) with length 10. Cosine stays at 8 ÷ 10 = 0.8. The raw dot product would go from 4 to 8. Check the index metric.",
    },
  ),
  "module/1": tr(
    {
      opening:
        "Tu demandes la durée, le prix et le préavis. On te donne deux informations exactes sur trois. La réponse est juste, mais suffit-elle ?",
      reason: [
        "Prépare une liste de faits vérifiables avant de lire les réponses. Fixe aussi les variantes acceptées. « Un an » peut compter pour « 12 mois » si le contrat leur donne le même sens.",
        "Découpe les réponses en affirmations distinctes. Pour chaque affirmation, cherche la phrase qui la soutient. Si le système s’abstient totalement, le dénominateur est nul. Suis cette abstention à part.",
        "Repars de la liste attendue et coche chaque fait correct une seule fois. Cette seconde lecture pénalise les omissions. Répéter une information déjà couverte ne change pas le résultat.",
      ],
      landmarks: [
        "3 attendus · durée, coût, préavis",
        "Fidélité 2/2 · couverture 2/3",
        "Préavis inventé · les deux scores valent 2/3",
      ],
      change: "Et si on cite le bon préavis ?",
      outcome:
        "Avec 60 jours et sa source, les trois affirmations sont justifiées et les trois faits couverts. Les deux scores passent à 3/3 selon cette grille.",
    },
    {
      opening:
        "You ask for the term, price and notice period. Two facts come back, both correct. Is that enough?",
      reason: [
        "Write a checklist of verifiable facts before reading answers. Decide which variants count. “One year” can match “12 months” if the contract treats them as equivalent.",
        "Break the answer into separate claims. Locate support for each one. With a complete abstention the denominator is zero. Track abstentions separately.",
        "Return to the reference list and count each correct fact once. This second pass catches omissions. Repeating an already covered fact adds nothing.",
      ],
      landmarks: [
        "3 targets · term, cost, notice",
        "Faithfulness 2/2 · coverage 2/3",
        "Invented notice · both scores now 2/3",
      ],
      change: "What if we cite the correct notice?",
      outcome:
        "With a supported 60-day notice all three claims are grounded and all three facts are covered. Both scores reach 3/3 under this rubric.",
    },
  ),
  "module/2": tr(
    {
      opening:
        "Un remboursement est lancé et l’écran se fige. Avant de cliquer une seconde fois, comment savoir si l’argent est déjà parti ?",
      reason: [
        "Décris l’état final attendu et la condition d’arrêt. Une demande de remboursement doit se terminer par un statut vérifié ou un transfert explicite à un humain si ce statut reste inconnu.",
        "Le modèle propose des arguments. Le code de l’outil vérifie leur forme, les droits et l’état métier avant d’agir. Relie chaque opération à une référence stable afin de reconnaître une reprise.",
        "Après chaque appel, distingue succès confirmé, refus et statut inconnu. Un timeout signifie que la réponse manque. L’opération peut avoir réussi juste avant la coupure.",
      ],
      landmarks: [
        "Commande 42 · solde de 35 €",
        "Accord + montant vérifié + clé stable",
        "Connexion perdue · statut inconnu",
      ],
      change: "Et si le statut est déjà « payé » ?",
      outcome:
        "Rapproche la référence, le montant et la devise. Si tout correspond à cette demande, enregistre le succès existant. Un deuxième appel de paiement risquerait un doublon.",
    },
    {
      opening:
        "You start a refund and the screen freezes. How can you tell whether the money already went out before pressing the button again?",
      reason: [
        "Specify the intended final state and a stopping condition. A refund request should end with a verified status or an explicit handoff if the status remains unknown.",
        "The model proposes arguments. Tool code validates their shape, permissions and business state before acting. Tie the operation to a stable reference so a retry can be recognized.",
        "After each call distinguish confirmed success, rejection and unknown status. A timeout means the reply is missing. The operation might have succeeded just before the connection dropped.",
      ],
      landmarks: [
        "Order 42 · €35 available",
        "Approval + verified amount + stable key",
        "Connection lost · status unknown",
      ],
      change: "What if the status is already “paid”?",
      outcome:
        "Match the reference, amount and currency against this request. If they agree, record the existing success. A second payment call could duplicate it.",
    },
  ),
  "module/3": tr(
    {
      opening:
        "Pour estimer une course de 4 km, tu comptes 2 minutes par kilomètre. Le trajet dure 10 minutes au lieu de 8. Comment améliorer l’estimation ?",
      reason: [
        "Écris la relation supposée avant de choisir un poids. Avec durée = poids × distance, chaque kilomètre ajoute la même durée et un trajet de zéro kilomètre dure zéro minute. Cette hypothèse exclut une attente fixe.",
        "En élevant les écarts au carré, les erreurs positives et négatives ne peuvent pas se compenser. Un écart deux fois plus grand pèse quatre fois plus. Après la moyenne, l’unité reste la minute carrée.",
        "On cherche le poids qui réduit la perte sur les données disponibles. Si les petits trajets sont toujours sous-estimés, vérifie si un terme constant manque avant d’entraîner un modèle plus complexe.",
      ],
      landmarks: [
        "Poids 2 · erreurs de 2 et 2 min",
        "Poids 2,5 · erreurs de 1 et 0 min",
        "Perte divisée par 8 sur ces deux trajets",
      ],
      change: "Et avec deux minutes fixes ?",
      outcome:
        "La formule 2 + 2 × distance prédit 6 puis 10 minutes. La perte est nulle sur ces deux exemples. Deux observations ne suffisent pas à confirmer la relation pour un nouveau trajet.",
    },
    {
      opening:
        "You allow 2 minutes per kilometre for a 4 km trip. It takes 10 minutes instead of 8. How would you improve the estimate?",
      reason: [
        "Write the assumed relationship before choosing a weight. With time = weight × distance each kilometre adds the same time and zero distance takes zero minutes. This rules out a fixed wait.",
        "Squaring residuals prevents positive and negative errors from cancelling. An error twice as large contributes four times as much. Averaging leaves the result in minutes squared.",
        "Training looks for a weight that reduces loss on the available data. If short trips are consistently underestimated, check for a missing constant before training a more complex model.",
      ],
      landmarks: [
        "Weight 2 · errors of 2 and 2 min",
        "Weight 2.5 · errors of 1 and 0 min",
        "Loss falls eightfold on these two trips",
      ],
      change: "What if every trip includes two fixed minutes?",
      outcome:
        "The formula 2 + 2 × distance predicts 6 and 10 minutes. Loss is zero on these two examples. Two observations cannot establish that the rule holds on a new trip.",
    },
  ),
  "module/4": tr(
    {
      opening:
        "Un robinet remplit trop peu un verre. Tu peux l’ouvrir davantage, mais de combien ? Une correction trop forte fait déborder le verre.",
      reason: [
        "Le réglage du robinet représente un poids. Dans un réseau, on peut régler de nombreux poids à la fois. Un neurone multiplie chaque entrée par son poids, additionne les produits et peut ajouter un biais. La fonction d’activation transforme ensuite cette somme. Avec une activation identité, la somme passe telle quelle.",
        "Chaque couche utilise les sorties de la précédente. Sans activation non linéaire entre deux transformations affines, on pourrait les remplacer par une seule. La profondeur seule n’apporterait alors aucune forme nouvelle.",
        "La règle de la chaîne multiplie les sensibilités successives. La rétropropagation calcule comment chaque poids influence la perte. L’optimiseur décide ensuite de la taille et du sens de la mise à jour.",
      ],
      landmarks: [
        "Sortie 2 · écart −4 · perte 16",
        "Pente = 2 × (−4) × 2 = −16",
        "w = 2,6 · perte 0,64",
      ],
      change: "Et avec un pas de 0,5 ?",
      outcome:
        "w devient 9. La sortie atteint 18 pour une cible de 6, soit une perte de 144. La direction initiale était bonne, mais le pas a dépassé le minimum situé en w = 3.",
    },
    {
      opening:
        "A tap barely fills a glass. You could open it further, but how far? Too large an adjustment makes the glass overflow.",
      reason: [
        "Think of the tap setting as one weight. A network can adjust many weights at once. A neuron multiplies inputs by weights, sums the products and may add a bias. The activation function transforms this sum. An identity activation passes it through unchanged.",
        "Each layer consumes the preceding outputs. Two affine transformations without a nonlinear activation between them can collapse into one. Depth alone would add no new shape.",
        "The chain rule multiplies local sensitivities. Backpropagation computes how each weight affects loss. The optimizer then chooses the direction and size of the update.",
      ],
      landmarks: [
        "Output 2 · error −4 · loss 16",
        "Slope = 2 × (−4) × 2 = −16",
        "w = 2.6 · loss 0.64",
      ],
      change: "What if the step size is 0.5?",
      outcome:
        "The weight reaches 9. The output is 18 against a target of 6, giving a loss of 144. The initial direction was right, but the step overshot the minimum at w = 3.",
    },
  ),
  "module/5": tr(
    {
      opening:
        "Un rédacteur sait déjà résumer un texte. Tu veux lui apprendre le format des comptes rendus de ton équipe. Qu’a-t-il besoin de changer ?",
      reason: [
        "Mesure le comportement du modèle de base avec les mêmes consignes et le même jeu de test. Cette référence permet de distinguer le gain apporté par les exemples de celui obtenu en reformulant le prompt.",
        "Un adaptateur ajoute une correction apprise aux transformations ciblées. Pour le partager ou le recharger, conserve l’identifiant exact du modèle de base et des couches modifiées.",
        "LoRA factorise la correction en deux matrices. Passer par un espace de rang réduit limite les directions que la correction peut prendre. Augmenter le rang élargit cette capacité et augmente le nombre de poids à ajuster.",
      ],
      landmarks: [
        "Séparer les dossiers avant ajustement",
        "8 × 2 + 2 × 8 = 32 paramètres",
        "64 poids de base + 32 ajustables",
      ],
      change: "Et si le rang passe à 4 ?",
      outcome:
        "8 × 4 + 4 × 8 = 64 paramètres entraînables. Sur cette petite matrice, l’économie en nombre de paramètres disparaît. Il faut encore conserver la base gelée pour appliquer la correction.",
    },
    {
      opening:
        "An editor already knows how to summarize text. You want reports in your team’s format. What does the editor need to change?",
      reason: [
        "Measure the base model with the same instructions and evaluation set. This baseline helps distinguish gains from training examples from those due to rewording the prompt.",
        "An adapter adds a learned correction to selected transformations. Save the exact base model identifier and target layers so you can share or reload it.",
        "LoRA factorizes the update into two matrices. A low-rank bottleneck limits the directions available to the correction. Raising the rank expands capacity and increases the trainable weight count.",
      ],
      landmarks: [
        "Split records before training",
        "8 × 2 + 2 × 8 = 32 parameters",
        "64 base weights + 32 trainable",
      ],
      change: "What if rank increases to 4?",
      outcome:
        "8 × 4 + 4 × 8 = 64 trainable parameters. For this small matrix the parameter saving disappears. The frozen base is still needed to apply the update.",
    },
  ),
  "module/6": tr(
    {
      opening:
        "Au téléphone, tu attends qu’on décroche, puis que la personne finisse sa phrase. Réduire la première attente ne la fait pas parler plus vite.",
      reason: [
        "Définis le point de mesure. Le TTFT est le délai avant le premier token observé. Mesuré chez le client, il peut inclure le réseau et la file. Un événement de connexion seul ne compte pas comme un token.",
        "Le prefill traite le prompt et prépare les données d’attention réutilisables. Pour séparer son coût de celui de la file, relève aussi le début réel du calcul côté serveur.",
        "Chaque nouveau token dépend de la suite déjà produite. Entre N tokens livrés, on observe N − 1 intervalles. Avec un seul token, la moyenne de ces intervalles est indéfinie.",
      ],
      landmarks: [
        "TTFT = 120 + 180 = 300 ms",
        "10 intervalles en 500 ms",
        "File raccourcie · fin à 700 ms",
      ],
      change: "Et si le décodage passe à 30 ms ?",
      outcome:
        "Avec la file initiale, le premier token arrive encore à 300 ms. Dix intervalles de 30 ms ajoutent 300 ms. Le dernier token arrive à 600 ms.",
    },
    {
      opening:
        "On a call you wait for someone to pick up and then for them to finish speaking. A shorter wait for pickup does not make them speak faster.",
      reason: [
        "Define the measurement point. TTFT is the wait until the first observed token. At the client it may include network and queue time. A connection event alone is not a token.",
        "Prefill processes the prompt and prepares reusable attention data. Record when computation actually begins on the server to separate its cost from queueing.",
        "Each next token depends on the sequence so far. N delivered tokens have N − 1 gaps. With just one token there is no mean gap to report.",
      ],
      landmarks: [
        "TTFT = 120 + 180 = 300 ms",
        "10 gaps in 500 ms",
        "Shorter queue · finish at 700 ms",
      ],
      change: "What if decoding takes 30 ms per gap?",
      outcome:
        "With the original queue, the first token still arrives at 300 ms. Ten gaps of 30 ms add 300 ms. The final token arrives at 600 ms.",
    },
  ),
  "module/7": tr(
    {
      opening:
        "Un badge ouvre les archives de ton service. Est-ce qu’il t’autorise aussi à envoyer un dossier à une autre entreprise ?",
      reason: [
        "Distingue la personne qui formule la demande et le service qui l’exécute. Le service peut avoir accès à plusieurs équipes. Il doit conserver l’identité du demandeur pour appliquer les bonnes restrictions.",
        "Une autorisation relie un sujet, une action et une ressource. Passer de lire à exporter change l’action. Changer de destinataire peut changer la décision même si le document reste le même.",
        "Place la vérification dans le programme qui lit les données ou déclenche l’action. Si la politique est indisponible, suspends l’action sensible. Garde assez de contexte pour expliquer le refus sans enregistrer le contenu.",
      ],
      landmarks: [
        "Personne + dossier 42",
        "Lecture permise dans son périmètre",
        "Export sans accord · arrêt",
      ],
      change: "Et si la permission vient d’être retirée ?",
      outcome:
        "Réévalue les droits avant le nouvel accès. Une décision ou une réponse en cache peut être périmée. Vérifie aussi le chemin qui sert les résultats mémorisés.",
    },
    {
      opening:
        "A badge opens your department’s archive. Does it also give you permission to send a file to another company?",
      reason: [
        "Distinguish the requester from the service that acts on their behalf. A service may have access to several teams. It must retain the requester’s identity to enforce the right restrictions.",
        "Authorization ties a subject to an action and a resource. Switching from read to export changes the action. Changing recipients can change the decision even for the same document.",
        "Enforce policy in the code that reads data or acts. If policy is unavailable, suspend sensitive actions. Keep enough context to explain a denial without recording the content.",
      ],
      landmarks: [
        "Requester + file 42",
        "Read allowed within scope",
        "No export grant · stop",
      ],
      change: "What if permission was just revoked?",
      outcome:
        "Recheck access before using the resource again. A cached decision or answer may be stale. Test the path serving cached results as well.",
    },
  ),
  "module/8": tr(
    {
      opening:
        "Cent clients écrivent. Quatre-vingt-dix-neuf reçoivent une réponse, mais seulement quatre-vingts obtiennent une solution. Où les autres se sont-ils perdus ?",
      reason: [
        "Définis l’événement compté et la population de référence. Un taux calculé sur les seules réponses reçues exclut les timeouts. En partant des demandes initiales, tu gardes visibles les échecs de transport.",
        "Une trace rattache les opérations à une demande. Conserve les identifiants de versions et les durées des étapes. En comparant succès et échecs semblables, tu peux choisir une hypothèse à tester.",
        "Fige une grille d’évaluation et rejoue les mêmes entrées. Change une seule version à la fois. Si la qualité revient en restaurant l’index précédent, l’index devient un suspect à examiner.",
      ],
      landmarks: [
        "99 réponses HTTP · 80 utiles",
        "19 réponses à examiner + 1 échec HTTP",
        "12 € ÷ 80 = 0,15 € par succès",
      ],
      change: "Et si le coût tombe à 10 € pour 50 succès ?",
      outcome:
        "Chaque succès coûte alors 0,20 €. Le lot est moins cher, mais servir correctement une demande coûte davantage. Compare aussi la qualité sur le même lot.",
    },
    {
      opening:
        "A hundred customers write in. Ninety-nine receive a reply, but only eighty get a solution. Where did the others fall through?",
      reason: [
        "Define the counted event and reference population. A rate calculated only on received responses excludes timeouts. Starting from submitted requests keeps transport failures visible.",
        "A trace ties operations to one request. Record version identifiers and stage durations. Comparing similar successes and failures helps you choose a hypothesis to test.",
        "Freeze an evaluation rubric and replay identical inputs. Change one version at a time. If restoring the previous index restores quality, investigate the index.",
      ],
      landmarks: [
        "99 HTTP successes · 80 useful",
        "19 answers to inspect + 1 HTTP failure",
        "€12 ÷ 80 = €0.15 per success",
      ],
      change: "What if cost drops to €10 for 50 successes?",
      outcome:
        "Each success now costs €0.20. The batch is cheaper but each useful result costs more. Compare quality on the same input set.",
    },
  ),
  "expert/0": tr(
    {
      opening:
        "Une boulangerie sert cinq personnes par minute. Si six arrivent chaque minute, une personne supplémentaire attend à chaque tour.",
      reason: [
        "La file grandit ainsi tant que tout le monde entre et que personne ne renonce. Compte les demandes réellement admises sur la durée étudiée. Si le service refuse une partie des arrivées, mesure séparément les refus. Sinon une file stable peut masquer des clients qui ne sont jamais entrés.",
        "Le débit de sortie mesure des fins de traitement par unité de temps. Pour estimer une capacité soutenable, maintiens la charge assez longtemps et observe aussi la latence. Un pic bref peut simplement vider une réserve.",
        "Le travail restant suit un bilan. Ajoute les admissions au stock initial, retire les fins et les abandons. Pour obtenir la file seule, retranche aussi les requêtes en cours d’exécution.",
      ],
      landmarks: [
        "120 × 60 = 7 200 entrées",
        "7 200 − 6 000 = 1 200 restantes",
        "1 200 ÷ 100 = 12 s sans arrivée",
      ],
      change: "Et si 80 demandes par seconde continuent d’arriver ?",
      outcome:
        "Il ne reste que 20 traitements par seconde pour résorber le retard. À capacité constante et sans abandon, les 1 200 demandes excédentaires disparaissent en 60 secondes.",
    },
    {
      opening:
        "A bakery serves five people per minute. If six arrive each minute, one more person is waiting after each round.",
      reason: [
        "The queue grows at this rate only if everyone joins and nobody gives up. Count requests admitted during the time window. Measure rejections separately. Otherwise a stable queue can conceal users who never entered the system.",
        "Throughput counts completions per unit of time. To estimate sustainable capacity, hold the load and observe latency too. A short spike may simply drain a backlog.",
        "Work in the system follows a balance. Add admissions to the initial stock, subtract completions and abandonments. Subtract requests still in service to isolate the waiting queue.",
      ],
      landmarks: [
        "120 × 60 = 7,200 arrivals",
        "7,200 − 6,000 = 1,200 outstanding",
        "1,200 ÷ 100 = 12 s with no arrivals",
      ],
      change: "What if 80 requests per second keep arriving?",
      outcome:
        "Only 20 completions per second reduce the backlog. At constant capacity with no abandonments the 1,200 excess requests clear in 60 seconds.",
    },
  ),
  "expert/1": tr(
    {
      opening:
        "Sur une étagère de 24 places, 18 sont déjà prises. Il reste six places. Le nombre de dossiers qu’on peut encore ranger dépend de leur épaisseur.",
      reason: [
        "La mémoire du GPU joue le rôle de l’étagère. Chaque séquence est un dossier dont l’épaisseur augmente au fil des tokens, du prompt à la réponse. Pour estimer le cache de plusieurs utilisateurs, additionne les longueurs réellement conservées de leurs séquences.",
        "À chaque couche, la requête du token courant est comparée aux clés pour pondérer les valeurs. Des têtes de requête peuvent partager les mêmes clés et valeurs. Compte donc les têtes KV réellement stockées.",
        "Le calcul brut multiplie deux tenseurs par le nombre de couches, de têtes KV, de composantes, de tokens et d’octets par composante. Une allocation par blocs peut réserver plus. Un préfixe partagé peut diminuer le total.",
      ],
      landmarks: [
        "128 Kio par token",
        "4 096 tokens → 0,5 Gio par séquence",
        "24,40 Gio > 24 Gio",
      ],
      change: "Et si la treizième séquence contient seulement 512 tokens ?",
      outcome:
        "Elle ajoute 64 Mio, soit 0,0625 Gio. Le total théorique approche 23,96 Gio. Cette faible marge peut disparaître avec les blocs, les buffers temporaires et la fragmentation.",
    },
    {
      opening:
        "A shelf has 24 slots and 18 are taken. Six remain. How many more folders fit depends on how thick they are.",
      reason: [
        "GPU memory is the shelf. Each sequence is a folder that grows thicker as tokens accumulate, from prompt to response. For multiple users, sum the retained sequence lengths to estimate cache usage.",
        "At each layer, the current query is compared with keys to weight the values. Several query heads may share keys and values. Count the KV heads actually stored.",
        "Raw storage multiplies two tensors by the number of layers, KV heads, components, tokens and bytes per component. Block allocation can reserve extra space. A shared prefix can reduce the total.",
      ],
      landmarks: [
        "128 KiB per token",
        "4,096 tokens → 0.5 GiB per sequence",
        "24.40 GiB > 24 GiB",
      ],
      change: "What if sequence thirteen has only 512 tokens?",
      outcome:
        "It adds 64 MiB or 0.0625 GiB. The theoretical total is about 23.96 GiB. Blocks, temporary buffers and fragmentation may consume the remaining space.",
    },
  ),
  "expert/2": tr(
    {
      opening:
        "Une cuisine prépare 12 plats par minute, mais le monte-charge n’en apporte que 6. Ajouter un cuisinier changera-t-il le débit du service ?",
      reason: [
        "La cuisine représente le calcul et le monte-charge, le transfert des données. Même si les deux se chevauchent, le débit reste limité par le plus lent. Choisis une précision pour lire le plafond de calcul du GPU. Un nombre d’opérations divisé par ce plafond donne un temps minimal théorique de calcul. Compare des unités cohérentes.",
        "Compte les octets lus et écrits au niveau mémoire étudié. Une même donnée peut être relue plusieurs fois. Diviser le trafic par la bande passante donne un temps minimal de transfert.",
        "Le modèle Roofline borne le débit par le minimum entre capacité de calcul et intensité × bande passante. Le coude marque le passage d’une limite à l’autre. Des dépendances peuvent encore réduire le débit réel.",
      ],
      landmarks: [
        "300 GFLOP ÷ 10 Go = 30 FLOP/o",
        "min(120, 60) = 60 TFLOP/s",
        "Coude à 60 FLOP par octet",
      ],
      change: "Et si le pic de calcul double seul ?",
      outcome:
        "Avec 240 TFLOP/s et le même trafic, le plafond mémoire reste à 60 TFLOP/s. Les transferts imposent toujours au moins 10 Go ÷ 2 To/s = 5 ms, en unités décimales.",
    },
    {
      opening:
        "A kitchen can prepare 12 dishes a minute, but the lift delivers only six. Will another cook help the service run faster?",
      reason: [
        "The kitchen represents computation and the lift represents data transfer. Even if both overlap, the slower stage limits throughput. Choose a precision before reading the GPU peak. Dividing the operation count by that peak gives a theoretical lower bound on compute time. Keep units consistent.",
        "Count bytes read and written at the memory level under study. The same value may be read repeatedly. Divide total traffic by bandwidth to bound transfer time.",
        "The Roofline model caps throughput at the smaller of peak compute and intensity × bandwidth. The ridge marks the crossover. Dependencies can still limit achieved throughput.",
      ],
      landmarks: [
        "300 GFLOP ÷ 10 GB = 30 FLOP/B",
        "min(120, 60) = 60 TFLOP/s",
        "Ridge at 60 FLOP per byte",
      ],
      change: "What if only peak compute doubles?",
      outcome:
        "At 240 TFLOP/s with unchanged traffic, the memory ceiling stays at 60 TFLOP/s. Transfers still require at least 10 GB ÷ 2 TB/s = 5 ms in decimal units.",
    },
  ),
  "expert/3": tr(
    {
      opening:
        "Un ascenseur part à 10 h. La personne arrivée à 9 h 55 a attendu cinq minutes, celle arrivée à 9 h 59 une seule. Elles font pourtant le même trajet.",
      reason: [
        "Le départ commun illustre un batch fixe. En continuous batching, des requêtes peuvent aussi rejoindre le groupe entre deux étapes de génération. Mesure chaque délai séparément. Le client commence à attendre dès son arrivée. Le temps de calcul annoncé pour le groupe ignore tout ce qui s’est passé avant son lancement.",
        "Dans cet ordonnanceur, la première demande ouvre une fenêtre. On la ferme dès que le lot est plein ou que le délai expire. Une arrivée après la fermeture attend le prochain départ.",
        "Sépare le coût fixe du lancement et le coût par demande. Le lot partage le premier, mais tous les clients attendent sa fin. Mesure simultanément le débit et les délais individuels.",
      ],
      landmarks: [
        "Départ à 10 ms · 3 demandes",
        "Fin à 17 ms · attentes de 17, 13 et 9 ms",
        "Seul, le premier aurait attendu 5 ms",
      ],
      change: "Et avec une limite de deux demandes ?",
      outcome:
        "Le premier lot se remplit à 4 ms. Il prend 4 + 2 = 6 ms et finit à 10 ms. Les deux clients attendent 10 et 6 ms. Les arrivées suivantes forment un autre lot.",
    },
    {
      opening:
        "A lift leaves at 10 am. One person arrived at 9:55 and waited five minutes. Another arrived at 9:59 and waited one. They share the same ride.",
      reason: [
        "A shared departure illustrates a fixed batch. With continuous batching, requests can also join between generation steps. Time each request separately. Waiting starts on arrival. The compute time reported for the batch ignores everything that happened before launch.",
        "In this scheduler, the first request opens a window. It closes when the batch fills or its timer expires. Later arrivals wait for another batch.",
        "Separate fixed launch cost from work per request. A batch shares the former, yet all clients wait for completion. Track throughput and individual delays together.",
      ],
      landmarks: [
        "Launch at 10 ms · 3 requests",
        "Finish at 17 ms · waits of 17, 13 and 9 ms",
        "Alone the first would wait 5 ms",
      ],
      change: "What if the batch limit is two?",
      outcome:
        "The first batch fills at 4 ms. It runs for 4 + 2 = 6 ms and finishes at 10 ms. The two clients wait 10 and 6 ms. Later arrivals form a separate batch.",
    },
  ),
  "expert/4": tr(
    {
      opening:
        "Le café prend deux minutes et les tartines trois. Si tu lances les deux en même temps, le plateau est prêt en trois minutes. Que faut-il accélérer ?",
      reason: [
        "Une trace suit une demande à travers plusieurs services. Pour lire la chronologie, vérifie que le même contexte a été transmis et que les horloges sont suffisamment alignées pour comparer les bornes.",
        "Un span couvre un intervalle. Si une opération en appelle une autre, le temps du parent peut déjà inclure l’enfant. Compare les heures de début et de fin avant d’additionner les durées.",
        "Pour une jonction qui attend deux branches, retiens la dernière heure de fin. Recalcule ce maximum après chaque amélioration. La branche qui impose le délai peut changer.",
      ],
      landmarks: [
        "max(200, 300) = 300 ms",
        "300 + 400 = 700 ms",
        "max(200, 150) + 400 = 600 ms",
      ],
      change: "Et si la recherche initiale passe à 50 ms ?",
      outcome:
        "Le catalogue finit toujours à 300 ms. La génération attend donc encore 300 ms et la réponse arrive à 700 ms. Le gain perçu est nul si le reste ne change pas.",
    },
    {
      opening:
        "Coffee takes two minutes and toast takes three. Started together, the tray is ready in three minutes. Which one should you speed up?",
      reason: [
        "A trace follows a request across services. Before reading the timeline, check context propagation and whether clocks are aligned enough to compare timestamps.",
        "A span covers an interval. A parent operation may already include its child’s duration. Compare start and end times before adding durations.",
        "For a join waiting on two branches, take the later finish time. Recompute that maximum after each change. A different branch may now determine the delay.",
      ],
      landmarks: [
        "max(200, 300) = 300 ms",
        "300 + 400 = 700 ms",
        "max(200, 150) + 400 = 600 ms",
      ],
      change: "What if the original search falls to 50 ms?",
      outcome:
        "The catalogue still finishes at 300 ms. Generation has to wait for it, so the response still arrives at 700 ms. The user sees no improvement if everything else stays fixed.",
    },
  ),
  "expert/5": tr(
    {
      opening:
        "Un message vocal annonce « huit heures ». Le texte affiche « dix heures ». Un seul mot changé suffit pour manquer un train.",
      reason: [
        "Fige une transcription de référence et les règles qui transforment le texte avant comparaison. Si « huit » et « 8 » sont équivalents, applique la même convention aux deux transcriptions.",
        "On cherche le chemin le moins coûteux entre les deux suites de mots. Une insertion décale la suite. Comparer les positions une à une transformerait ce décalage en une série de fausses substitutions.",
        "Le numérateur additionne substitutions, suppressions et insertions. Pour un corpus, divise la somme des erreurs par la somme des mots de référence. Une référence vide demande une convention séparée.",
      ],
      landmarks: [
        "6 mots de référence",
        "1 substitution + 1 insertion",
        "WER = 2 ÷ 6 ≈ 33,3 %",
      ],
      change: "Et si les six mots sont corrects mais sept mots sont ajoutés ?",
      outcome:
        "Les sept insertions donnent 7 ÷ 6 ≈ 116,7 %. Le WER peut dépasser 100 % car les ajouts ne sont pas bornés par la longueur de référence.",
    },
    {
      opening:
        "A voice message says “eight o’clock”. The transcript says “ten o’clock”. One changed word is enough to miss a train.",
      reason: [
        "Freeze a reference transcript and normalization rules. If “eight” and “8” count as equivalent, apply that convention to both transcripts.",
        "Find a minimum-cost path between the word sequences. An insertion shifts later words. Comparing positions independently would turn that shift into several false substitutions.",
        "Add substitutions, deletions and insertions. For a corpus divide total errors by total reference words. An empty reference needs a separate convention.",
      ],
      landmarks: [
        "6 reference words",
        "1 substitution + 1 insertion",
        "WER = 2 ÷ 6 ≈ 33.3%",
      ],
      change: "What if all six words are right but seven more are added?",
      outcome:
        "Seven insertions give 7 ÷ 6 ≈ 116.7%. WER can exceed 100% because the reference length does not limit the number of insertions.",
    },
  ),
  "expert/6": tr(
    {
      opening:
        "Sur vingt caisses, une seule teste le nouveau logiciel. Si elle tombe souvent en panne, le bilan du magasin peut quand même paraître bon.",
      reason: [
        "Mesure la version stable sur la même période que le canary. Comparer le matin d’une version à la nuit de l’autre peut confondre un changement de trafic avec un changement de code.",
        "Le dénominateur est le nombre de requêtes réellement reçues par chaque version. Compare aussi la longueur des prompts, les régions et les types de clients avant d’interpréter l’écart.",
        "Distingue la protection immédiate des utilisateurs et l’analyse causale. On peut suspendre le déploiement sur un signal dangereux puis examiner l’incertitude et les différences de trafic.",
      ],
      landmarks: [
        "40 ÷ 500 = 8 % contre 1 %",
        "135 ÷ 10 000 = 1,35 %",
        "Canary à 8 % au-dessus du seuil de 3 %",
      ],
      change: "Et si on passe à 50 % du trafic ?",
      outcome:
        "À taux constants et sur 10 000 requêtes, on attend 400 échecs côté canary et 50 côté stable, soit 4,5 % au total. C’est une projection, pas une raison de poursuivre.",
    },
    {
      opening:
        "Only one of twenty checkouts runs new software. Even if it fails often, the shop’s overall numbers may still look good.",
      reason: [
        "Measure the stable version during the canary window. Comparing one version in the morning with another at night may confuse a traffic shift with a code change.",
        "Use the requests actually served by each version as its denominator. Compare prompt lengths, regions and customer mix before interpreting the gap.",
        "Separate immediate user protection from causal analysis. You can pause a rollout on a dangerous signal and then examine uncertainty and traffic differences.",
      ],
      landmarks: [
        "40 ÷ 500 = 8% versus 1%",
        "135 ÷ 10,000 = 1.35%",
        "8% exceeds the 3% canary threshold",
      ],
      change: "What if traffic reaches 50%?",
      outcome:
        "With unchanged rates over 10,000 requests, expect 400 canary failures and 50 stable failures, or 4.5% overall. This is a projection. The stop rule still applies.",
    },
  ),
  "expert/7": tr(
    {
      opening:
        "On promet 99 livraisons réussies à temps sur 100. Si un colis est à la fois tardif et endommagé, combien de livraisons ont manqué la promesse ?",
      reason: [
        "Définis le succès avant le calcul. Ici une demande doit réussir et respecter un délai. Classe chaque demande éligible une seule fois, même si plusieurs critères échouent.",
        "Fixe la fenêtre et le périmètre de l’objectif. Sur une fenêtre glissante, des événements anciens sortent du calcul. Sur un mois civil, le compteur recommence au début du mois suivant.",
        "Multiplie le volume éligible par la fraction de défauts autorisée. La consommation est le nombre de demandes non conformes divisé par ce budget. Une valeur supérieure à 100 % indique un dépassement.",
      ],
      landmarks: [
        "100 000 × 0,001 = 100",
        "60 échecs + 45 succès lents",
        "105 ÷ 100 = 105 % consommés",
      ],
      change: "Et si 45 désignait toutes les demandes lentes ?",
      outcome:
        "Il faudrait retirer les 10 échecs déjà présents dans les deux groupes. On compterait 60 + 45 − 10 = 95 défauts. Il resterait cinq demandes de marge.",
    },
    {
      opening:
        "You promise 99 successful, timely deliveries out of 100. If a parcel is both late and damaged, how many deliveries missed the promise?",
      reason: [
        "Define success before measuring. Here a request must succeed and meet its deadline. Classify each eligible request once even if several criteria fail.",
        "Set the scope and window. With a rolling window, old events age out. With a calendar month, counting starts again when the next month begins.",
        "Multiply eligible volume by the allowed failure fraction. Divide bad requests by this budget to measure consumption. A value above 100% means the allowance was exceeded.",
      ],
      landmarks: [
        "100,000 × 0.001 = 100",
        "60 failures + 45 slow successes",
        "105 ÷ 100 = 105% used",
      ],
      change: "What if 45 meant all slow requests?",
      outcome:
        "Subtract the 10 failures already in both groups. That gives 60 + 45 − 10 = 95 bad requests. Five would remain in the budget.",
    },
  ),
  "cloud/aws": tr(
    {
      opening:
        "Deux entreprises utilisent le même centre d’archives. L’employé a les clés du bâtiment. Quel dossier peut-il remettre à la personne au guichet ?",
      reason: [
        "Le client actif vient de la session vérifiée. Si la même personne appartient à deux organisations, valide son appartenance à celle choisie pour cet appel et conserve ce contexte jusqu’à la réponse.",
        "La propriété est établie dès l’import. Une erreur de classement se propage à tous les passages issus du fichier. Teste le résultat après indexation avec des documents témoins de chaque organisation.",
        "Réduis les candidats avant de les transmettre au modèle, puis revérifie les résultats côté application. Le droit d’appeler le service et le droit de lire une pièce précise sont deux décisions distinctes.",
      ],
      landmarks: [
        "Import · propriétaire obligatoire",
        "Demande de A → tenant_id = A",
        "Passage B ou sans origine → arrêt",
      ],
      change: "Et si le premier résultat vient d’un cache ?",
      outcome:
        "Un cache partagé peut court-circuiter la recherche filtrée. Sépare les entrées par périmètre d’accès et vérifie que les droits sur les sources sont encore valides avant toute restitution.",
    },
    {
      opening:
        "Two companies share an archive. The clerk has the keys to the building. Which file may they hand to the visitor at the desk?",
      reason: [
        "Derive the active tenant from the verified session. If a user belongs to two organizations, validate their membership in the one selected for this call and carry that context through the response.",
        "Establish ownership at ingestion. A wrong label can propagate to every chunk of a file. Test the indexed results with known documents from each organization.",
        "Constrain candidates before passing them to the model and check the returned documents in the application. Permission to call the service and permission to read a specific file are separate decisions.",
      ],
      landmarks: [
        "Ingest · owner required",
        "Request from A → tenant_id = A",
        "B or unknown owner → stop",
      ],
      change: "What if the first result comes from a cache?",
      outcome:
        "A shared cache can bypass the filtered lookup. Partition entries by access scope and confirm current permissions on the sources before returning an answer.",
    },
  ),
  "cloud/azure": tr(
    {
      opening:
        "Deux collègues classent des dossiers. L’un repère le numéro exact, l’autre reconnaît le sujet. Comment combiner leurs listes sans comparer leurs notes ?",
      reason: [
        "La recherche textuelle compare des termes après analyse. Pour une référence contenant un tiret, vérifie les termes réellement indexés. Un champ dédié permet de contrôler l’identifiant exact indépendamment du texte libre.",
        "La recherche vectorielle peut rapprocher une question et une reformulation même si les mots diffèrent. Elle peut aussi rapprocher deux contrats presque identiques. Une proximité sémantique ne distingue pas toujours leurs numéros.",
        "Dans cet exemple de Reciprocal Rank Fusion, chaque présence au rang r apporte 1 ÷ (60 + r), à partir de 1. Une absence apporte zéro. La constante amortit les écarts entre les premières positions.",
      ],
      landmarks: ["A · 1/61 + 0", "B · 1/62 + 1/62", "B arrive devant A"],
      change: "Et si A arrive aussi première dans la seconde liste ?",
      outcome:
        "Avec B toujours deuxième dans les deux, A obtient 2/61, soit environ 0,0328. A dépasse alors les 0,0323 de B. Le rang seul ne valide toujours pas la clause.",
    },
    {
      opening:
        "Two colleagues rank files. One spots the exact reference, the other recognizes the subject. How can you combine their lists without comparing their scores?",
      reason: [
        "Lexical search compares analyzed terms. For a hyphenated reference, inspect what was actually indexed. A dedicated field lets you check the precise identifier independently of free text.",
        "Vector search can match a paraphrase even when the words differ. It can also bring nearly identical contracts together. Semantic similarity may overlook a difference in their numbers.",
        "In this Reciprocal Rank Fusion example each appearance at rank r adds 1 ÷ (60 + r), starting at 1. An absent item adds zero. The constant softens differences between top positions.",
      ],
      landmarks: ["A · 1/61 + 0", "B · 1/62 + 1/62", "B outranks A"],
      change: "What if A also ranks first in the second list?",
      outcome:
        "With B still second in both, A scores 2/61 or about 0.0328. It now beats B at 0.0323. The rank alone still cannot validate the clause.",
    },
  ),
  "cloud/gcp": tr(
    {
      opening:
        "Un standard est occupé. Si trente personnes rappellent toutes à la même seconde, la ligne risque de rester saturée. Comment répartir les rappels ?",
      reason: [
        "Un 429 signale que cette tentative n’a pas obtenu le service demandé. Lis le détail de la réponse et regarde le trafic en cours pour distinguer un quota atteint d’une pression temporaire sur la capacité.",
        "Un retry consomme du temps et ajoute une requête. Compte l’appel initial dans le budget total et recense les couches qui réessaient déjà. Réserve les reprises aux opérations dont la répétition est sûre.",
        "Avec un backoff exponentiel, la borne d’attente augmente après un échec. Un tirage dans cette fenêtre disperse les clients. Plafonne cette attente et vérifie que l’essai suivant peut encore finir avant l’échéance.",
      ],
      landmarks: [
        "100 tâches · 30 premières tentatives refusées",
        "100 + 30 × 2 = 160 appels au maximum",
        "Décaler et limiter les appels",
      ],
      change: "Et si deux couches font chacune deux retries ?",
      outcome:
        "Pour une tâche qui échoue à chaque fois, l’application peut appeler le SDK trois fois. À trois tentatives par appel SDK, cela fait jusqu’à neuf appels réseau pour la même tâche.",
    },
    {
      opening:
        "A switchboard is busy. If thirty people call back at the same second, it may stay overloaded. How could they spread the calls out?",
      reason: [
        "A 429 means this attempt did not get the requested service. Inspect the error details and current traffic to distinguish an exhausted quota from temporary capacity pressure.",
        "A retry costs time and generates another request. Include the first call in the total budget and check which layers already retry. Retry only operations that are safe to repeat.",
        "With exponential backoff the wait bound grows after failure. Drawing a delay within that window spreads callers out. Cap the delay and check that another attempt can finish before the deadline.",
      ],
      landmarks: [
        "100 tasks · 30 initial rejections",
        "100 + 30 × 2 = 160 calls at most",
        "Spread and limit calls",
      ],
      change: "What if two layers each retry twice?",
      outcome:
        "For a task that fails every time, the application may call the SDK three times. With three attempts per SDK call, one task can generate up to nine network calls.",
    },
  ),
  "project/0": tr(
    {
      opening:
        "Tu connais les horaires de deux magasins par cœur. Peux-tu prévoir les retards d’un troisième où tu n’es jamais allé ?",
      reason: [
        "Décris la prédiction avec une date et un sujet. « Combien de retard pour un magasin jamais vu à son ouverture ? » demande une évaluation différente de celle des livraisons futures d’un magasin connu.",
        "Une fuite peut aussi venir du calcul d’une moyenne sur toutes les données avant le découpage. Apprends les transformations sur la partie entraînement, puis applique-les telles quelles aux autres lots.",
        "Construis les groupes avec l’identifiant de magasin. Vérifie que leur intersection est vide. Si la cible concerne aussi le futur, respecte l’ordre des dates et la disponibilité des résultats à chaque coupure.",
      ],
      landmarks: [
        "2 magasins × 10 livraisons",
        "Entraîner sur A, tester sur B, puis inverser",
        "Comparer les modèles sur les mêmes groupes",
      ],
      change: "Et si le besoin change vers les magasins existants ?",
      outcome:
        "Les magasins peuvent alors apparaître des deux côtés. Entraîne sur leurs livraisons passées, teste sur une période ultérieure et calcule les historiques à la date de chaque prévision.",
    },
    {
      opening:
        "You know the schedules of two shops by heart. Can you predict delays at a third shop you have never visited?",
      reason: [
        "Name both a time and a subject. Predicting delay for a new shop at opening requires different evidence from predicting future deliveries to an existing shop.",
        "Leakage can come from computing a mean on the entire dataset before splitting. Fit transformations on the training partition and apply them unchanged to the other sets.",
        "Group by shop ID. Verify that group membership does not overlap. If predicting the future, respect chronological order and check which outcomes were actually known at each cutoff.",
      ],
      landmarks: [
        "2 stores × 10 deliveries",
        "Train on A, test on B, then swap",
        "Compare models on identical groups",
      ],
      change: "What if the goal changes to existing stores?",
      outcome:
        "A store can now appear on both sides. Train on past deliveries, test on a later period and compute historical features as of each prediction date.",
    },
  ),
  "project/1": tr(
    {
      opening:
        "Un collègue trouve une facture, mais la page du total manque dans sa photocopie. À quel moment l’information a-t-elle disparu ?",
      reason: [
        "Associe à chaque question une preuve attendue et un identifiant de passage. Vérifie d’abord sa présence dans les premiers résultats. Un simple score élevé ne révèle pas si la preuve y figure.",
        "La sélection, le découpage et la limite de tokens peuvent faire disparaître un détail. Examine le contexte effectivement envoyé. Un identifiant conservé peut désigner un passage tronqué avant le chiffre décisif.",
        "Mesure séparément les réponses avec preuve et les résultats de bout en bout. Quand une preuve est obligatoire, la réussite globale dépend des trois passages successifs. Chaque taux conditionnel utilise son propre dénominateur.",
      ],
      landmarks: [
        "10 → 8 candidats utiles → 6 contextes complets",
        "5/6 avec preuve, 5/10 au total",
        "8/10 × 6/8 × 5/6 = 1/2",
      ],
      change: "Et si la génération devient parfaite ?",
      outcome:
        "Avec les mêmes six contextes complets et la preuve obligatoire, le plafond est 6/10. Les quatre autres questions demandent une correction en amont.",
    },
    {
      opening:
        "A colleague finds an invoice, but the page with the total is missing from the copy. Where did the information disappear?",
      reason: [
        "Give each question an expected piece of evidence and a passage ID. First check whether that passage appears in the shortlist. A high score alone does not establish this.",
        "Selection, splitting and token limits can remove a critical detail. Inspect the actual context sent to the model. A retained ID may point to a passage truncated before the decisive number.",
        "Measure answers given evidence separately from end-to-end outcomes. If evidence is mandatory, overall success depends on passing all three stages. Each conditional rate has its own denominator.",
      ],
      landmarks: [
        "10 → 8 useful shortlists → 6 complete contexts",
        "5/6 with evidence, 5/10 overall",
        "8/10 × 6/8 × 5/6 = 1/2",
      ],
      change: "What if generation becomes perfect?",
      outcome:
        "With the same six complete contexts and mandatory evidence the ceiling is 6/10. The other four questions need an upstream fix.",
    },
  ),
  "project/2": tr(
    {
      opening:
        "Sur 100 personnes, 95 attendent une seconde et cinq en attendent huit. Que se passe-t-il si les cinq utilisent toutes la nouvelle version ?",
      reason: [
        "Choisis les deux instants qui délimitent la mesure. L’attente avant le premier token et la durée jusqu’au dernier peuvent évoluer différemment. Conserve aussi les échecs et les timeouts dans le bilan.",
        "Ici on prend le rang supérieur, soit le plafond de 0,95 × N, en comptant à partir de 1. D’autres conventions interpolent entre deux valeurs. Garde la même méthode pour comparer les versions.",
        "Définis le seuil, la population et la fenêtre avant le lancement. Prévois qui interrompt le déploiement, comment revenir à la version stable et quelles preuves conserver pour vérifier le rétablissement.",
      ],
      landmarks: [
        "Rang 95 sur 100 → 1 s",
        "Rang 5 sur 5 → 8 s",
        "Décisions séparées pour délai et confidentialité",
      ],
      change: "Et si une sixième requête dure 8 secondes ?",
      outcome:
        "Sur les mêmes 100 demandes, il ne reste que 94 durées de 1 seconde. La 95e dure donc 8 secondes. Un seul changement fait basculer le p95, d’où l’intérêt de regarder aussi la distribution.",
    },
    {
      opening:
        "Out of 100 people, 95 wait one second and five wait eight. What if all five are using the new version?",
      reason: [
        "Choose the two timestamps defining latency. The wait for the first token and the time to the last can move differently. Keep failures and timeouts in the report too.",
        "Here we use nearest rank, the ceiling of 0.95 × N with ranks starting at 1. Other conventions interpolate. Use the same method to compare releases.",
        "Set the threshold, population and window before launch. Specify who pauses the rollout, how to return to the stable version and what evidence will demonstrate recovery.",
      ],
      landmarks: [
        "Rank 95 of 100 → 1 s",
        "Rank 5 of 5 → 8 s",
        "Separate latency and privacy decisions",
      ],
      change: "What if a sixth request takes 8 seconds?",
      outcome:
        "Among the same 100 requests, only 94 now take one second. The 95th takes eight seconds. One change flips p95, which is why the full distribution matters too.",
    },
  ),
};
const ToolDepth = {
  pandas: tr(
    {
      opening:
        "Tu ajoutes le nom du client à chaque facture. Si son numéro apparaît deux fois dans l’annuaire, une facture de 90 € peut ressortir deux fois.",
      reason:
        "Une clé supposée unique doit avoir au plus une correspondance. Avec deux lignes de chaque côté, une jointure produit quatre paires. Contrôle aussi la somme avant et après.",
    },
    {
      opening:
        "You add a customer name to each invoice. If the ID appears twice in the directory, a single €90 invoice can appear twice.",
      reason:
        "A supposedly unique key should match at most one row. Two rows on each side yield four pairs. Reconcile totals before and after the join.",
    },
  ),
  numpy: tr(
    {
      opening:
        "Deux boutiques relèvent leurs ventes sur trois jours. Veux-tu un total par boutique ou par jour ?",
      reason:
        "Avec les magasins en lignes, additionner sur l’axe 0 laisse trois totaux journaliers. L’axe 1 donne deux totaux par magasin. Nomme les dimensions avant le calcul.",
    },
    {
      opening:
        "Two shops record sales over three days. Do you want totals by shop or by day?",
      reason:
        "With shops as rows, summing over axis 0 leaves three daily totals. Axis 1 yields a total for each of the two shops. Name the dimensions first.",
    },
  ),
  "scikit-learn": tr(
    {
      opening:
        "Avant de confier des dossiers à un nouveau système de tri, compare-le à ta règle actuelle sur les mêmes dossiers inédits.",
      reason:
        "Dans chaque découpage, apprends la transformation et le modèle sur les lignes autorisées. Si la moyenne de normalisation inclut le test, le modèle a déjà reçu un indice sur celui-ci.",
    },
    {
      opening:
        "Before handing files to a new sorting system, compare it with today’s rule on the same unseen files.",
      reason:
        "Fit both preprocessing and the model on the allowed rows in each split. A normalization mean computed using the test data leaks information about that set.",
    },
  ),
  jupyter: tr(
    {
      opening:
        "La dernière page d’un calcul utilise un nombre que tu as effacé de la première. Chez toi, le résultat apparaît encore. Un collègue peut-il le retrouver ?",
      reason:
        "Le kernel conserve des valeurs en mémoire indépendamment du texte affiché. Redémarre-le, puis exécute les cellules dans l’ordre avec les mêmes données. La première erreur révèle une dépendance cachée.",
    },
    {
      opening:
        "The last page uses a number you erased from the first. Your result still appears. Can a colleague reproduce it?",
      reason:
        "The kernel retains values independently of the visible text. Restart it and run the cells in order on the same data. The first failure exposes a hidden dependency.",
    },
  ),
  pytorch: tr(
    {
      opening:
        "Tu ajustes une seule molette pour rapprocher une prévision de la bonne valeur. De quel côté tourner et de combien ?",
      reason:
        "Calcule la perte puis ses gradients. Inspecte le gradient et le poids avant et après le pas de l’optimiseur. Le calcul du gradient, à lui seul, laisse le poids inchangé.",
    },
    {
      opening:
        "You turn one dial to bring a prediction closer to its target. Which way, and by how much?",
      reason:
        "Compute the loss and its gradients. Inspect the gradient and weight before and after the optimizer step. Computing the gradient by itself leaves the weight untouched.",
    },
  ),
  "hugging-face": tr(
    {
      opening:
        "Deux équipes suivent une recette qui porte le même nom. Une seule utilise la dernière édition. Comment reproduire le plat ?",
      reason:
        "Conserve la révision du dépôt, les fichiers de configuration et le tokenizer utilisés. À texte égal, compare les identifiants de tokens avant de chercher une différence dans le modèle.",
    },
    {
      opening:
        "Two teams follow a recipe with the same name. Only one uses the latest edition. How can they reproduce the dish?",
      reason:
        "Keep the repository revision, configuration and tokenizer together. On identical text compare token IDs before investigating the model.",
    },
  ),
  qdrant: tr(
    {
      opening:
        "Un client demande comment « rendre un achat ». La bonne page s’intitule « Politique de retour ». Comment la retrouver sans mots communs ?",
      reason:
        "Encode la question et les passages dans un espace compatible. Conserve les identifiants des voisins et applique les restrictions d’accès. Vérifie sur une question connue que la bonne page reste dans la liste.",
    },
    {
      opening:
        "A customer asks how to “send a purchase back”. The right page is called “Returns policy”. How do you find it without matching words?",
      reason:
        "Encode the query and passages in a compatible space. Retain neighbor IDs and apply access constraints. Check that the right page survives on a known query.",
    },
  ),
  neo4j: tr(
    {
      opening:
        "Une clause a été modifiée deux fois. Pour trouver le texte applicable, il faut retracer les avenants dans le bon sens.",
      reason:
        "Crée un nœud par version et donne un sens précis à la relation de remplacement. Pour une date donnée, suis le chemin et vérifie les dates d’effet. Le dernier fichier importé peut être ancien.",
    },
    {
      opening:
        "A clause has changed twice. To find the current wording, follow the amendments in the right direction.",
      reason:
        "Create a node per version and define the direction of replacement. Follow the path and check effective dates. The most recently imported file may be old.",
    },
  ),
  langchain: tr(
    {
      opening:
        "Une personne demande « Où est mon colis ? ». Avant de répondre, il faut obtenir le numéro puis consulter le suivi.",
      reason:
        "Sépare la proposition d’appel, le contrôle du service et la lecture du résultat. Si le numéro manque, demande-le. Si le suivi est indisponible, limite les reprises et signale l’incertitude.",
    },
    {
      opening:
        "Someone asks “Where is my parcel?” You need a tracking number and a lookup before answering.",
      reason:
        "Separate the proposed call, service authorization and the returned evidence. Ask for a missing ID. If tracking is unavailable, bound retries and acknowledge uncertainty.",
    },
  ),
  mcp: tr(
    {
      opening:
        "Un assistant voit dans un catalogue qu’il peut consulter un ticket. Voir cette fonction lui donne-t-il accès à tous les tickets ?",
      reason:
        "Le client découvre le nom et les arguments de l’outil puis envoie un appel structuré. Le service vérifie l’identité et les droits sur le ticket demandé. Compare deux tickets de propriétaires différents.",
    },
    {
      opening:
        "An assistant sees a ticket lookup in a catalogue. Does seeing it grant access to every ticket?",
      reason:
        "The client discovers the tool name and arguments, then sends a structured call. The service checks identity and access to that ticket. Compare two tickets with different owners.",
    },
  ),
  fastapi: tr(
    {
      opening:
        "Un formulaire attend un numéro de commande. Il peut être bien rempli et concerner la commande d’une autre personne.",
      reason:
        "Teste séparément trois cas. Champ manquant, commande interdite et commande valide doivent suivre des chemins distincts. Vérifie que le service externe est appelé seulement quand les contrôles requis ont réussi.",
    },
    {
      opening:
        "An order form can contain a valid number for someone else’s purchase.",
      reason:
        "Test missing fields, denied access and a valid order separately. Check that the downstream service is called only after the required checks pass.",
    },
  ),
  mlflow: tr(
    {
      opening:
        "Deux recettes de tri annoncent 90 % et 92 % de réussite. Ont-elles été essayées sur les mêmes dossiers ?",
      reason:
        "Rattache chaque résultat à une exécution avec sa version de données, ses paramètres et son artefact. Compare d’abord sur le même jeu figé, puis regarde les dossiers rares avant de promouvoir la version gagnante.",
    },
    {
      opening:
        "Two sorting methods report 90% and 92% success. Did they use the same test files?",
      reason:
        "Tie each result to a run with its data version, settings and artifact. Compare on a frozen set, then examine rare cases before promoting the winner.",
    },
  ),
  opentelemetry: tr(
    {
      opening:
        "Un colis traverse trois dépôts. Sans numéro de suivi commun, tu ne sais pas à quelle étape il a attendu.",
      reason:
        "Suis une requête témoin. Vérifie que chaque service transmet le contexte et que ses opérations rejoignent la même trace. Une rupture de propagation peut faire apparaître deux demandes indépendantes.",
    },
    {
      opening:
        "A parcel crosses three depots. Without a shared tracking ID you cannot tell where it waited.",
      reason:
        "Trace one known request. Check that every service forwards context and contributes operations to that trace. Broken propagation can make a single request look like two unrelated ones.",
    },
  ),
  prometheus: tr(
    {
      opening:
        "Le compteur d’un guichet indique 500 clients depuis son ouverture. Cela ne dit pas combien sont arrivés ces cinq dernières minutes.",
      reason:
        "Un compteur repart parfois de zéro après redémarrage. Calcule le taux par série avant de les additionner. Vérifie aussi si le service reçoit zéro demande ou si la mesure a disparu.",
    },
    {
      opening:
        "A counter shows 500 customers since opening. How many came in during the last five minutes?",
      reason:
        "A counter can reset after a restart. Compute the rate per series before adding rates. Distinguish zero traffic from a missing measurement.",
    },
  ),
  kubernetes: tr(
    {
      opening:
        "Une équipe a besoin de lire le planning d’une seule salle. Lui donner les clés de toutes les salles créerait un risque inutile.",
      reason:
        "Identifie le ServiceAccount du pod, la ressource et le verbe requis. Vérifie une lecture autorisée et une opération refusée. Les accès réseau et les volumes montés nécessitent des contrôles distincts.",
    },
    {
      opening:
        "A team needs to read one room’s schedule. Handing out keys to every room would create needless risk.",
      reason:
        "Identify the pod’s ServiceAccount, resource and required verb. Test an allowed read and a denied operation. Network access and mounted volumes need separate checks.",
    },
  ),
  vllm: tr(
    {
      opening:
        "Un hôtel attribue les chambres au fil des arrivées. Réserver tout un étage pour chaque client laisserait trop de places vides.",
      reason:
        "Le KV cache est géré par blocs. Plusieurs séquences de longueurs différentes peuvent ainsi progresser ensemble. À charge identique, compare occupation du cache, attente du premier token et débit.",
    },
    {
      opening:
        "A hotel allocates rooms as guests arrive. Reserving an entire floor for each guest would waste space.",
      reason:
        "KV cache is managed in blocks. Sequences of different lengths can progress together. Under equivalent load compare cache usage, time to first token and throughput.",
    },
  ),
  ollama: tr(
    {
      opening:
        "Tu veux poser deux fois la même question à un modèle installé sur ta machine. Que dois-tu garder identique pour comparer ?",
      reason:
        "Note le modèle exact, le prompt et les paramètres. Si les fragments arrivent progressivement, attends la fin annoncée avant de valider le texte. Vérifie la destination réelle des requêtes.",
    },
    {
      opening:
        "You ask a model on your machine the same question twice. What needs to stay fixed for a comparison?",
      reason:
        "Record the exact model, prompt and settings. If fragments arrive progressively, wait for the completion signal before validating the text. Verify the actual destination of requests.",
    },
  ),
  bedrock: tr(
    {
      opening:
        "Le moteur retrouve le bon titre, mais deux clients ont chacun une copie du contrat. Laquelle a-t-on le droit de lire ?",
      reason:
        "Inspecte les passages récupérés avant la génération. Pour une même question, change l’identité autorisée et contrôle les sources retournées. Une réponse anodine peut cacher un mauvais passage récupéré.",
    },
    {
      opening:
        "Search finds the right title, but two clients have separate copies of the contract. Which may be read?",
      reason:
        "Inspect retrieved passages before generation. Change the authorized identity for the same query and check the returned sources. A harmless answer can hide a wrongly retrieved passage.",
    },
  ),
  "azure-ai-search": tr(
    {
      opening:
        "Une recherche porte sur un numéro de contrat précis et sur une idée formulée autrement dans le document. Comment retrouver les deux ?",
      reason:
        "Conserve la liste textuelle, la liste vectorielle et la liste fusionnée. Repère à quel rang apparaît le document attendu. S’il manque dans les deux premières, la fusion seule ne le retrouvera pas.",
    },
    {
      opening:
        "A query contains a contract number and an idea worded differently in the document. How can search capture both?",
      reason:
        "Keep lexical, vector and fused rankings. Check where the expected document appears. If it is absent from both candidate lists, fusion alone cannot recover it.",
    },
  ),
  gemini: tr(
    {
      opening:
        "Tu envoies cent demandes à un service déjà occupé. Si chaque demande refusée revient immédiatement, combien d’appels traiter ?",
      reason:
        "Sépare les tâches métier des tentatives réseau et note l’échéance de chaque tâche. Simule un refus temporaire. Observe si les reprises sont espacées et si elles cessent à la limite prévue.",
    },
    {
      opening:
        "You send a hundred requests to a busy service. If every rejected request returns immediately, how much work is created?",
      reason:
        "Count business tasks and network attempts separately and record deadlines. Simulate a temporary rejection. Check whether retries spread out and stop at the intended limit.",
    },
  ),
  litellm: tr(
    {
      opening:
        "Deux équipes veulent appeler plusieurs modèles sans distribuer les clés des fournisseurs. Qui vérifie le budget et choisit la destination ?",
      reason:
        "En mode Proxy avec clés virtuelles, la passerelle contrôle l’appel puis le Router choisit un déploiement autorisé. Suis un alias jusqu’à sa cible. Une panne peut justifier une cible de secours autorisée. Un refus de droit doit rester un refus.",
    },
    {
      opening:
        "Two teams want several models without distributing provider credentials. Who checks the budget and selects a destination?",
      reason:
        "In Proxy mode with virtual keys, the gateway checks the request and the Router selects an allowed deployment. Trace an alias to its target. An outage may justify an approved fallback. A permission denial must stand.",
    },
  ),
};
