// One question and one continuous thread from the definition to the worked case.
const Threads = {
  "debutant/0": tr(
    {
      question: "Comment repérer une vraie urgence ?",
      purpose:
        "Un magasin écrit au support. Si tu te fies au seul mot « urgent », une vraie panne peut passer après un simple merci. Tu vas comparer deux façons de trier ces messages.",
      links: [
        "Tu peux choisir toi-même un indice. Si « urgent » apparaît, le message passe en tête. Que se passe-t-il si le client dit « pas urgent » ?",
        "Tu peux aussi montrer des messages que l’équipe a déjà triés. Un modèle de classification apprend à associer des indices à une catégorie, comme « panne ».",
        "Pour « Impossible d’encaisser », la catégorie proposée sert à ordonner la file. Seule la vérification du magasin dira si c’était une urgence.",
      ],
    },
    {
      question: "How can you spot a real emergency?",
      purpose:
        "A shop writes to support. Looking for the word “urgent” alone can put a real outage behind a thank-you note. You will compare two ways to sort the messages.",
      links: [
        "Pick a clue yourself. If “urgent” appears, send the message to the front. What happens when the customer writes “not urgent”?",
        "You can also show the system messages the team has already sorted. A classification model learns to associate clues with a category such as “outage”.",
        "For “Unable to take payments”, the proposed category helps order the queue. Check with the shop to find out if it was urgent.",
      ],
    },
  ),
  "debutant/1": tr(
    {
      question: "Peux-tu prévoir un retard dès le départ ?",
      purpose:
        "Le client attend un colis. Tu veux le prévenir à 8 h, avant de connaître l’heure de livraison. Tu vas séparer ce que tu sais déjà de ce que tu cherches à prédire.",
      links: [
        "Un colis peut être scanné trois fois. Pour prédire son retard une seule fois, garde une ligne par expédition.",
        "À 8 h, tu connais la distance et l’heure promise. Un scan de 14 h donnerait au modèle un indice venu du futur.",
        "Après la livraison, compare l’heure d’arrivée à l’heure promise. Cette comparaison donne la réponse qui manquait à 8 h.",
      ],
    },
    {
      question: "Can you predict a delay at dispatch?",
      purpose:
        "A customer is waiting for a parcel. You want to warn them at 8 am, before you know the delivery time. Separate what you already know from what you want to predict.",
      links: [
        "One parcel might be scanned three times. To make one prediction at dispatch, keep one row per shipment.",
        "At 8 am, you know the distance and the deadline. A 2 pm scan would give the model a clue from the future.",
        "After delivery, compare arrival time with the deadline. This comparison gives you the answer that was missing at 8 am.",
      ],
    },
  ),
  "debutant/2": tr(
    {
      question: "Le modèle sait-il lire une nouvelle facture ?",
      purpose:
        "Une même facture a été numérisée deux fois. Si une copie sert à apprendre et l’autre à noter, tu risques de mesurer la mémoire du modèle. Tu vas construire une épreuve fiable.",
      links: [
        "Regroupe d’abord les copies. Le premier lot de factures sert à ajuster le modèle à partir des réponses connues.",
        "Avec un deuxième lot, compare tes réglages. Même sans entraîner dessus, tu utilises ses résultats pour choisir.",
        "Une fois le choix arrêté, ouvre le dernier lot. Il doit contenir des factures encore inconnues, copies comprises.",
      ],
    },
    {
      question: "Can the model read a new invoice?",
      purpose:
        "The same invoice was scanned twice. Learning from one copy and scoring on the other can reward memorization. You will build a fair test.",
      links: [
        "Group duplicates first. Fit the model on the first set of invoices using known answers.",
        "Use a second set to compare settings. Even if you never fit the model on it, its results influence your choice.",
        "Once you have decided, open the last set. Its invoices must be new to the model, including all copies.",
      ],
    },
  ),
  "debutant/3": tr(
    {
      question: "Une alerte sur deux peut-elle être inutile ?",
      purpose:
        "Le support veut éviter les fausses alertes tout en repérant les urgences. Un même système peut sembler bon ou mauvais selon les dossiers que tu comptes. Tu vas apprendre par quel groupe commencer.",
      links: [
        "Sur la liste des alertes envoyées, entoure les vraies urgences. La precision indique quelle part des alertes mérite ton attention.",
        "Repars de toutes les urgences confirmées, même sans alerte. Le recall indique quelle part le système a retrouvée.",
        "Regarde enfin tous les dossiers. Les nombreux cas ordinaires bien classés peuvent masquer les urgences manquées.",
      ],
    },
    {
      question: "Can half the alerts be unnecessary?",
      purpose:
        "Support wants fewer false alarms while catching emergencies. The same system can look strong or weak depending on which cases you count. Learn which group to start with.",
      links: [
        "On the list of alerts sent, circle real emergencies. Precision tells you what share of alerts deserve attention.",
        "Start again with every confirmed emergency, even those without an alert. Recall tells you what share the system found.",
        "Now look at all cases. Getting many routine cases right can hide missed emergencies.",
      ],
    },
  ),
  "debutant/4": tr(
    {
      question: "Pourquoi une réponse plausible peut-elle être fausse ?",
      purpose:
        "Tu veux savoir si la gare est ouverte. Un modèle qui complète une phrase a appris des régularités dans des textes. Tu vas voir pourquoi il peut écrire une réponse convaincante sans connaître les horaires du jour.",
      links: [
        "Le texte « La gare est » est découpé en unités. Pour le calcul qui suit, on suppose que chaque suite proposée tient en une unité.",
        "La phrase indique qu’on parle d’une gare. Elle ne contient ni le lieu précis, ni l’heure, ni un horaire vérifié.",
        "« Ouverte » peut être une suite probable. Le nombre associé mesure ici une préférence pour ce mot. Il ne donne pas la probabilité que la porte soit ouverte.",
      ],
    },
    {
      question: "Why can a plausible answer be wrong?",
      purpose:
        "You want to know whether the station is open. A model that completes sentences learned patterns in text. See how it can give a convincing answer without knowing today’s opening hours.",
      links: [
        "The words “The station is” are split into units. For the calculation, assume each proposed continuation fits in one unit.",
        "The sentence mentions a station. It provides no precise location, time or verified timetable.",
        "“Open” may be a likely continuation. Its score here is about the next word. It does not tell you how likely the door is to be open.",
      ],
    },
  ),
  "debutant/5": tr(
    {
      question: "Comment ne pas confondre la taxe et le total ?",
      purpose:
        "Un logiciel de comptabilité attend un montant en centimes. Tu vas apprendre à demander la bonne information, à la structurer puis à la vérifier sur le reçu.",
      links: [
        "Nomme la ligne à lire, l’unité attendue et la conduite à tenir si elle est illisible. Le modèle a besoin de ces trois précisions.",
        "Un champ nommé amount_cents indique au logiciel où chercher le nombre. Le nom du champ ne prouve rien sur sa valeur.",
        "Le contrôle du format peut refuser un texte à la place du nombre. Pour distinguer la taxe du total, il faut aussi comparer avec le reçu.",
      ],
    },
    {
      question: "How do you keep tax and total apart?",
      purpose:
        "An accounting app expects an amount in cents. Learn to request the right item, structure it and check it against the receipt.",
      links: [
        "Name the line to read, the unit to use and what to do if the line is illegible. The model needs all three instructions.",
        "A field named amount_cents tells the app where to find the number. Its name says nothing about whether the value is correct.",
        "A format check can reject text where a number is required. Distinguishing tax from the total also requires checking the receipt.",
      ],
    },
  ),
  "debutant/6": tr(
    {
      question: "Peux-tu promettre un retour gratuit ?",
      purpose:
        "Un client demande s’il peut retourner un colis gratuitement demain. La règle sur le délai ne dit peut-être rien sur les frais. Tu vas apprendre à séparer les deux questions.",
      links: [
        "Cherche un passage sur le délai de retour et un autre sur les frais. Une seule question du client peut exiger deux recherches.",
        "Un texte qui autorise le retour sous 30 jours permet de vérifier la date. Pour le prix, il faut une mention des frais.",
        "Rattache chaque affirmation à son passage. Si le prix manque, dis ce qui reste à confirmer et indique quelle source consulter.",
      ],
    },
    {
      question: "Can you promise a free return?",
      purpose:
        "A customer wants to return a parcel tomorrow for free. The return window might say nothing about fees. Learn to separate the two questions.",
      links: [
        "Look for a passage about the return window and another about fees. One customer question may require two searches.",
        "A 30-day return policy lets you check the date. To answer about cost, you need a statement about fees.",
        "Link each claim to its passage. If the price is missing, explain what remains open and where to check it.",
      ],
    },
  ),
  "debutant/7": tr(
    {
      question: "Quels messages envoyer à l’équipe serveur ?",
      purpose:
        "Un service web répond avec un nombre appelé code HTTP. Les codes de 500 à 599 signalent une erreur côté serveur. Tu vas écrire la décision qui les repère, sans inclure 600.",
      links: [
        "Appelle la valeur reçue status. Pour le premier passage, imagine que la boîte nommée status contient le nombre 503.",
        "Vérifie les deux bornes. Le code doit être au moins égal à 500 et strictement inférieur à 600. En Python, <= signifie « inférieur ou égal ».",
        "Si les deux tests réussissent, affiche le groupe 5xx. Sinon, affiche other. Dans ce petit programme, other peut aussi contenir une erreur.",
      ],
    },
    {
      question: "Which messages should go to the server team?",
      purpose:
        "A web service returns a number called an HTTP status code. Codes from 500 through 599 indicate a server error. Learn to recognize that range without including 600.",
      links: [
        "Call the value you receive status. For the first pass, imagine the name status holds the number 503.",
        "Check both boundaries. The code must be at least 500 and strictly below 600. In Python, <= means “less than or equal to”.",
        "If both tests pass, display 5xx. Otherwise display other. In this small program, other can include errors too.",
      ],
    },
  ),
  "debutant/8": tr(
    {
      question: "Comment traiter dix pixels en parallèle ?",
      purpose:
        "Chaque point de l’image, appelé pixel, doit subir le même calcul. Tu vas répartir ce travail et comprendre pourquoi certaines unités doivent s’arrêter sans écrire.",
      links: [
        "Le CPU prépare la liste des dix pixels et demande l’exécution du calcul. Les positions vont de 0 à 9 parce que l’on commence à compter à zéro.",
        "Le GPU peut faire avancer plusieurs calculs à la fois. Ici on confie un pixel à chaque thread, une exécution du petit programme.",
        "Avec CUDA, on regroupe ici les threads par quatre. Le dernier groupe dépasse la taille de l’image. Une condition empêche de toucher les positions absentes.",
      ],
    },
    {
      question: "How do you process ten pixels in parallel?",
      purpose:
        "Every dot in the image, called a pixel, needs the same calculation. Split the work and find out why some workers must stop without writing.",
      links: [
        "The CPU prepares the ten pixels and requests the calculation. Positions run from 0 to 9 because counting starts at zero.",
        "The GPU can advance many calculations at once. Here each thread, one execution of our small program, handles a pixel.",
        "In this CUDA example threads come in groups of four. The last group extends beyond the image. A condition keeps those threads from writing to missing positions.",
      ],
    },
  ),
  "module/0": tr(
    {
      question: "Quelle version du contrat A-17 faut-il citer ?",
      purpose:
        "Un client demande son préavis. L’ancienne version et la version signée parlent toutes deux du même sujet. Tu vas distinguer la recherche d’un texte proche et la vérification d’une clause applicable.",
      links: [
        "Range chaque passage avec la référence A-17, sa version et ses droits d’accès. Sinon, deux clauses presque identiques seront difficiles à départager.",
        "Un modèle encode la question et les passages en listes de nombres, appelées vecteurs. Dans le calcul, chaque liste a deux nombres pour qu’on puisse dessiner une direction.",
        "Pour comparer les directions, multiplie les coordonnées correspondantes, additionne puis divise par le produit des longueurs. Ce score, le cosinus, aide à trier. Vérifie ensuite la date et la signature.",
      ],
    },
    {
      question: "Which version of contract A-17 should you cite?",
      purpose:
        "A customer asks about their notice period. Both the old and signed versions cover the topic. Learn to distinguish finding similar text from verifying that a clause applies.",
      links: [
        "Store each passage with the A-17 reference, its version and access rights. Otherwise two nearly identical clauses will be hard to distinguish.",
        "A model encodes the question and passages into lists of numbers called vectors. We use two numbers per list so we can picture a direction.",
        "To compare directions, multiply matching coordinates, sum them and divide by the product of the lengths. This cosine score helps rank passages. Then check the date and signature.",
      ],
    },
  ),
  "module/1": tr(
    {
      question: "Le résumé du contrat est-il complet ?",
      purpose:
        "Le client demande la durée, le prix et le préavis. Une réponse peut contenir uniquement des faits exacts tout en oubliant le plus important. Tu vas mesurer ces deux aspects séparément.",
      links: [
        "Avant de lire la réponse, ouvre le contrat signé et dresse la liste des trois faits attendus. Elle servira de point de comparaison.",
        "Pour chaque affirmation écrite, retrouve le passage qui la justifie. Ici le dénominateur est le nombre d’affirmations de la réponse.",
        "Reprends la liste de départ. Coche les faits correctement fournis. Le préavis oublié compte cette fois, même si le reste est exact.",
      ],
    },
    {
      question: "Is the contract summary complete?",
      purpose:
        "A customer asks for the term, price and notice period. An answer can be entirely accurate yet omit what matters most. Measure these two properties separately.",
      links: [
        "Before reading the answer, open the signed contract and list the three required facts. This is your reference.",
        "For each claim in the answer, find supporting text. Here you divide by the number of claims the answer makes.",
        "Return to the original checklist and tick the facts supplied correctly. Missing notice counts this time, even when everything else is right.",
      ],
    },
  ),
  "module/2": tr(
    {
      question: "Le client a-t-il déjà été remboursé ?",
      purpose:
        "La connexion coupe après une demande de remboursement. Recommencer à l’aveugle peut payer deux fois. Tu vas apprendre à séparer ce que propose le modèle, ce que fait le service et ce que l’on sait du résultat.",
      links: [
        "Pour la commande 42, la réussite signifie un seul remboursement du montant autorisé et un justificatif. Un simple message de confirmation ne suffit pas.",
        "Le modèle peut demander une consultation ou un paiement. Un programme vérifie les droits et transmet une référence stable pour reconnaître une même opération.",
        "Une coupure signifie que le résultat est inconnu. Relis le statut avec la référence enregistrée avant de décider s’il faut agir à nouveau.",
      ],
    },
    {
      question: "Has the customer already been refunded?",
      purpose:
        "The connection drops after a refund request. Retrying blindly could pay twice. Separate what the model proposes, what the service does and what you know about the outcome.",
      links: [
        "Success for order 42 means one authorized refund and a receipt. A confirmation message on its own is insufficient.",
        "The model can propose a lookup or a payment. Software checks permissions and passes a stable reference to identify the same operation.",
        "A lost connection leaves the outcome unknown. Look up the status using the recorded reference before deciding whether to act again.",
      ],
    },
  ),
  "module/3": tr(
    {
      question: "Comment estimer le temps d’un trajet ?",
      purpose:
        "Tu connais la distance et tu veux une durée. Prédire un nombre s’appelle une régression. Prédire une catégorie, comme « en retard », s’appelle une classification. Tu vas ajuster une première régression à la main.",
      links: [
        "Imagine une règle qui multiplie les kilomètres par un nombre de minutes par kilomètre. Ce nombre ajustable est le poids. On suppose ici un départ sans délai fixe.",
        "Soustrais la durée réelle à la durée prévue. Élève chaque écart au carré en le multipliant par lui-même. Une avance et un retard ne peuvent alors plus s’annuler.",
        "Change seulement le poids et compare la moyenne des carrés. Une baisse indique un meilleur ajustement aux trajets observés. Il reste à vérifier des trajets inconnus.",
      ],
    },
    {
      question: "How can you estimate travel time?",
      purpose:
        "You know the distance and want a duration. Predicting a number is regression. Predicting a category such as “late” is classification. Fit your first regression by hand.",
      links: [
        "Multiply kilometers by a number of minutes per kilometer. This adjustable number is the weight. Here we assume no fixed delay at departure.",
        "Subtract actual time from predicted time. Square each difference by multiplying it by itself. An early and a late prediction can no longer cancel out.",
        "Change only the weight and compare the average squared errors. A decrease means a better fit to these trips. You still need to check new ones.",
      ],
    },
  ),
  "module/4": tr(
    {
      question: "Comment corriger une sortie trop petite ?",
      purpose:
        "Un réseau doit produire 6 à partir de 2. Sa première réponse est 2. Tu vas isoler un seul réglage pour comprendre comment trouver la direction de correction, avant de raisonner sur plusieurs couches.",
      links: [
        "Dans cet exemple simplifié, le neurone multiplie 2 par un poids w. Si w augmente un peu, la sortie augmente deux fois plus. C’est le sens du facteur 2 dans la dérivée.",
        "Une couche transmet ses résultats à la suivante. En pratique, des transformations non linéaires permettent de représenter des relations plus riches qu’une chaîne de multiplications.",
        "La pente mesure comment la perte varie quand le poids augmente un peu. Une pente négative invite à augmenter le poids par petits pas. La rétropropagation calcule les pentes et l’optimiseur applique le pas.",
      ],
    },
    {
      question: "How do you fix an output that is too small?",
      purpose:
        "A network should produce 6 from 2. Its first answer is 2. Isolate one adjustable value to understand which way to change it before considering several layers.",
      links: [
        "Here a simplified neuron multiplies 2 by a weight w. If w goes up slightly, the output increases by twice that amount. This explains the factor of 2 in the derivative.",
        "One layer passes its results to the next. In practice, nonlinear transformations let the network represent richer relationships than a chain of multiplications.",
        "Slope measures how loss changes when the weight increases slightly. A negative slope suggests raising the weight in small steps. Backpropagation computes slopes and the optimizer applies the step.",
      ],
    },
  ),
  "module/5": tr(
    {
      question: "Faut-il réentraîner tout le modèle ?",
      purpose:
        "Ton équipe veut des comptes rendus au même format. Commence par tester une consigne avec quelques exemples. Si les écarts persistent, tu vas comparer le coût en paramètres de deux façons d’adapter le modèle.",
      links: [
        "Garde une copie du modèle initial et des comptes rendus de test. Tu pourras vérifier si l’adaptation améliore la forme sans déformer les faits.",
        "Un adaptateur ajoute des paramètres que tu peux entraîner tout en conservant les poids initiaux. Dans notre calcul, seuls les nombres ajoutés changent.",
        "LoRA apprend une correction sous forme de deux petites matrices. Le rang fixe la dimension intermédiaire. Compte les nombres des deux matrices avant de comparer au réglage complet.",
      ],
    },
    {
      question: "Do you need to retrain the entire model?",
      purpose:
        "Your team wants consistent reports. Try instructions with a few examples first. If the format still varies, compare the trainable parameter counts for two adaptation methods.",
      links: [
        "Keep the original model and held-out reports so you can test whether adaptation improves formatting without distorting facts.",
        "An adapter adds parameters you can train while keeping the original weights fixed. Only the added numbers change in our calculation.",
        "LoRA learns an update using two small matrices. Rank sets the intermediate dimension. Count the entries in both matrices before comparing with full tuning.",
      ],
    },
  ),
  "module/6": tr(
    {
      question: "Pourquoi le premier mot tarde-t-il à apparaître ?",
      purpose:
        "Un utilisateur attend devant un écran vide puis le texte défile rapidement. Tu vas mesurer séparément l’attente initiale et le rythme de la suite pour savoir où intervenir.",
      links: [
        "Le service envoie des morceaux de texte. Note l’instant où arrive le premier et celui où arrive le dernier. Un morceau peut n’être qu’une partie de mot.",
        "Après la file d’attente, le modèle traite le texte initial. Le délai jusqu’au premier token inclut ici la file et le calcul initial. On l’appelle TTFT.",
        "Chaque token suivant arrive après un intervalle. Entre 11 tokens, il y a 10 intervalles. Leur durée moyenne donne ici le temps par token de sortie, ou TPOT.",
      ],
    },
    {
      question: "Why does the first word take so long?",
      purpose:
        "A user waits at a blank screen and then sees text stream quickly. Measure the initial wait separately from the pace of the rest to locate the bottleneck.",
      links: [
        "The service sends pieces of text. Record when the first and last arrive. One piece might be only part of a word.",
        "After queuing, the model processes the input. Time to first token, or TTFT, includes both the queue and initial computation here.",
        "Each following token arrives after an interval. Eleven tokens have ten gaps. Their average duration gives time per output token, or TPOT, in this example.",
      ],
    },
  ),
  "module/7": tr(
    {
      question: "Lire un dossier autorise-t-il à l’envoyer ?",
      purpose:
        "Une pièce du dossier demande un envoi à un tiers. Un texte lu peut influencer le modèle. Tu vas déterminer où contrôler les droits pour qu’une simple phrase ne puisse pas accorder une permission.",
      links: [
        "Le service vérifie qui demande le résumé et pour quel compte. Le nom écrit dans la pièce ne peut pas remplacer cette vérification.",
        "Lire le dossier 42, le résumer et le transmettre sont des actions distinctes. Vérifie l’action, la ressource et, pour l’envoi, le destinataire.",
        "Le contrôle doit précéder l’action réelle. Si le service ne peut pas établir le droit d’envoi, il bloque l’envoi même si le modèle le propose.",
      ],
    },
    {
      question: "Does reading a file authorize sending it?",
      purpose:
        "A document asks for a copy to be sent to a third party. Text can influence the model. Decide where to enforce access so a sentence cannot grant permission.",
      links: [
        "The service verifies who requested the summary and on whose behalf. A name inside the document cannot replace that check.",
        "Reading file 42, summarizing it and sharing it are separate actions. Check the action, the resource and, for sharing, the recipient.",
        "Enforce the decision before the action. If the service cannot establish permission to send, it blocks delivery even when the model proposes it.",
      ],
    },
  ),
  "module/8": tr(
    {
      question:
        "Pourquoi les utilisateurs se plaignent-ils si le service répond ?",
      purpose:
        "Un code HTTP 200 indique que la demande a abouti au niveau du protocole. Pour savoir si la réponse aide vraiment, tu vas relier une mesure globale, l’historique d’un appel et un jugement sur le contenu.",
      links: [
        "Compte les appels aboutis puis les réponses qui satisfont le besoin. Utilise le même ensemble de questions pour comparer ces deux proportions.",
        "Pour une mauvaise réponse, suis son identifiant de la recherche au texte généré. Repère quel passage a été fourni et quelle version de la consigne a servi.",
        "Définis ce qui rend une réponse utile. Ici on vérifie l’exactitude, la présence d’une source autorisée à l’appui et le délai. Une trace aide à enquêter, mais ne tranche pas seule.",
      ],
    },
    {
      question: "Why are users unhappy when the service responds?",
      purpose:
        "HTTP 200 indicates success at the protocol level. To see whether a response actually helps, connect a global measure, a single request’s history and a judgment about its contents.",
      links: [
        "Count successful calls and then answers that meet the need. Use the same questions when comparing both proportions.",
        "Follow the identifier of one poor answer from retrieval to generated text. Check the passage supplied and the version of the instructions.",
        "Define a useful answer. Here we check correctness, support from an authorized source and timeliness. A trace helps investigate but cannot decide quality on its own.",
      ],
    },
  ),
  "expert/0": tr(
    {
      question: "La file va-t-elle finir par se vider ?",
      purpose:
        "Le tableau de bord reste à 100 réponses par seconde, pourtant les clients attendent de plus en plus. Tu vas compter séparément le travail demandé et le travail terminé.",
      links: [
        "Compte les demandes émises pendant une minute. Dans cet exercice elles continuent à arriver, même si les réponses ralentissent.",
        "Mesure les réponses terminées pendant la même minute. Avec des demandes comparables, l’écart te donne le travail qu’il reste à absorber si rien n’est perdu.",
        "Une file grossit quand le travail arrive plus vite qu’il ne peut être traité. Pour la résorber, il faut dégager plus de capacité que le flux entrant ou réduire les arrivées.",
      ],
    },
    {
      question: "Will the queue ever drain?",
      purpose:
        "The dashboard stays at 100 responses a second, yet customers wait longer and longer. Count what arrives separately from what finishes.",
      links: [
        "Count requests sent over a minute. Here they keep coming even as responses slow down.",
        "Measure completions over the same minute. With comparable requests and no losses, the difference tells you how much extra work remains.",
        "A queue grows when work arrives faster than it can be served. Draining it requires spare capacity beyond incoming demand or a reduction in arrivals.",
      ],
    },
  ),
  "expert/1": tr(
    {
      question: "Peux-tu accueillir une treizième conversation ?",
      purpose:
        "Sur un GPU de 24 Gio, le modèle est déjà chargé. Chaque conversation ajoute de la mémoire. Tu vas calculer la place d’une conversation avant de décider si la suivante tient.",
      links: [
        "Compte les unités de texte déjà traitées pour chaque conversation. Une longue réponse peut augmenter ce nombre pendant l’exécution.",
        "L’attention permet de consulter des positions précédentes. Une clé aide à déterminer leur pertinence. La valeur porte l’information à combiner. On conserve les deux pour éviter de les recalculer.",
        "Additionne la mémoire fixe et celle des conversations actives. Les chiffres sont des estimations. Garde une marge pour le texte à venir et les autres allocations.",
      ],
    },
    {
      question: "Can you admit a thirteenth conversation?",
      purpose:
        "The model is already loaded on a 24 GiB GPU. Each conversation needs additional memory. Estimate one conversation’s footprint before deciding whether the next fits.",
      links: [
        "Count the text units already processed in each conversation. Generating a long answer can increase this count during a request.",
        "Attention lets the model consult earlier positions. A key helps determine relevance. A value carries information to combine. Keeping both avoids recomputing them.",
        "Add fixed memory to the memory of active conversations. These are estimates. Allow space for new text and other allocations.",
      ],
    },
  ),
  "expert/2": tr(
    {
      question: "Faut-il plus de calcul ou une mémoire plus rapide ?",
      purpose:
        "Ton GPU attend parfois des données. Si les nombres arrivent trop lentement, doubler la vitesse du calcul peut ne rien changer. Tu vas comparer deux plafonds théoriques.",
      links: [
        "Un kernel est un programme exécuté sur le GPU. Compte ses opérations sur les nombres à virgule flottante, appelées FLOP. Un TFLOP représente mille milliards de ces opérations.",
        "La bande passante indique combien d’octets peuvent circuler par seconde. Fournir les données prend du temps, même avec des unités de calcul libres.",
        "Divise les opérations par les octets déplacés. Multiplier ce rapport par le débit mémoire donne des opérations par seconde. Tu peux enfin comparer les deux plafonds.",
      ],
    },
    {
      question: "Do you need more compute or faster memory?",
      purpose:
        "Your GPU sometimes waits for data. If numbers arrive too slowly, doubling arithmetic speed may change nothing. Compare two theoretical ceilings.",
      links: [
        "A kernel is a program run on the GPU. Count its floating-point operations, or FLOP. One TFLOP is a trillion such operations.",
        "Bandwidth measures bytes moved per second. It takes time to supply data even when arithmetic units are idle.",
        "Divide operations by bytes moved. Multiply that ratio by memory bandwidth to obtain operations per second. Now you can compare both ceilings.",
      ],
    },
  ),
  "expert/3": tr(
    {
      question: "Qui paie le temps de formation du lot ?",
      purpose:
        "Trois clients reçoivent leur réponse au même instant. Le premier peut pourtant avoir attendu presque deux fois plus que le dernier. Tu vas reconstituer leurs temps individuels.",
      links: [
        "Pose les demandes sur une ligne du temps. Le premier client arrive à 0 ms, le suivant à 4 ms. L’attente commence à l’arrivée de chacun.",
        "Ici, le minuteur démarre à la première demande. Le groupe part dès qu’il est plein ou que le délai expire. Les demandes suivantes attendront le prochain départ.",
        "Dans cet exemple, tout le lot finit ensemble. Pour chaque client, soustrais son heure d’arrivée de l’heure de fin commune.",
      ],
    },
    {
      question: "Who pays for forming a batch?",
      purpose:
        "Three customers receive their answers at the same instant. The first can still wait almost twice as long as the last. Reconstruct their individual waiting times.",
      links: [
        "Place requests on a timeline. The first arrives at 0 ms, the next at 4 ms. Each customer’s clock starts on arrival.",
        "Here the timer starts with the first request. The batch leaves when full or when the deadline expires. Later arrivals wait for another batch.",
        "This batch finishes together. For each customer, subtract individual arrival time from the shared finish time.",
      ],
    },
  ),
  "expert/4": tr(
    {
      question: "Quelle opération accélérer pour réduire l’attente ?",
      purpose:
        "Deux services démarrent ensemble. Le modèle a besoin des deux résultats pour écrire. Tu vas découvrir pourquoi gagner 150 ms sur un service peut n’en faire gagner que 100 au lecteur.",
      links: [
        "Dessine la vie d’une demande de son entrée à sa réponse. Les interventions simultanées occupent la même portion du temps.",
        "Place un segment par opération avec son début et sa fin. Le segment de recherche peut se terminer pendant celui du catalogue.",
        "La rédaction attend les deux segments. Pars de la fin la plus tardive puis ajoute la rédaction. Recommence après chaque optimisation, car la branche la plus lente peut changer.",
      ],
    },
    {
      question: "Which operation will actually reduce waiting?",
      purpose:
        "Two services start together. The model needs both results to write. Find out why a 150 ms improvement in one service might save the reader only 100 ms.",
      links: [
        "Draw the lifetime of a request from arrival to response. Simultaneous work shares part of the timeline.",
        "Mark the start and end of each operation with a span. Search can finish while the catalog is still running.",
        "Writing waits for both spans. Take the later finish and add writing time. Repeat after each change because another branch can become the slowest.",
      ],
    },
  ),
  "expert/5": tr(
    {
      question: "Le train part-il à huit heures ou à dix heures ?",
      purpose:
        "Un système de reconnaissance vocale transforme l’audio en texte. Une seule erreur peut changer l’heure de départ. Tu vas compter les mots modifiés et juger la gravité de ces erreurs.",
      links: [
        "Fais d’abord écouter l’audio à une personne. Sa transcription vérifiée sert de référence. Applique les mêmes conventions de ponctuation et de nombres aux deux textes.",
        "Cherche la plus petite suite de remplacements, d’ajouts et de suppressions permettant de passer de la référence à la transcription proposée.",
        "Le Word Error Rate divise le nombre de ces opérations par le nombre de mots de référence. Des ajouts nombreux peuvent porter le résultat au-delà de 100 %.",
      ],
    },
    {
      question: "Does the train leave at eight or ten?",
      purpose:
        "A speech recognition system turns audio into text. A single error can change the departure time. Count the word edits and assess their impact.",
      links: [
        "Have someone check the audio first. Their verified transcript becomes the reference. Apply consistent punctuation and number conventions to both texts.",
        "Find the shortest sequence of replacements, insertions and deletions that turns the reference into the proposed transcript.",
        "Word error rate divides that edit count by the reference word count. Many insertions can push it above 100%.",
      ],
    },
  ),
  "expert/6": tr(
    {
      question: "Peut-on étendre la nouvelle version ?",
      purpose:
        "La nouvelle version sert seulement 5 % du trafic. Une panne grave dans ce petit groupe peut rester invisible dans la moyenne. Tu vas comparer les deux versions sur la même période.",
      links: [
        "La version stable fournit le niveau de référence. Compte ses échecs et ses propres demandes pendant la période.",
        "Le canary est le déploiement limité de la nouvelle version. Dans sa cohorte, divise les échecs par le nombre de demandes de cette seule version.",
        "Compare le taux du canary au seuil fixé avant le test. Vérifie que le volume et les demandes sont comparables avant d’expliquer l’écart.",
      ],
    },
    {
      question: "Is it safe to expand the rollout?",
      purpose:
        "Only 5% of traffic reaches the new version. A serious failure in this small group may disappear in the aggregate. Compare both versions over the same period.",
      links: [
        "The stable version supplies a baseline. Count its failures and its own requests during the window.",
        "A canary is a limited rollout of the new version. In its cohort, divide failures by requests to that version alone.",
        "Compare the canary’s rate to the threshold agreed before the test. Check sample size and workload mix before explaining the difference.",
      ],
    },
  ),
  "expert/7": tr(
    {
      question: "Combien de mauvaises réponses peut-on encore tolérer ?",
      purpose:
        "Ton service promet des réponses réussies et assez rapides. Un même appel peut échouer et être lent. Tu vas compter les appels hors objectif une seule fois.",
      links: [
        "L’indicateur de service, ou SLI, mesure ici la proportion des appels qui réussissent dans le délai. Il faut remplir les deux conditions.",
        "L’objectif de service, ou SLO, fixe la proportion minimale à atteindre sur une période. À 99,9 %, la part tolérée vaut 100 % moins 99,9 %, soit 0,1 %.",
        "Multiplie cette part par le nombre d’appels concernés. Retire ensuite les échecs et les succès trop lents. Un échec lent figure déjà dans les échecs.",
      ],
    },
    {
      question: "How many more bad responses can you afford?",
      purpose:
        "Your service promises timely, successful responses. A single call can be both late and unsuccessful. Count each bad request only once.",
      links: [
        "Here the service level indicator, or SLI, is the share of requests that succeed within the deadline. Both conditions must hold.",
        "The service level objective, or SLO, sets a minimum share over a time window. A 99.9% target leaves 100% minus 99.9%, or 0.1%, for bad requests.",
        "Multiply that allowance by eligible requests. Subtract failures and slow successes. A slow failure has already been counted as a failure.",
      ],
    },
  ),
  "cloud/aws": tr(
    {
      question: "Comment empêcher un client de lire le contrat d’un autre ?",
      purpose:
        "Deux entreprises utilisent le même service documentaire. Un texte très pertinent peut appartenir à la mauvaise entreprise. Tu vas suivre le droit d’accès de l’import jusqu’à la réponse.",
      links: [
        "Le tenant représente ici l’entreprise autorisée. Le serveur détermine ce périmètre à partir d’une identité vérifiée et des droits associés.",
        "À l’import, associe chaque passage à son propriétaire à partir d’un registre fiable. Une mention dans le document ne suffit pas à établir ce droit.",
        "Avant de chercher avec Bedrock, impose la contrainte du propriétaire. Contrôle encore les résultats et les droits sur le dossier avant de transmettre le texte au modèle.",
      ],
    },
    {
      question: "How do you keep one customer’s contract private from another?",
      purpose:
        "Two companies share a document service. The most relevant passage may belong to the wrong company. Follow permission checks from import to response.",
      links: [
        "Here a tenant represents an authorized company. The server establishes its scope from a verified identity and the associated permissions.",
        "During import, attach the owner from a trusted registry to each passage. A statement in the document cannot establish ownership on its own.",
        "Apply the ownership constraint to the Bedrock search. Check results and file permissions again before passing text to the model.",
      ],
    },
  ),
  "cloud/azure": tr(
    {
      question: "Comment retrouver la bonne clause CR-42 ?",
      purpose:
        "Une référence précise et une question en langage courant donnent parfois des résultats différents. Tu vas réunir les deux classements sans comparer directement des scores qui n’ont pas la même échelle.",
      links: [
        "Une recherche textuelle s’appuie sur les termes indexés. Vérifie comment l’index traite le tiret de CR-42 si l’identifiant exact est décisif.",
        "La recherche vectorielle compare des représentations numériques. Elle peut rapprocher « faire cesser le contrat » de « résiliation » sans garantir le bon numéro.",
        "Pour chaque passage, regarde ses positions dans les deux listes. Ici la fusion additionne une contribution par présence. Une apparition dans deux listes peut l’emporter sur une seule première place.",
      ],
    },
    {
      question: "How do you find the right CR-42 clause?",
      purpose:
        "An exact reference and a natural-language question can yield different results. Combine two rankings without directly comparing scores on different scales.",
      links: [
        "Text search uses indexed terms. Check how the index handles the hyphen in CR-42 if an exact identifier matters.",
        "Vector search compares numerical representations. It can connect “end the contract” with “termination” without guaranteeing the right number.",
        "Look up each passage’s rank on both lists. Here fusion adds one contribution per appearance. Two appearances may beat a single first place.",
      ],
    },
  ),
  "cloud/gcp": tr(
    {
      question: "Faut-il relancer les trente demandes refusées ?",
      purpose:
        "Ton service envoie des tâches à un modèle. Si tous les clients recommencent ensemble, la charge augmente au pire moment. Tu vas calculer combien d’appels tes relances peuvent ajouter.",
      links: [
        "Un code HTTP 429 signale une limitation. Vérifie le message et les quotas pour distinguer une limite de ton projet d’un manque temporaire de capacité.",
        "Un retry est une nouvelle tentative de la même tâche. Assure-toi que la répéter est acceptable et compte aussi les tentatives automatiques des bibliothèques.",
        "Le backoff espace les essais. Une part aléatoire, le jitter, évite que les clients repartent tous au même instant. Le délai total reste borné.",
      ],
    },
    {
      question: "Should you retry all thirty rejected requests?",
      purpose:
        "Your service sends jobs to a model. Retrying in sync can raise load at the worst moment. Calculate how many calls your retry policy can add.",
      links: [
        "HTTP 429 indicates a limit. Check the message and quotas to distinguish a project limit from a temporary capacity shortage.",
        "A retry is another attempt at the same job. Check that repeating it is safe and count automatic attempts made by libraries too.",
        "Backoff spaces out attempts. Random variation, called jitter, helps prevent simultaneous retries. Keep the overall time bounded.",
      ],
    },
  ),
  "project/0": tr(
    {
      question: "Le modèle marchera-t-il dans un nouveau magasin ?",
      purpose:
        "Les livraisons d’un même magasin se ressemblent. Si le test contient surtout des magasins déjà vus, il répond à une autre question. Tu vas construire une comparaison adaptée à une ouverture de magasin.",
      links: [
        "Fixe la décision au départ du colis. Liste uniquement les informations dont le magasin disposera à cette heure.",
        "Cherche les indices qui révèlent la suite ou permettent de reconnaître un magasin présent dans les deux lots. Ils peuvent rendre le test trop optimiste pour ce déploiement.",
        "Sépare les magasins avant d’ajuster quoi que ce soit. Applique les mêmes groupes à la règle de référence et au modèle pour rendre la comparaison équitable.",
      ],
    },
    {
      question: "Will the model work in a new store?",
      purpose:
        "Deliveries from one store tend to resemble each other. A test dominated by familiar stores answers a different question. Design a comparison for a new opening.",
      links: [
        "Make the decision at dispatch. List only information available to the store at that time.",
        "Look for clues that reveal later events or allow the model to recognize a store in both sets. These can make the test too optimistic for this rollout.",
        "Separate stores before fitting anything. Use identical groups for the baseline rule and the model so the comparison is fair.",
      ],
    },
  ),
  "project/1": tr(
    {
      question: "Où l’assistant a-t-il perdu la preuve ?",
      purpose:
        "Un assistant répond mal à cinq questions sur dix. Avant de changer de modèle, tu vas suivre le passage attendu depuis le moteur de recherche jusqu’à la phrase produite.",
      links: [
        "Pour chaque question, identifie le passage qui prouve la réponse. Vérifie s’il figure dans la première liste de résultats.",
        "Examine le texte réellement remis au modèle. Une limite de taille ou un nouveau tri peut éliminer une preuve pourtant trouvée.",
        "Quand la preuve est toujours présente, vérifie si le modèle l’a utilisée correctement. Rapporte séparément la réussite sur ces cas et la réussite globale.",
      ],
    },
    {
      question: "Where did the assistant lose the evidence?",
      purpose:
        "An assistant fails on five out of ten questions. Before replacing the model, track the expected passage from search to the final sentence.",
      links: [
        "Identify a passage that supports each answer. Check whether it appears in the initial results.",
        "Read the text actually passed to the model. A size limit or a second ranking can discard evidence even after retrieval succeeds.",
        "When the evidence is still there, check whether the model used it correctly. Report success on these cases separately from overall success.",
      ],
    },
  ),
  "project/2": tr(
    {
      question: "Pourquoi suspendre un déploiement qui semble rapide ?",
      purpose:
        "Un petit groupe reçoit une version expérimentale. Le chiffre affiché pour tout le trafic peut rester rassurant même si ce groupe attend huit fois plus longtemps. Tu vas prendre une décision de déploiement.",
      links: [
        "Mesure du point de vue du client le temps entre la demande et la réponse. Conserve la version qui a servi chaque demande.",
        "Ici, le p95 est la durée au rang 95 sur 100 après tri. Au moins 95 % des demandes finissent dans ce délai. Les cinq dernières valeurs peuvent donc être bien plus lentes.",
        "Sépare les résultats par version et vérifie aussi la confidentialité. Une fuite confirmée exige une réaction même si toutes les durées semblent bonnes.",
      ],
    },
    {
      question: "Why pause a rollout that looks fast?",
      purpose:
        "A small group receives a trial version. The headline number can look reassuring even if this group waits eight times longer. Make a release decision.",
      links: [
        "Measure elapsed time from request to response as the customer sees it. Keep the version that served each request.",
        "Here p95 is the time at rank 95 out of 100 sorted durations. At least 95% of requests finish within that time. The last five can be much slower.",
        "Break down the results by version and check privacy too. A confirmed disclosure requires action even if every duration looks good.",
      ],
    },
  ),
};

const ModelGuide = (() => {
  const T = tr;
  const title = T(
    "Quel modèle pour quel besoin ?",
    "Which model fits the job?",
  );
  const introText = T(
    "Un modèle est une fonction dont on apprend les réglages à partir de données. À partir d’une entrée, il produit une sortie. Entraîner, c’est ajuster ces réglages. Faire une inférence, c’est les utiliser sur une demande.",
    "A model is a function with settings learned from data. It takes an input and produces an output. Training adjusts those settings. Inference uses them on a request.",
  );
  const tasks = [
    T(
      [
        "Trier",
        "Classification",
        "Service facturation",
        "À partir du message, un classifieur choisit parmi des catégories définies par l’équipe. Un modèle linéaire peut additionner les poids des mots et choisir la catégorie au score le plus élevé.",
        "Prépare des tickets déjà orientés. Vérifie, pour chaque service, les tickets oubliés et ceux reçus à tort.",
      ],
      [
        "Route",
        "Classification",
        "Billing team",
        "A classifier picks one of the team’s predefined categories from the message. A linear model might sum word weights and choose the category with the highest score.",
        "Use previously routed tickets. For each team, check missed cases and incorrect referrals.",
      ],
    ),
    T(
      [
        "Estimer",
        "Régression",
        "Attente estimée de 18 minutes",
        "Une durée est un nombre. Un arbre de régression peut séparer les cas selon la taille de la file et le personnel disponible, puis donner la durée moyenne des cas historiques du même groupe.",
        "Utilise uniquement les informations connues à l’arrivée. Sur les nouveaux tickets, mesure de combien de minutes les estimations s’écartent des durées réelles.",
      ],
      [
        "Estimate",
        "Regression",
        "Estimated wait of 18 minutes",
        "A duration is a number. A regression tree can split cases by queue size and available staff, then return the average duration of past cases in the same leaf.",
        "Use only information available on arrival. Measure the error in minutes against actual waits for new tickets.",
      ],
    ),
    T(
      [
        "Regrouper",
        "Clustering",
        "Groupe 4, à examiner",
        "Sans liste de motifs imposée, on peut regrouper des messages proches. K-means rapproche des représentations numériques de centres appris. Un humain lit ensuite quelques messages pour nommer chaque groupe.",
        "Un groupe peut refléter la langue utilisée au lieu du problème. Vérifie les exemples avant d’en faire une catégorie métier.",
      ],
      [
        "Group",
        "Clustering",
        "Cluster 4, awaiting review",
        "Without a fixed list of reasons, group similar messages. K-means assigns numerical representations to learned centers. A person then reads representative messages to name each group.",
        "A cluster might reflect language instead of the problem. Inspect examples before creating a business category.",
      ],
    ),
    T(
      [
        "Retrouver",
        "Modèle d’embedding",
        "Passages candidats sur les doubles débits",
        "Un encodeur transforme chaque texte en une liste de nombres. Un moteur compare la liste de la demande à celles des documents déjà calculées. On peut ainsi rapprocher « payé deux fois » et « double débit ».",
        "Le moteur doit filtrer les droits. Mesure ensuite combien de questions retrouvent leur passage de référence parmi les premiers résultats.",
      ],
      [
        "Retrieve",
        "Embedding model",
        "Candidate passages on duplicate charges",
        "An encoder turns text into a list of numbers. A search engine compares the request’s list with precomputed document lists. That can match “paid twice” with “duplicate charge”.",
        "Enforce permissions. Then measure how often the required passage appears near the top.",
      ],
    ),
    T(
      [
        "Reclasser",
        "Reranker",
        "La procédure de double débit passe devant la FAQ",
        "Un Cross-Encoder lit la question et un passage ensemble pour estimer leur pertinence. On répète le calcul pour chaque candidat puis on les trie. On réserve souvent ce calcul à une liste courte.",
        "Le reranker ne peut pas retrouver un passage absent de la liste. Compare le rang du bon passage avant et après le tri.",
      ],
      [
        "Re-rank",
        "Reranker",
        "The duplicate charge policy moves above the FAQ",
        "A cross-encoder reads a question and a passage together to score relevance. Repeat for each candidate and sort the results. This work is usually limited to a shortlist.",
        "A reranker cannot recover missing candidates. Compare the rank of the correct passage before and after sorting.",
      ],
    ),
    T(
      [
        "Rédiger",
        "Modèle de langage génératif",
        "« Je vais vérifier si les deux débits correspondent à la même commande. »",
        "Un grand modèle de langage, ou LLM, prédit des morceaux de texte successifs à partir de la demande et du contexte fourni. Cette ébauche ne réalise aucune action bancaire.",
        "Compare les affirmations aux pièces autorisées. Seul un service habilité peut confirmer le paiement ou effectuer le remboursement.",
      ],
      [
        "Draft",
        "Generative language model",
        "“I’ll check whether both charges refer to the same order.”",
        "A large language model, or LLM, predicts successive pieces of text from the request and supplied context. Drafting a reply does not perform a banking operation.",
        "Check claims against authorized records. Only an authorized service can confirm a payment or issue a refund.",
      ],
    ),
  ];
  const cases = T(
    [
      [
        "Je veux connaître la durée avant la prise en charge.",
        1,
        "Une durée se mesure en minutes. C’est une quantité à estimer.",
      ],
      [
        "Je veux envoyer le ticket dans l’un des services existants.",
        0,
        "Les services sont connus à l’avance. Le résultat attendu est une catégorie.",
      ],
      [
        "Je n’ai pas encore de liste de motifs. Je veux explorer les demandes qui se ressemblent.",
        2,
        "On cherche une structure dans les messages, puis une personne interprète les groupes.",
      ],
    ],
    [
      [
        "I want to know the wait until someone takes the ticket.",
        1,
        "Time is measured in minutes. This is a quantity to estimate.",
      ],
      [
        "I want to direct the ticket to one of the existing teams.",
        0,
        "Teams are known beforehand. The desired output is a category.",
      ],
      [
        "There is no list of reasons yet. I want to explore similar requests.",
        2,
        "Find structure in the messages, then ask a person to interpret the groups.",
      ],
    ],
  );
  const family = T(
    [
      [
        "La tâche",
        "Quel résultat veux-tu obtenir ? Une catégorie, un nombre, un groupe ou une réponse rédigée ? Le mot « classification » désigne la question posée. Plusieurs familles savent la résoudre.",
      ],
      [
        "Trois familles de modèles à comparer",
        "Un modèle linéaire combine des indices avec des poids. Un arbre de décision apprend une succession de questions. Un réseau de neurones apprend plusieurs transformations. Un arbre comme un réseau peut estimer une durée ou classer un ticket.",
      ],
      [
        "La façon d’apprendre",
        "En apprentissage supervisé, on fournit la réponse attendue. En non supervisé, on cherche une structure sans ces réponses. En auto-supervisé, on fabrique la cible à partir des données, par exemple le prochain morceau d’un texte. En apprentissage par renforcement, un agent apprend à choisir ses actions à partir de récompenses au fil du temps.",
      ],
      [
        "Leur place dans un système",
        "Un modèle de langage peut aussi classer un ticket. Pour répondre à partir de documents, un système RAG peut associer recherche, reclassement et génération. Le choix dépend des erreurs acceptables, des données disponibles, du délai et du coût.",
      ],
    ],
    [
      [
        "Task",
        "What output do you need? A category, number, cluster or draft? Classification names the problem. Several families can solve it.",
      ],
      [
        "Compare three model families",
        "A linear model combines clues using weights. A decision tree learns a series of questions. A neural network learns transformations. Both a tree and a network can predict wait times or classify tickets.",
      ],
      [
        "How it learns",
        "Supervised learning uses supplied answers. Unsupervised learning seeks structure without those answers. Self-supervised learning derives targets from the data itself, such as the next piece of text. In reinforcement learning an agent learns to choose actions based on rewards over time.",
      ],
      [
        "Role in a system",
        "A language model can also classify a ticket. To answer from documents, a RAG system can combine retrieval, reranking and generation. Choose according to acceptable errors, available data, time and cost.",
      ],
    ],
  );
  const sources = [
    [
      "Google · Machine learning",
      "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml",
    ],
    [
      "scikit-learn · Decision trees",
      "https://scikit-learn.org/stable/modules/tree.html",
    ],
    [
      "scikit-learn · Clustering",
      "https://scikit-learn.org/stable/modules/clustering.html",
    ],
    [
      "Google · Neural networks",
      "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers",
    ],
    [
      "Sentence Transformers · Retrieve & re-rank",
      "https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html",
    ],
  ];
  function sample(i) {
    const [, task, output, explanation, check] = tasks[i];
    return `<div class="over">${e(task)} · ${T("Sortie fictive", "Illustrative output")}</div><h3>${e(output)}</h3><p>${e(explanation)}</p><p><strong>${T("Comment vérifier ?", "How to check")}</strong> ${e(check)}</p>`;
  }
  // A fixed teaching example, with queue length as the only feature.
  function estimates(x) {
    return [2 + 2 * x, x <= 5 ? 8 : 20, 2 + 2 * x + Math.max(0, x - 5)];
  }
  const methods = T(
    [
      [
        "Modèle linéaire",
        "On part de 2 minutes et on ajoute 2 minutes par ticket. L’effet d’un ticket de plus est le même partout.",
      ],
      [
        "Arbre de décision",
        "Une seule question suffit ici. Y a-t-il au plus 5 tickets ? Si oui, on prédit 8 minutes. Sinon, 20. Chaque valeur pourrait être la moyenne observée dans son groupe.",
      ],
      [
        "Petit réseau de neurones",
        "Un premier neurone conserve le nombre de tickets. Un second ne retient que ceux au-delà de 5. La fonction ReLU remplace un nombre négatif par zéro. La sortie combine ces deux indices et ajoute 2 minutes.",
      ],
    ],
    [
      [
        "Linear model",
        "Start with 2 minutes and add 2 per ticket. One extra ticket always changes the estimate by the same amount.",
      ],
      [
        "Decision tree",
        "One question here. Are there at most 5 tickets? If so, predict 8 minutes. Otherwise, predict 20. Each value could be the observed average for that group.",
      ],
      [
        "Small neural network",
        "One neuron passes through the ticket count. A second keeps only the excess over 5. The ReLU function replaces negative values with zero. The output combines both signals and adds 2 minutes.",
      ],
    ],
  );
  function predictions(x) {
    const formulas = [
      `2 + 2 × ${x}`,
      x <= 5 ? `${x} ≤ 5` : `${x} > 5`,
      `2 + 2 × ${x} + max(0, ${x} − 5)`,
    ];
    return estimates(x)
      .map(
        (minutes, i) =>
          `<article><b>${methods[i][0]}</b><span>${minutes} min</span><code>${e(formulas[i])}</code><p>${methods[i][1]}</p></article>`,
      )
      .join("");
  }
  function compare() {
    return `<section class="queueLab"><h3>${T("Même file, trois estimations", "One queue, three estimates")}</h3>
  <p>${T("Reprenons le client débité deux fois. Il veut savoir combien de minutes il va attendre. Les trois modèles font donc de la régression. Nous fixons leurs paramètres pour comprendre le calcul, sans entraînement réel.", "Back to the customer charged twice. They want to know how many minutes they will wait. All three models perform regression. We set the parameters for illustration, with no actual training.")}</p>
  <label for="queueSize">${T("Tickets devant ce client", "Tickets ahead of this customer")} <output for="queueSize">8</output></label>
  <input id="queueSize" type="range" min="0" max="12" value="8" step="1" aria-describedby="queuePrompt">
  <p id="queuePrompt">${T("Passe de 5 à 6 tickets. Quel modèle change le plus ?", "Move from 5 to 6 tickets. Which estimate changes most?")}</p>
  <div class="queueResults">${predictions(8)}</div>
  <details><summary>${T("Comprendre le saut", "Explain the jump")}</summary><p>${T("L’arbre passe de 8 à 20 minutes car le sixième ticket change de branche. Le modèle linéaire passe de 12 à 14 et le réseau de 12 à 15. Pour savoir lequel est le plus fiable, relève les attentes réelles sur de nouvelles demandes puis compare la moyenne des erreurs en valeur absolue. Un écart de 3 minutes compte pour 3, dans les deux sens.", "The tree jumps from 8 to 20 minutes because ticket six switches branches. The linear model moves from 12 to 14 and the network from 12 to 15. To compare reliability, collect actual waits on new tickets and average the absolute errors for each model. A miss of 3 minutes counts as 3 in either direction.")}</p></details></section>`;
  }
  function body() {
    return `<div class="modelPlay"><p>${e(introText)}</p><div class="modelInput"><b>${T("Un même message client", "One customer message")}</b><p>${T("« J’ai payé deux fois ma commande. Pouvez-vous m’aider ? »", "“I paid twice for my order. Can you help?”")}</p></div><p>${T("Choisis ce que le système doit faire. Observe comment la sortie change.", "Choose what the system should do and see how the output changes.")}</p>
 <div class="branchModes" role="group" aria-label="${T("Tâche à comparer", "Compare tasks")}">${tasks.map(([name], i) => `<button type="button" aria-controls="modelResult" data-task="${i}" aria-pressed="${i === 0}">${e(name)}</button>`).join("")}</div>
 <div id="modelResult" class="modelResult" aria-live="polite" aria-atomic="true">${sample(0)}</div>
 <h3>${T("Quatre questions pour choisir", "Four questions to guide your choice")}</h3>
 ${family.map(([label, body], i) => `<details><summary>${e(label)}</summary><p>${e(body)}</p>${i === 1 ? compare() : ""}</details>`).join("")}
 <div class="modelCheck"><h3>${T("À toi de choisir", "Your turn")}</h3><p data-challenge>${cases[0][0]}</p><div class="wordChoices">${tasks
   .slice(0, 3)
   .map(
     ([, label], i) =>
       `<button type="button" data-pick="${i}">${e(label)}</button>`,
   )
   .join(
     "",
   )}</div><p role="status"></p><button type="button" class="link" data-another hidden>${T("Question suivante", "Next question")} ${I("arrow", 16)}</button></div>
 <details><summary>${T("Sources et lectures", "Sources and reading")}</summary>${sources.map(([name, url]) => `<a class="source" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(name)} ${I("external", 15)}</a>`).join("")}</details></div>`;
  }
  const help = () =>
    `<details class="modelFold"><summary>${I("layers", 17)} ${title} ${I("down", 15)}</summary>${body()}</details>`;
  function bind(host) {
    const box = host.querySelector(".modelPlay");
    const picks = box.querySelectorAll("[data-pick]"),
      again = box.querySelector("[data-another]"),
      q = box.querySelector("[data-challenge]"),
      answer = box.querySelector("[role=status]");
    let index = 0;
    const range = box.querySelector("#queueSize");
    range.oninput = () => {
      const x = range.valueAsNumber;
      box.querySelector("output").value = String(x);
      box.querySelector(".queueResults").innerHTML = predictions(x);
      range.setAttribute(
        "aria-valuetext",
        x +
          " tickets · " +
          estimates(x)
            .map((v, i) => methods[i][0] + " " + v + " min")
            .join(", "),
      );
    };
    const choices = box.querySelectorAll("[data-task]");
    choices.forEach(
      (b, i) =>
        (b.onclick = () => {
          choices.forEach((t) => t.setAttribute("aria-pressed", t === b));
          box.querySelector("#modelResult").innerHTML = sample(i);
        }),
    );
    picks.forEach(
      (b, i) =>
        (b.onclick = () => {
          const [, expected, hint] = cases[index];
          const correct = i === expected;
          picks.forEach((t) => t.setAttribute("aria-pressed", t === b));
          answer.textContent =
            (correct
              ? T("Bien vu. ", "Correct. ")
              : T("Reprends la question. ", "Read the question again. ")) +
            hint +
            " " +
            (correct
              ? T("Réponse", "Answer") +
                " · " +
                tasks[i][1] +
                (index === 2
                  ? T(
                      ". Tu as résolu les trois situations.",
                      ". You solved all three cases.",
                    )
                  : "")
              : T("Essaie encore.", "Try again."));
          again.hidden = !correct;
          again.innerHTML =
            (index === 2
              ? T("Recommencer", "Start over")
              : T("Question suivante", "Next question")) + I("arrow", 16);
        }),
    );
    again.onclick = () => {
      index = (index + 1) % cases.length;
      q.textContent = cases[index][0];
      answer.textContent = "";
      again.hidden = true;
      picks.forEach((t) => t.removeAttribute("aria-pressed"));
      q.tabIndex = -1;
      q.focus();
    };
  }
  function view() {
    main.innerHTML = `<a class="link" href="#parcours">${I("back", 16)} ${T("Parcours", "Learning path")}</a><section class="panel modelPage"><div class="over">${T("Les bases de l’IA", "AI basics")}</div><h1>${title}</h1>${body()}<a class="btn" href="#debutant/0">${T("Règle ou modèle ?", "Rule or model?")} ${I("arrow", 17)}</a></section>`;
    bind(main);
    return title;
  }
  return { title, view, help, bind, tasks, estimates };
})();

// A small perceptron. Presence features are binary. A tie predicts the normal queue.
const TicketDemo = (() => {
  const T = tr;
  const labels = T(
    ["Départ (biais)", "impossible", "pas", "urgent"],
    ["Starting value (bias)", "impossible", "not", "urgent"],
  );
  const rows = [
    [T("Paiement impossible", "Payment impossible"), 1],
    [T("Pas urgent", "Not urgent"), -1],
    [T("Urgent", "Urgent"), 1],
    [T("Impossible d’encaisser", "Taking payments is impossible"), 1],
    [T("Pas urgent, merci", "Not urgent, thanks"), -1],
    [
      T(
        "Hier, paiement impossible. Tout fonctionne maintenant.",
        "Payment was impossible yesterday. All fixed now.",
      ),
      -1,
    ],
  ];
  const training = 3;
  function trace() {
    const weights = labels.map(() => 0);
    return rows.map(([message, truth], n) => {
      const words = message.toLowerCase().split(/[^a-z]+/);
      const active = labels.map((word, i) => i === 0 || words.includes(word));
      const parts = weights.filter((_, i) => active[i]);
      const score = parts.reduce((sum, w) => sum + w, 0);
      const predicted = score > 0 ? 1 : -1;
      const adjustment = n < training && predicted !== truth ? truth : 0;
      const before = weights.slice();
      if (adjustment)
        active.forEach((on, i) => {
          if (on) weights[i] += adjustment;
        });
      return {
        message,
        truth,
        predicted,
        score,
        parts,
        before,
        after: weights.slice(),
        active,
        adjustment,
      };
    });
  }
  function mount(guide) {
    const el = document.createElement("details");
    el.className = "mechanism ticketDemo";
    guide.querySelector('[data-panel="2"] .threadNote').after(el);
    el.innerHTML = `<summary>${I("plus", 16)} ${T("Comment apprend-il de ses erreurs ?", "How does it learn from mistakes?")}</summary>
   <p>${T("Essayons un modèle simple appelé perceptron. Chaque mot suivi a un poids, un nombre qui indique son influence. Le score est la somme du biais, une valeur de départ commune, et des poids des mots présents. On ne compte chaque mot qu’une fois.", "Try a simple model called a perceptron. Each tracked word has a weight, a number representing its influence. To get the score, start with the bias, a common starting value, and add the weights of the words present. Count each word only once.")}</p>
   <p>${T("Au départ, tout vaut zéro. Si le score dépasse zéro, le ticket devient prioritaire. Sinon, il reste dans la file normale. Les trois premiers messages servent à apprendre. Les trois suivants servent à tester.", "All values start at zero. A score above zero means priority. Otherwise the ticket stays in the normal queue. Train on the first three messages and test on the next three.")}</p>
   <div class="threadNote" aria-live="polite" aria-atomic="true"></div>
   <div class="demoActions"><button type="button" class="link">${I("back", 15)} ${T("Précédent", "Previous")}</button><button type="button" class="link"></button></div>
   <a class="source" href="https://www.cs.cornell.edu/courses/cs4780/2018fa/lectures/lecturenote03.html" target="_blank" rel="noopener noreferrer">Cornell · The Perceptron ${I("external", 15)}</a>`;
    const box = el.querySelector(".threadNote");
    const [back, next] = el.querySelectorAll("button");
    const steps = trace(),
      outcome = (v) =>
        v === 1 ? T("prioritaire", "priority") : T("normal", "normal");
    let pos = 0;
    function show(i) {
      pos = i;
      const {
        message,
        truth,
        predicted,
        score,
        parts,
        before,
        after,
        active,
        adjustment,
      } = steps[i];
      const train = i < training;
      const note = train
        ? adjustment > 0
          ? T(
              "Urgence manquée. Ajoute 1 au biais et au poids de chaque mot suivi présent.",
              "Missed emergency. Add 1 to the bias and to the weight of each tracked word present.",
            )
          : T(
              "Fausse alerte. Retire 1 au biais et au poids de chaque mot suivi présent.",
              "False alarm. Subtract 1 from the bias and from the weight of each tracked word present.",
            )
        : predicted === truth
          ? T(
              "Bonne prédiction sur un nouveau message. En test, on garde les poids fixes.",
              "Correct prediction on a new message. Testing leaves weights unchanged.",
            )
          : T(
              "Fausse alerte. Le modèle ignore que le problème est résolu. Ses trois mots ne suffisent pas. On garde le test séparé et on cherche d’autres indices sur des données d’entraînement.",
              "False alarm. The model misses that the problem was resolved. Three words are insufficient. Keep the test separate and look for other clues in the training data.",
            );
      box.innerHTML = `<div class="over">${train ? T("Apprentissage", "Training") : T("Test", "Test")} · ${(i % training) + 1} / 3</div>
      <h3>${e(message)}</h3>
      <p>Score · ${parts.map((v) => (v < 0 ? "(" + v + ")" : v)).join(" + ")} = <strong>${score}</strong></p>
      <p>${T("Prédiction", "Prediction")} · ${outcome(predicted)}<br>${T("Verdict du support", "Support verdict")} · ${outcome(truth)}</p>
      <p>${note}</p><div class="weights">${labels.map((name, j) => `<span class="${active[j] ? "used" : ""}">${e(name)} <strong>${before[j]}${before[j] !== after[j] ? " → " + after[j] : ""}</strong></span>`).join("")}</div>
      <small>${T("En gras, les valeurs utilisées. La flèche indique la correction après la prédiction. Le score est une somme, pas une probabilité.", "Bold rows contribute to this score. An arrow shows the update after prediction. The sum is a score, not a probability.")}</small>`;
      back.disabled = i === 0;
      next.textContent =
        i === steps.length - 1
          ? T("Rejouer", "Replay")
          : i === training - 1
            ? T("Tester sans apprendre", "Test with fixed weights")
            : T("Message suivant", "Next message");
      if (el.open) moveTo(box);
    }
    back.onclick = () => show(pos - 1);
    next.onclick = () => show((pos + 1) % steps.length);
    show(0);
  }
  return { mount, trace };
})();
