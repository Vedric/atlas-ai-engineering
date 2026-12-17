// Three worked chapters per lesson, in reading order.
const Chapters = {
  "debutant/0": tr(
    [
      [
        "Que veut dire « urgent » pour le magasin ?",
        "Le service client trie les messages dans deux files. La première regroupe les magasins qui ne peuvent plus vendre. La seconde regroupe ceux qui peuvent continuer en attendant une réponse. On vient de définir le résultat attendu. Le ton du client et le nombre de points d’exclamation ne font pas partie de cette définition.",
        "Écris maintenant le test « contient le mot urgent ». Essaie « Devis urgent pour une deuxième caisse, la première fonctionne ». Le programme obéit parfaitement et se trompe quand même. L’écart vient du choix de l’indice. Note ces exceptions avant de compliquer la règle.",
      ],
      [
        "Comment un exemple devient un indice",
        "Fais lire vingt messages à une responsable. Pour chacun, elle vérifie si le magasin pouvait encore vendre. Ce constat devient l’étiquette, ou label. Le texte et son étiquette forment ensemble un exemple d’apprentissage supervisé. Le futur message arrivera seul, sans la réponse de la responsable.",
        "Suppose que les messages bloquants contiennent souvent « caisse ». Le modèle peut donner de l’importance à ce mot. Ajoute « Je voudrais une deuxième caisse » parmi les demandes ordinaires. Cet exemple oblige à examiner le contexte. Un modèle limité au comptage de mots aura toujours du mal avec certaines négations.",
      ],
      [
        "Qui prend la décision finale ?",
        "Prenons un score fictif de 0,62 pour une demande. Avec un seuil de 0,70, elle attend. Avec 0,60, elle passe devant. Le texte, le modèle et le score sont identiques dans les deux essais. Seule la politique de traitement a changé. Rien ici ne garantit que 62 % des cas semblables sont urgents.",
        "Pour choisir, fais fonctionner le tri en parallèle des personnes qui répondent. Note les magasins bloqués laissés en attente et les demandes ordinaires passées devant. Si un oubli coûte très cher, réserve une vérification humaine au groupe incertain. Évalue ensuite si l’équipe peut absorber ce volume.",
      ],
    ],
    [
      [
        "What does the shop mean by urgent?",
        "Picture two trays on a counter. One holds requests from shops that cannot sell anything. The other holds requests from shops that can keep trading while they wait. That defines the outcome we want. Neither tone nor exclamation marks appear in that definition.",
        "Now try a rule that looks for the word “urgent”. Try “We need an urgent quote for a second checkout. Our first one works fine.” The program follows the instruction perfectly and still gets the priority wrong. The clue is a poor proxy for the outcome. Collect these exceptions before making the rule more complex.",
      ],
      [
        "How an example turns into a clue",
        "Ask a manager to review twenty messages and check whether each shop could still trade. That finding becomes a label. A message paired with its label is a supervised training example. When the next message arrives, the manager’s answer will be missing.",
        "Suppose blocking incidents often mention “till”. A model might give that word a large weight. Include “We would like a second till” among routine requests. Examples like this give the learner a reason to consider context. A model that only counts words may still struggle with negation.",
      ],
      [
        "Who makes the final decision?",
        "Take an illustrative score of 0.62. With a cutoff of 0.70 the message waits. At 0.60 it moves to the front. Both trials use the same text, model and score. Only the handling policy has changed. We have no evidence yet that 62% of similar cases are urgent.",
        "Run the sorter alongside the support team without changing the real queue. Record blocked shops left waiting and routine requests pushed ahead. If missing an outage is costly, send uncertain cases for human review. Then check whether the team can handle that volume.",
      ],
    ],
  ),
  "debutant/1": tr(
    [
      [
        "Une ligne pour quelle décision ?",
        "Un camion contient dix colis. Le chauffeur passe deux fois devant le même point de contrôle. Combien d’observations faut-il créer ? Pour prévoir le retard de chaque colis au départ, on veut dix lignes. Pour estimer la durée du trajet du camion, on n’en veut qu’une. Le nombre de lignes dépend de la question.",
        "Écris en tête du tableau « une prévision par colis à 8 h ». Associe un identifiant à chaque envoi et vérifie son unicité après chaque rapprochement de fichiers. Si les colis difficiles génèrent plus de scans, les répéter dans le tableau leur donne involontairement davantage de poids.",
      ],
      [
        "Les deux horloges d’une donnée",
        "Un scan effectué à 7 h 58 arrive au serveur à 8 h 04. L’événement a eu lieu avant le départ mais le programme ne pouvait pas le consulter à 8 h. Garde deux heures distinctes, celle de l’événement et celle où il devient accessible au système.",
        "Reconstruis la ligne comme si tu coupais l’accès à toute mise à jour après 8 h. Une distance prévue est admissible. La distance réellement parcourue arrive trop tard. Un scan manquant reste inconnu. Lui attribuer la valeur zéro signifierait parfois « aucune distance », ce qui raconte une autre histoire.",
      ],
      [
        "Quand connaît-on vraiment la réponse ?",
        "Supposons que le contrat dise « livré au plus tard à 18 h ». Une arrivée à 18 h pile est à l’heure. Une seconde après, elle est en retard. Écrire cette convention évite que deux équipes étiquettent différemment le même colis. Précise aussi le fuseau horaire et le traitement des annulations.",
        "À 17 h, un colis sans preuve de livraison peut encore arriver à temps. L’étiqueter immédiatement en retard introduit des erreurs. Pour évaluer la journée, attends la clôture du délai et la réception des événements différés. Compte séparément les résultats encore indéterminés.",
      ],
    ],
    [
      [
        "What decision does a row represent?",
        "A van carries ten parcels and passes a checkpoint twice. How many observations do we need? To predict delays for individual parcels at dispatch, use ten rows. To estimate the van’s journey time, use one. The question determines the unit of observation.",
        "Write “one prediction per parcel at 8 am” above the table. Give each shipment an identifier and check that it stays unique after joining files. Difficult deliveries may generate more scans. Repeating those deliveries in the table would quietly give them extra weight during training.",
      ],
      [
        "The two clocks behind a feature",
        "A scan taken at 7:58 reaches the server at 8:04. The event happened before dispatch, but the program could not read it at 8. Track two times, when the event occurred and when the system could actually use it.",
        "Reconstruct the row as if access to all later updates had been cut off at 8. Planned distance qualifies. Actual distance travelled arrives too late. Leave a missing scan marked as unknown. Replacing a missing distance with zero can accidentally tell the model that the parcel had nowhere to go.",
      ],
      [
        "When is the outcome known?",
        "Suppose the contract promises delivery by 6 pm inclusive. Exactly 6 pm is on time. One second later is late. Writing down this boundary prevents two teams from assigning different labels to the same parcel. Specify the time zone and how cancellations are handled too.",
        "At 5 pm a parcel with no delivery record could still arrive on time. Calling it late now creates incorrect labels. Before scoring the day, allow for the deadline and delayed reporting. Count any unresolved outcomes separately.",
      ],
    ],
  ),
  "debutant/2": tr(
    [
      [
        "Que peut mémoriser le programme ?",
        "Photographie une facture sur une table bleue, puis recadre l’image trois fois. Les quatre fichiers portent des noms différents. Pourtant, la police, les chiffres et les petites taches sont presque identiques. Un modèle peut réussir en reconnaissant la facture, alors que tu voulais vérifier sa capacité à lire une nouvelle facture.",
        "Donne un identifiant au document original. Répartis d’abord les originaux entre les lots, puis crée les variantes utiles à l’entraînement. Applique la même logique à une conversation découpée en messages ou à un enregistrement découpé en extraits. La parenté survit au changement de format.",
      ],
      [
        "Pourquoi un deuxième lot ne suffit pas toujours",
        "Essaie deux réglages de lecture. Le premier réussit sur 16 images de validation sur 20, le second sur 17. Tu gardes le second. Le résultat de validation vient d’influencer une décision. Même sans modifier les poids sur ces images, tu as déjà utilisé une partie de l’information qu’elles contiennent.",
        "Si tu recommences avec cent réglages, un candidat peut profiter d’un hasard favorable. Note les essais, garde la même règle de comparaison et regarde quelles images changent de verdict. Un seul ticket froissé peut expliquer toute la différence entre les deux premiers candidats.",
      ],
      [
        "Quel avenir le test doit-il représenter ?",
        "Pour lire demain d’autres factures de fournisseurs connus, réserve une période future. Pour accueillir un nouveau fournisseur, garde tous les documents de certains fournisseurs hors apprentissage. Ces deux tests mesurent des capacités distinctes. Un système peut réussir le premier et échouer sur une nouvelle mise en page.",
        "Avant d’ouvrir le test final, fige le réglage, le nettoyage et la métrique. Si le résultat te conduit à retravailler le modèle, conserve ce test pour le diagnostic. Il faudra un nouvel échantillon indépendant pour estimer honnêtement la performance de la version révisée.",
      ],
    ],
    [
      [
        "What can the program memorize?",
        "Photograph an invoice on a blue table, then crop the picture three ways. All four files have different names, yet the typeface, digits and stains barely change. A model can succeed by recognizing that invoice even though your goal was to read a new one.",
        "Assign an ID to the original document. Split originals into groups before producing extra training variants. The same reasoning applies to individual messages in a conversation or clips from one recording. The underlying relationship survives a change in format.",
      ],
      [
        "Why two sets may not be enough",
        "Try two recognition settings. One reads 16 of 20 validation images correctly and the other reads 17. You keep the second. Validation has influenced a decision. Even though you never trained weights on these images, you have already used some of the information they contain.",
        "Try a hundred configurations and one may get lucky. Log the trials, keep the comparison rule fixed and inspect which images switch outcomes. A single crumpled receipt could explain the entire difference between the first two candidates.",
      ],
      [
        "Which future should the test represent?",
        "To read tomorrow’s invoices from familiar suppliers, hold out a later time period. To onboard a new supplier, keep some suppliers entirely outside training. These tests measure different abilities. A system can pass the first and fail on an unfamiliar layout.",
        "Freeze settings, preprocessing and the metric before opening the final test set. If the results lead you to revise the model, keep that set for diagnosis. You will need fresh independent examples to estimate how well the revised version performs.",
      ],
    ],
  ),
  "debutant/3": tr(
    [
      [
        "Reconstituer la situation avant de calculer",
        "Dessine deux colonnes sur une feuille, « alerte » et « silence ». Inscris en ligne ce qui s’est réellement passé, « urgent » et « ordinaire ». Chaque dossier appartient à une seule des quatre cases. C’est une matrice de confusion. Pour qu’elle ait un sens, le verdict réel doit être établi indépendamment de l’alerte.",
        "Place les quatre alertes justifiées en haut à gauche et les six fausses en dessous. Lis maintenant la première colonne de haut en bas. Sur dix interruptions de travail, quatre étaient utiles. C’est le point de vue de la personne de permanence.",
      ],
      [
        "Comment trouver ce qu’on a raté ?",
        "Tourne le regard vers la première ligne. Elle contient les quatre urgences détectées et celle qui est restée silencieuse. Cette fois le dénominateur est cinq. La même équipe peut donc subir beaucoup de fausses alertes tout en retrouvant quatre urgences sur cinq.",
        "En exploitation, on vérifie souvent les alertes plus soigneusement que le reste. Pour découvrir des oublis, examine aussi un échantillon aléatoire de dossiers silencieux ou rapproche les dossiers des incidents confirmés après coup. Si seule une fraction a été vérifiée, indique comment les cas ont été choisis avant d’extrapoler.",
      ],
      [
        "Changer le seuil sans changer de modèle",
        "Complète le tableau avec 89 dossiers ordinaires laissés tranquilles. Sur 100 décisions, 93 sont correctes. Un système toujours silencieux en réussirait 95 tout en manquant les cinq urgences. L’accuracy seule le ferait donc gagner, au détriment de la mission.",
        "Imagine qu’un seuil plus bas rattrape le dernier oubli et ajoute deux fausses alertes. Au tarif de quatre euros par interruption inutile et quinze par oubli, le coût passe de 39 à 32 euros. Cette préférence dépend des coûts choisis et de la capacité réelle de l’équipe.",
      ],
    ],
    [
      [
        "Reconstruct what happened before calculating",
        "Draw two columns labelled “alert” and “silence”. Use two rows for the real outcome, “urgent” and “routine”. Each case belongs in exactly one of the four cells. This is a confusion matrix. To make it meaningful, someone needs to establish the actual outcome independently of the alert.",
        "Put the four justified alerts in the top left cell and the six false alarms below. Read that first column from top to bottom. Four interruptions out of ten were worthwhile. This is the view from the on-call desk.",
      ],
      [
        "How do you discover what was missed?",
        "Read across the top row. It contains four detected emergencies and one silent miss. The denominator is now five. The same team can endure many false alarms and still catch four out of five emergencies.",
        "In production, alerts often receive much closer scrutiny than other cases. Audit a random sample of silent cases or reconcile requests with incidents confirmed later. If you only checked a fraction, explain how cases were selected before extrapolating.",
      ],
      [
        "Change the cutoff while keeping the model",
        "Complete the table with 89 routine requests that stayed quiet. Of 100 decisions, 93 were correct. A permanently silent system would get 95 right while missing all five emergencies. Accuracy alone would reward that system at the expense of the mission.",
        "Suppose a lower cutoff catches the remaining emergency and raises two additional false alarms. At four euros per unnecessary interruption and fifteen per miss, the cost falls from 39 to 32 euros. This preference depends on the costs you chose and how much work the team can handle.",
      ],
    ],
  ),
  "debutant/4": tr(
    [
      [
        "Du texte aux nombres",
        "Écris « La gare est ouverte » et remplace « ouverte » par « inaccessible ». Le nombre de mots reste identique. Un tokenizer peut pourtant produire davantage de fragments pour le second adjectif. Le découpage dépend du vocabulaire et des règles du tokenizer. Un espace peut même faire partie du fragment suivant.",
        "Chaque fragment reçoit un identifiant. Le modèle utilise cet identifiant pour retrouver une ligne dans une table de nombres appelée table d’embeddings. Deux identifiants voisins ne garantissent aucune proximité de sens. Ce sont les vecteurs appris et les calculs suivants qui rendent les ressemblances exploitables.",
      ],
      [
        "Pourquoi la même fin change de sens",
        "Compare « Après la tempête, la gare est… » et « Après les réparations, la gare est… ». Les derniers mots restent identiques. Les premiers changent les indices disponibles. Dans un Transformer causal, le calcul d’attention permet à la position courante de combiner des informations venues des positions accessibles, dont les précédentes.",
        "Une fenêtre de contexte impose une limite. Les instructions, les passages ajoutés et l’historique peuvent occuper une grande partie de la place disponible. Si une application supprime l’avis de fermeture pour gagner de la place, le modèle ne peut plus le relire dans cette requête.",
      ],
      [
        "Pourquoi une réponse plausible peut être fausse",
        "À chaque tour, le modèle produit un score brut, appelé logit, pour chaque prochain token possible. Une transformation appelée softmax convertit ces scores en une distribution de probabilités. Choisir le plus probable et tirer au sort dans cette distribution sont deux stratégies de décodage différentes.",
        "Essaie mentalement deux premiers choix, « ouverte » puis « fermée ». Les suites proposées vont diverger car le mot retenu fait désormais partie du contexte. Une explication convaincante peut se construire autour d’un premier choix faux. Pour informer un voyageur, vérifie l’avis daté de la gare et précise à quel moment il s’applique.",
      ],
    ],
    [
      [
        "From text to numbers",
        "Write “The station is open” and replace “open” with “inaccessible”. The word count stays the same. A tokenizer might split the second adjective into more pieces. Segmentation depends on its vocabulary and rules. A space can even belong to the following piece.",
        "Each piece gets an ID. The model uses that ID to look up a row in a table of numbers called an embedding table. Adjacent IDs need not mean anything similar. Learned vectors and subsequent computation make similarities useful.",
      ],
      [
        "Why the same ending can change meaning",
        "Compare “After the storm, the station is…” with “After repairs, the station is…”. The last words match, but the opening changes the available clues. In a causal Transformer, attention lets the current position combine information from the positions it can see, including earlier ones.",
        "A context window imposes a limit. Instructions, retrieved passages and conversation history can occupy much of that space. If an application removes a closure notice to make room, the model can no longer consult that notice in this request.",
      ],
      [
        "Why a plausible answer can be wrong",
        "At each step the model assigns a raw score, called a logit, to every possible next token. A transformation called softmax converts those scores into a probability distribution. Picking the highest probability and sampling from the distribution are two different decoding strategies.",
        "Imagine two first choices, “open” and “closed”. Their continuations diverge because the chosen word is now part of the context. A convincing explanation can grow around a mistaken first choice. Before advising a passenger, check a dated notice from the station and establish when it applies.",
      ],
    ],
  ),
  "debutant/5": tr(
    [
      [
        "Définir ce que l’on veut extraire",
        "Lis ce reçu fictif. Le sous-total est de 35 €, la TVA de 7 € et le total payé de 42 €. La demande « donne le montant » admet trois réponses défendables. Écris plutôt « relève le total payé, taxe comprise, en centimes d’euro ». Précise si les pourboires et remboursements entrent dans le calcul.",
        "Essaie maintenant un reçu déchiré où seul le sous-total reste lisible. Prévois une sortie « à vérifier » avec un montant inconnu. Renvoyer zéro créerait l’information trompeuse que le client n’a rien payé. Cette règle de traitement fait partie de la consigne.",
      ],
      [
        "Lire un objet comme un programme",
        'Dans {"amount_cents":4200,"currency":"EUR"}, les noms entre guillemets identifient les champs. Le montant est un nombre entier. La devise est une chaîne de caractères. Si tu écris "4200" avec des guillemets, le fichier reste lisible mais le programme reçoit du texte. Une addition pourrait alors échouer.',
        "Un parseur transforme le texte JSON en valeurs manipulables. Teste séparément une virgule manquante, un champ absent et un champ présent avec la valeur null. Le premier cas empêche la lecture. Les deux autres demandent de connaître les règles du contrat.",
      ],
      [
        "Séparer structure et vérification métier",
        "Imagine une file réservée aux ventes en euros. Le schéma peut imposer la présence du montant, le type entier, un minimum de zéro et la devise EUR. Pour les reçus illisibles, une autre branche du schéma permet un statut de révision et un montant nul au sens JSON.",
        "Soumets 700 centimes comme total. Le fichier respecte le format et toutes les contraintes numériques. Pour détecter l’erreur, compare le champ extrait à la ligne du total sur le reçu. Dans cet exemple sans remise, vérifie également que 3 500 et 700 donnent ensemble 4 200. Un écart mérite une revue avant toute écriture comptable.",
      ],
    ],
    [
      [
        "Define what you need to extract",
        "Read a sample receipt with a €35 subtotal, €7 tax and €42 paid. “Give me the amount” has three defensible answers. Try “Extract the total paid, including tax, in euro cents.” Specify how tips and refunds should be handled.",
        "Now tear the receipt so only the subtotal remains legible. Allow a “needs review” result with an unknown amount. Returning zero would tell the next program that the customer paid nothing. Handling missing evidence is part of the instruction.",
      ],
      [
        "Read an object like a program",
        'In {"amount_cents":4200,"currency":"EUR"}, quoted names identify fields. The amount is an integer and the currency is a string. Put quotes around "4200" and the file still parses, but the program receives text. Addition could fail.',
        "A parser converts JSON text into usable values. Test a missing comma, a missing field and a field explicitly set to null. The first breaks parsing. To handle the last two, the receiving program needs to know what the contract allows.",
      ],
      [
        "Separate structure from business checks",
        "Consider a queue dedicated to euro sales. A schema can require an integer amount, a minimum of zero and the currency EUR. A separate branch for unreadable receipts could allow a review status and a JSON null amount.",
        "Submit 700 cents as the total. The file meets the format and numeric constraints. To catch the error, compare the extracted amount with the total line on the receipt. In this example without discounts, also check that 3,500 plus 700 gives 4,200. Resolve discrepancies before posting the transaction.",
      ],
    ],
  ),
  "debutant/6": tr(
    [
      [
        "Transformer une question en deux recherches",
        "Un client demande « Puis-je renvoyer gratuitement mes chaussures achetées hier ? » La question contient deux décisions. Il faut établir le droit de retour, puis identifier qui paie le transport. Note aussi le pays, la date de réception et le type d’article. Le mot « hier » désigne ici l’achat.",
        "Cherche d’abord la rubrique sur les délais, puis celle sur les frais d’expédition. Un moteur qui privilégie la ressemblance peut remonter cinq variantes de la première rubrique. Cinq résultats pertinents peuvent donc laisser la moitié de la question ouverte.",
      ],
      [
        "Tester une phrase en cherchant un contre-exemple",
        "Lis « Tout article standard peut être retourné dans les trente jours suivant sa réception ». Imagine une boutique qui respecte cette règle et facture cinq euros de port. Elle ne contredit aucune partie de la phrase. La gratuité reste donc indémontrable avec ce seul extrait.",
        "Essaie maintenant « Les frais de retour sont offerts en France métropolitaine pour les commandes en ligne ». Cette phrase apporte une preuve sous conditions. Si le client a acheté en magasin, la règle peut être différente. Une question de clarification devient plus utile qu’une nouvelle recherche.",
      ],
      [
        "Rendre la réponse contrôlable",
        "Rédige une phrase pour chaque conclusion et attache à chacune la section utilisée, avec sa version. Le lecteur doit pouvoir rouvrir le passage sans parcourir vingt pages. Si le document est privé, le lien doit respecter les droits de la personne qui le consulte.",
        "Pour auditer une réponse, retire l’extrait cité. Quelle affirmation perd alors son fondement ? Recommence avec une ancienne version du règlement. Si la réponse ne change jamais malgré un délai différent, vérifie le passage transmis au modèle, la date de l’index et un éventuel résultat mis en cache.",
      ],
    ],
    [
      [
        "Turn one request into two searches",
        "A customer asks “Can I return the shoes I bought yesterday for free?” The question contains two decisions. Establish eligibility, then find out who pays for shipping. Record the country, delivery date and product category too. Here “yesterday” refers to the purchase.",
        "Search for the return window and then for shipping charges. A similarity search might retrieve five versions of the first section. Five relevant results can still leave half the question unanswered.",
      ],
      [
        "Test a claim with a counterexample",
        "Read “Standard items may be returned within thirty days of delivery.” Imagine a shop that follows this policy and charges five euros for postage. It contradicts nothing in the sentence. Free postage therefore remains unproven from this passage alone.",
        "Now read “Return shipping is free for online orders in mainland France.” This supplies conditional evidence. A purchase made in a shop might follow another rule. A clarifying question could be more useful than another search.",
      ],
      [
        "Make the answer auditable",
        "Write one sentence per conclusion. Attach the supporting section and its version next to each sentence. A reader should be able to reopen the passage without scanning twenty pages. Private links must respect the reader’s access rights.",
        "Remove one cited passage. Which claim loses its support? Repeat with an older policy. If the answer never changes despite a different deadline, inspect the passage sent to the model, the date of the index and any cached response.",
      ],
    ],
  ),
  "debutant/7": tr(
    [
      [
        "Donner un nom à une valeur",
        "Le portique reçoit un âge. Avec age = 18, Python associe le nom age à l’entier 18. Si la ligne suivante calcule age_suivant = age + 1, age_suivant vaut 19. Réaffecter ensuite age à 30 ne recalcule pas age_suivant. Une affectation évalue l’expression au moment où la ligne est exécutée.",
        'Dans un formulaire, tu peux recevoir "18", une chaîne de caractères. Essaie d’anticiper ce que ferait "18" + "1". La concaténation donne "181". Convertis donc le champ attendu en entier et définis ce que le programme doit faire si la valeur est vide.',
      ],
      [
        "Suivre le résultat d’une comparaison",
        "Écris les trois âges 17, 18 et 19. Évalue age >= 18 pour chaque ligne. Les résultats sont False, True et True. La borne est incluse parce que le symbole contient l’égalité. Remplace maintenant >= par >. Seul le cas central change, d’où l’intérêt de toujours tester la frontière.",
        "Transfère cette idée aux codes HTTP. Pour reconnaître un code de la famille 5xx, les deux conditions doivent tenir ensemble. Python accepte directement 500 <= status < 600. La valeur 600 satisfait la première comparaison et échoue à la seconde.",
      ],
      [
        "Vérifier le chemin réellement exécuté",
        "Imagine une première branche qui accepte tout code supérieur ou égal à 400 et une seconde, introduite par elif, qui reconnaît les 5xx. Pour 503, la première branche gagne. Le cas spécialisé est inaccessible. Réduis la première plage aux 4xx ou traite les cas particuliers en premier.",
        "Teste les valeurs 399, 400, 499, 500, 599 et 600. Écris le résultat attendu avant de lancer le programme. Dans un vrai client HTTP, traite aussi séparément l’absence de réponse, comme une expiration de délai. Une exception réseau n’a pas forcément de code à classer.",
      ],
    ],
    [
      [
        "Give a value a name",
        "At a gate, age = 18 binds the name age to the integer 18. If the next line computes next_age = age + 1, next_age is 19. Reassigning age to 30 does not recompute next_age. Assignment evaluates the expression when that line runs.",
        'A form may supply "18" as a string. Predict the result of "18" + "1". Concatenation gives "181". Convert an expected integer field and decide how to handle an empty value before making the decision.',
      ],
      [
        "Trace a comparison",
        "Write down the ages 17, 18 and 19. Evaluate age >= 18 for each row. The results are False, True and True. Equality includes the boundary. Change >= to > and only the middle case changes. That is why boundary tests matter.",
        "Apply the same reasoning to HTTP codes. A 5xx code must meet both bounds. Python accepts 500 <= status < 600 directly. The value 600 passes the first comparison but fails the second.",
      ],
      [
        "Check the path that actually runs",
        "Imagine a first branch accepting every status at least 400, then an elif branch recognizing 5xx. For 503, the first branch wins. The specialized case is unreachable. Narrow the first range to 4xx or put specific cases first.",
        "Test 399, 400, 499, 500, 599 and 600. Write down expected outcomes before running the program. A real HTTP client must also handle missing responses, including timeouts. A network exception may have no status to classify.",
      ],
    ],
  ),
  "debutant/8": tr(
    [
      [
        "Découper le travail avant de choisir la machine",
        "Pour éclaircir une photo, ajoute la même quantité à chaque pixel sans dépasser le maximum autorisé. Le nouveau pixel numéro 7 dépend uniquement de son ancienne valeur. On peut le calculer avant le pixel 2. Cette indépendance rend le travail facile à distribuer.",
        "Compare avec le calcul d’un solde bancaire après chaque transaction. Le solde suivant utilise le précédent dans la version la plus simple de l’algorithme. Paralléliser ce calcul demande de le reformuler. Commence toujours par dessiner les dépendances avant de compter les processeurs.",
      ],
      [
        "Pourquoi beaucoup de threads peuvent aider",
        "Une fonction lancée sur le GPU s’appelle un kernel. Imagine des milliers d’exécutions de la même recette sur des données différentes. Quand certaines attendent des données en mémoire, le matériel peut avancer sur d’autres groupes prêts à calculer. Le bénéfice dépend du travail disponible et des ressources occupées.",
        "Sur les GPU NVIDIA concernés par CUDA, les threads sont exécutés par groupes de 32 appelés warps. Si des threads voisins suivent des branches différentes, il peut falloir exécuter plusieurs chemins avec une partie du groupe inactive. Les équipes de quatre servent ici uniquement à apprendre l’indexation.",
      ],
      [
        "Retrouver sa place dans l’image",
        "Numérote les pixels de zéro à neuf. Avec quatre threads par bloc, le premier bloc couvre les indices 0 à 3, le suivant 4 à 7 et le dernier 8 à 11. Le bloc fournit le décalage. Le thread fournit la position locale. Avant de lire ou écrire, impose i < 10.",
        "Imagine maintenant que le kernel prenne une milliseconde et les transferts quatre millisecondes au total, sans recouvrement. Le traitement complet dure au moins cinq millisecondes. Face à un CPU qui termine en trois, cherche d’abord si plusieurs opérations peuvent garder l’image en mémoire GPU entre deux étapes.",
      ],
    ],
    [
      [
        "Split up the work before choosing hardware",
        "To brighten a photo, add the same amount to each pixel while respecting the maximum value. The new value of pixel 7 only needs its old value. You can compute it before pixel 2. Independence makes this work easy to distribute.",
        "Compare that with a running bank balance after each transaction. The simplest algorithm uses the previous balance to compute the next. Parallel work requires reformulating the calculation. Draw the dependencies before counting processors.",
      ],
      [
        "Why many threads can help",
        "A function launched on the GPU is called a kernel. Picture thousands of executions of one recipe on different data. While some are waiting for memory, hardware can work on other ready groups. The benefit depends on available work and resource use.",
        "On NVIDIA GPUs under CUDA, threads execute in groups of 32 called warps. If neighbouring threads follow different branches, several paths may need to run with part of the group inactive. Our teams of four are a small indexing exercise.",
      ],
      [
        "Find your place in the image",
        "Number the pixels from zero to nine. Four threads per block cover indices 0 to 3, then 4 to 7, then 8 to 11. The block supplies the offset. The thread supplies the local position. Check i < 10 before reading or writing.",
        "Suppose the kernel takes one millisecond and transfers add four milliseconds in total without overlap. End-to-end processing takes at least five milliseconds. If a CPU finishes in three, investigate whether a sequence of operations could keep the image in GPU memory between steps.",
      ],
    ],
  ),
  "module/0": tr(
    [
      [
        "Pourquoi le découpage détermine ce qu’on peut prouver",
        "La clause du contrat A-17 se termine en bas de page par « sauf dans les cas suivants ». La page suivante contient l’exception applicable au client. Un découpage arbitraire peut donner deux passages parfaitement lisibles et pourtant inutilisables séparément. Commence par identifier l’unité de sens, puis garde un lien vers la section parente.",
        "Construis une petite liste de questions dont la réponse traverse une frontière de page. Essaie un découpage par taille puis un découpage par titres. Pour chacun, relève si le texte complet et son exception sont récupérables ensemble. Augmenter le chevauchement peut aussi ramener plusieurs fois les mêmes lignes et épuiser la place disponible.",
      ],
      [
        "Dans quel espace compare-t-on les textes ?",
        "Imagine deux axes fictifs, résiliation et paiement. Une question proche du premier axe devrait se retrouver dans la même direction que les clauses de préavis. Les vrais embeddings apprennent des centaines de coordonnées dont chacune est rarement interprétable seule. Les deux axes servent à visualiser le calcul.",
        "Encode la requête et les passages avec des encodeurs conçus pour fonctionner ensemble. Deux vecteurs de même longueur peuvent employer des repères incompatibles. Lors d’un changement de modèle, construis un index parallèle, réencode les passages et rejoue les mêmes requêtes avant de basculer le trafic.",
      ],
      [
        "Diagnostiquer une mauvaise réponse de bout en bout",
        "Conserve la liste des passages autorisés à chaque étape. Si A-17 manque parmi les premiers candidats, vérifie l’indexation, les filtres et la recherche exacte sur l’identifiant. Si le contrat apparaît puis disparaît, inspecte le reranker et la limite de tokens. Une modification du prompt ne répare aucune de ces pertes.",
        "Imagine que l’ancienne version soit première, la version signée deuxième. Un classement par similarité exprime une proximité avec la question. Pour départager les versions, il faut une règle de validité sur la date, la signature et les avenants. Contrôle enfin que la citation soutient le délai annoncé.",
      ],
    ],
    [
      [
        "How splitting changes what you can prove",
        "Contract A-17 ends one page with “except in the following circumstances”. The next page contains the exception that applies to this customer. A fixed split can produce two readable passages that are useless in isolation. Identify a meaningful unit and retain a link to the parent section.",
        "Collect questions whose answers cross a page boundary. Compare fixed-size chunks with sections split at headings. Check whether each strategy retrieves the rule and its exception together. More overlap can also retrieve duplicate lines and consume the space available for evidence.",
      ],
      [
        "Which space do the texts share?",
        "Imagine two illustrative axes, cancellation and payment. A question near the first should point in the same direction as notice clauses. Real embeddings can have hundreds of coordinates that are rarely interpretable on their own. The two axes help visualize the computation.",
        "Use query and passage encoders designed to work together. Two vectors with the same length can use incompatible coordinate systems. When changing models, build a parallel index, re-encode the passages and replay the same queries before moving traffic.",
      ],
      [
        "Diagnose the answer end to end",
        "Keep track of authorized passages at each stage. If A-17 is absent from the initial candidates, check indexing, filters and exact identifier search. If the contract appears and then vanishes, inspect reranking and token limits. Editing the prompt cannot recover a missing passage.",
        "Suppose the older copy ranks first and the signed one second. Similarity measures how closely a passage matches the query. Choosing the governing version requires a rule for effective dates, signatures and amendments. Finally check whether the citation supports the stated deadline.",
      ],
    ],
  ),
  "module/1": tr(
    [
      [
        "Construire une réponse de référence vérifiable",
        "Deux évaluateurs peuvent accepter « un an » et « douze mois » comme formulations équivalentes. Ils peuvent pourtant diverger si le contrat parle d’une année civile. Avant de noter une réponse, relève chaque fait requis, son unité, les formulations acceptées et le passage qui permet de le vérifier.",
        "Fais annoter quelques questions séparément. Compare les désaccords avant de calculer la moyenne. S’ils portent tous sur les dates de début, précise la consigne d’annotation. Ajoute aussi des questions auxquelles le dossier ne répond pas. Pour celles-ci, la référence décrit ce que l’assistant doit reconnaître comme inconnu.",
      ],
      [
        "Décomposer une phrase qui semble correcte",
        "La réponse « Le contrat de douze mois coûte 900 € et se renouvelle sans frais » contient plusieurs affirmations. La durée peut être étayée, le prix exact mais hors taxes et la gratuité du renouvellement absente. La note dépend de la manière dont on sépare ces faits.",
        "Pour chaque affirmation, cherche une preuve, une contradiction ou une information insuffisante. Une source muette et une source contradictoire exigent des diagnostics différents. Si un modèle juge les réponses, vérifie ses décisions sur un échantillon humain, en incluant les nombres, les négations et les longues citations.",
      ],
      [
        "Comparer deux versions sans perdre les cas critiques",
        "Suppose qu’une version réponde seulement à la durée et au prix. Une autre ajoute systématiquement le préavis, parfois en l’inventant. La seconde paraît plus complète à première lecture. Pour la couverture, compte seulement les faits requis correctement restitués. Une mention fausse ne comble aucune lacune.",
        "Compare les versions sur les mêmes questions et conserve quatre groupes, celles que les deux réussissent, celles que les deux ratent et les deux groupes de désaccord. Relis d’abord les régressions sur les clauses importantes. Une moyenne globale peut progresser pendant que les décisions les plus risquées se dégradent.",
      ],
    ],
    [
      [
        "Build an auditable reference",
        "Two reviewers may accept “one year” and “twelve months” as equivalent. They may disagree if the contract specifies a calendar year. Record each required fact, its unit, acceptable wording and the supporting passage before scoring an answer.",
        "Ask reviewers to label a sample independently. Inspect disagreements before taking an average. If they all concern start dates, refine the instructions. Include questions the file cannot answer. For these, specify what the assistant should acknowledge as unknown.",
      ],
      [
        "Break down an apparently correct sentence",
        "“The twelve-month contract costs €900 and renews free of charge” contains several claims. The duration may be supported, the price correct only before tax and the free renewal undocumented. Scores depend on how you separate these facts.",
        "For each claim, look for support, contradiction or insufficient evidence. Silence and contradiction call for different investigations. If a model grades responses, compare its judgments with a human-reviewed sample that includes numbers, negations and long citations.",
      ],
      [
        "Compare versions without losing critical cases",
        "One version gives only duration and price. Another always mentions notice, sometimes inventing it. The second looks more complete. For coverage, count required facts correctly conveyed. A false mention fills no gap.",
        "Run both versions on identical questions and keep four groups, shared successes, shared failures and the two directions of disagreement. Start by reading the regressions on important clauses. Overall averages can improve while the riskiest decisions deteriorate.",
      ],
    ],
  ),
  "module/2": tr(
    [
      [
        "Choisir entre procédure et agent",
        "Pour rembourser une commande identifiée, la séquence « lire le solde, demander l’accord, exécuter, vérifier » peut être écrite à l’avance. Un workflow suffit. La demande « je crois avoir été débité deux fois » exige d’abord une enquête. Selon les observations, il faudra rechercher des commandes ou demander une précision.",
        "Définis les issues possibles avant de laisser le modèle choisir une étape. « Déjà remboursé », « refus motivé » et « transmis au support » sont des fins valides. Une limite de temps et de tours empêche une boucle de recherches identiques. Une action financière exige toujours les contrôles du service métier.",
      ],
      [
        "Dessiner le contrat de l’outil",
        "Sépare l’outil qui lit la commande de celui qui engage le remboursement. Le premier renvoie l’identifiant, la devise et le solde disponible. Le second reçoit une référence, un montant en centimes et une clé d’idempotence. Le serveur rattache l’action à une identité vérifiée et recalcule ce qui reste remboursable.",
        "Entre lecture et exécution, un autre opérateur peut déjà avoir remboursé dix euros. Si le solde affichait 35 €, la demande de 35 € est devenue invalide. Vérifie le solde au moment de l’écriture avec un contrôle de concurrence. Toute modification du montant approuvé exige un nouvel accord.",
      ],
      [
        "Reprendre après une réponse perdue",
        "Trace trois états sur une ligne de temps. La requête est envoyée, le prestataire valide le paiement, puis la connexion tombe avant l’accusé de réception. Le serveur peut avoir terminé alors que l’agent ne connaît pas le résultat. Écrire « échec » effacerait cette incertitude.",
        "Conserve la référence et consulte le statut de la même opération. Une clé d’idempotence est utile si le service la reconnaît, conserve le résultat assez longtemps et refuse sa réutilisation pour un autre contenu. Sans garantie de ce type, transfère le cas à une personne avant toute nouvelle écriture.",
      ],
    ],
    [
      [
        "Choose between a procedure and an agent",
        "For a known order, the sequence “read balance, seek approval, issue refund, verify” can be specified in advance. A workflow suffices. “I think I was charged twice” first requires investigation. Observations determine whether to look up orders or request clarification.",
        "Define acceptable endings before allowing the model to choose a step. “Already refunded”, “declined with reason” and “referred to support” are all valid outcomes. Bound time and steps to prevent repeated searches. A financial action still requires business authorization.",
      ],
      [
        "Design the tool contract",
        "Separate order lookup from issuing money. Lookup returns the ID, currency and available balance. The write tool takes a reference, an amount in cents and an idempotency key. The server binds the action to a verified identity and recomputes the refundable balance.",
        "Another operator could refund ten euros between lookup and execution. If the balance originally showed €35, a €35 request is now invalid. Enforce the balance with concurrency control when writing. Changing the approved amount requires fresh approval.",
      ],
      [
        "Recover from a lost response",
        "Draw three events on a timeline. The request leaves, the provider commits the payment and the connection drops before acknowledgement. The server may have finished while the agent still lacks a result. Recording “failed” would hide this uncertainty.",
        "Keep the reference and query the same operation. An idempotency key helps when the service recognizes it, retains results long enough and rejects reuse for different content. Without those guarantees, hand the case to a person before issuing another write.",
      ],
    ],
  ),
  "module/3": tr(
    [
      [
        "Quelle hypothèse écrit-on dans la formule ?",
        "Sur du papier quadrillé, place la distance horizontalement et la durée verticalement. Marque les points (2, 6) et (4, 10). Une droite qui part de zéro suppose qu’un trajet nul ne prend aucune minute. Or le conducteur peut consacrer deux minutes à charger le colis avant de démarrer.",
        "Autorise une durée fixe en plus du temps par kilomètre. La différence entre les deux trajets est de quatre minutes pour deux kilomètres. Cela donne deux minutes par kilomètre. Reviens au premier trajet. Sur six minutes, quatre viennent du déplacement et les deux restantes du chargement supposé.",
      ],
      [
        "Pourquoi mettre l’écart au carré ?",
        "Si une prévision arrive deux minutes trop tôt et une autre deux minutes trop tard, la moyenne des écarts signés vaut zéro. Les deux personnes ont pourtant subi une erreur. La valeur absolue compte deux minutes pour chacune. Le carré donne quatre minutes carrées à chacune.",
        "Compare deux séries d’écarts absolus, 0 et 4 puis 2 et 2. Elles ont la même moyenne de deux minutes. Leurs erreurs quadratiques moyennes (MSE) valent respectivement 8 et 4 minutes carrées. La perte quadratique pénalise davantage la première série. Vérifie que cette préférence correspond au coût réel des retards.",
      ],
      [
        "Mettre le modèle à l’épreuve",
        "Avec un poids unique de 2,5, un trajet de 6 km est annoncé en 15 minutes. Avec deux minutes fixes et deux par kilomètre, il est annoncé en 14 minutes. Les deux modèles donnent dix minutes pour 4 km. Tester seulement cette distance ne permettrait jamais de les départager.",
        "Réserve des courses courtes et longues, à des heures différentes. Classe les erreurs par distance. Si les petits trajets sont systématiquement sous-estimés, reviens à l’hypothèse du départ à zéro. Un motif stable dans les erreurs est souvent plus instructif qu’une variation minime de leur moyenne.",
      ],
    ],
    [
      [
        "What assumption does the formula encode?",
        "On graph paper put distance on the horizontal axis and duration on the vertical axis. Mark (2, 6) and (4, 10). A line through the origin assumes zero distance takes zero minutes. A driver could spend two minutes loading a parcel before moving.",
        "Allow a fixed duration in addition to travel time. The journeys differ by four minutes over two kilometres, or two minutes per kilometre. Return to the shorter journey. Four of its six minutes come from travelling, leaving two for the assumed loading time.",
      ],
      [
        "Why square the error?",
        "One prediction is two minutes early and another two minutes late. The average signed error is zero, yet both customers saw an error. Taking absolute values counts two minutes each. Squaring counts four minutes squared each.",
        "Compare absolute errors of 0 and 4 with errors of 2 and 2. Both pairs average two minutes. Their mean squared errors are 8 and 4 minutes squared respectively. Squared loss penalizes the first pair more heavily. Check whether that preference matches the actual cost of delivery errors.",
      ],
      [
        "Put the model to the test",
        "With a single weight of 2.5, a 6 km trip takes a predicted 15 minutes. With two fixed minutes plus two per kilometre, it takes 14. Both predict ten minutes for 4 km. Testing only at that distance could never distinguish them.",
        "Hold out short and long journeys at different times of day. Group errors by distance. Consistently underestimating short trips is a reason to revisit the zero-start assumption. A stable error pattern can tell you more than a tiny change in the average.",
      ],
    ],
  ),
  "module/4": tr(
    [
      [
        "Reconstruire un neurone avec deux entrées",
        "Un capteur renvoie une température normalisée de 0,8 et une vibration de 0,3. Donne-leur les poids 2 et −1 et ajoute un biais de −1. Le calcul donne 1,6 − 0,3 − 1, soit 0,3. Le signe négatif signifie ici qu’une vibration plus élevée réduit la sortie quand le reste est fixé.",
        "Applique ensuite ReLU, une fonction qui conserve les nombres positifs et remplace les nombres négatifs par zéro. Avec une température de 0,5, la somme devient −0,3 et la sortie tombe à zéro. Cette cassure va permettre au réseau de représenter des changements de régime.",
      ],
      [
        "Pourquoi empiler des transformations ?",
        "Une première opération double une valeur et ajoute un. Une seconde triple le résultat et retranche deux. Développe le calcul. Trois fois la quantité 2x + 1, moins deux, donne 6x + 1. On pourrait obtenir le même résultat avec une seule opération affine.",
        "Intercale maintenant ReLU entre ces opérations. Pour x inférieur à −0,5, la première sortie est ramenée à zéro et la réponse finale reste à −2. Au-dessus, la sortie croît avec x. Plusieurs neurones peuvent placer ces changements de pente à différents endroits. C’est une raison concrète d’utiliser des activations non linéaires.",
      ],
      [
        "Distinguer calcul du gradient et mise à jour",
        "Reprends une sortie égale à deux fois le poids et une cible de six. À partir du poids 1, essaie 1,01. La perte passe de 16 à 15,8404. La différence divisée par 0,01 donne −15,96, très proche de la dérivée exacte −16. Cette vérification numérique permet de repérer une erreur de signe.",
        "La rétropropagation calcule les dérivées en remontant les opérations. L’optimiseur décide ensuite du déplacement. Vérifie les deux étapes indépendamment. Un gradient correct peut mener à une perte plus grande si le pas fait traverser le minimum et conduit trop loin de l’autre côté.",
      ],
    ],
    [
      [
        "Build a neuron from two inputs",
        "A sensor reports normalized temperature of 0.8 and vibration of 0.3. Give them weights 2 and −1 and add a bias of −1. The sum is 1.6 − 0.3 − 1, or 0.3. Here, increasing vibration reduces the sum with everything else fixed.",
        "Apply ReLU, which keeps positive values and replaces negative values with zero. At a temperature of 0.5 the sum becomes −0.3 and the output falls to zero. This bend allows a network to represent different regimes.",
      ],
      [
        "Why stack transformations?",
        "First double an input and add one. Then triple that result and subtract two. Expanding three times the quantity 2x + 1 minus two gives 6x + 1. A single affine operation could do the same work.",
        "Insert ReLU between the operations. Below x = −0.5 the intermediate output becomes zero and the result stays at −2. Above that boundary the output increases with x. Different neurons can place bends at different positions. This is a concrete reason to use nonlinear activations.",
      ],
      [
        "Separate the gradient from the update",
        "Return to an output twice the weight and a target of six. Starting at weight 1, try 1.01. Loss drops from 16 to 15.8404. Divide the difference by 0.01 to get −15.96, close to the exact derivative of −16. This numerical check can reveal a sign error.",
        "Backpropagation computes derivatives by working back through operations. The optimizer then chooses a move. Check both stages separately. Even an accurate gradient can lead to higher loss if the step crosses the minimum and travels too far beyond it.",
      ],
    ],
  ),
  "module/5": tr(
    [
      [
        "Décider si un entraînement en vaut la peine",
        "Un modèle produit des comptes rendus dont les titres changent à chaque appel. Prépare dix exemples difficiles et essaie une consigne précise, puis un exemple du format attendu, puis une sortie structurée. Compte le nombre de titres corrects et les décisions oubliées. Cette petite expérience aide à localiser le problème.",
        "Si les titres deviennent corrects mais que le nom du responsable manque dans les notes d’origine, un entraînement supplémentaire risque surtout d’encourager des suppositions. Prévois un champ inconnu ou récupère une source fiable. Réserve l’adaptation à un comportement répétitif que tu peux illustrer et mesurer.",
      ],
      [
        "Que reste-t-il du modèle de départ ?",
        "Imagine une transformation qui convertit huit valeurs en huit autres. Gèle ses coefficients. Fais circuler la même entrée dans une petite branche parallèle et additionne sa correction à la sortie initiale. En annulant cette correction, on retrouve le calcul de départ dans cet exemple.",
        "Durant l’entraînement, le calcul traverse encore le réseau de base. Geler les poids réduit les paramètres dont on conserve les gradients et les états d’optimisation. Les poids eux-mêmes, certaines activations et les buffers de calcul occupent toujours de la mémoire. Mesure le pic sur la longueur de séquence prévue.",
      ],
      [
        "Comprendre le rôle du rang",
        "Fais passer huit coordonnées par un espace intermédiaire de deux dimensions. La correction linéaire ne pourra combiner que deux directions de sortie indépendantes au maximum. Cette contrainte explique le mot « rang » dans Low-Rank Adaptation. Le modèle complet garde ses autres directions grâce au chemin de base.",
        "Compare deux rangs avec les mêmes données, les mêmes couches ciblées et un budget documenté. Vérifie le respect du format et les erreurs factuelles sur des réunions inédites. Archive ensemble la révision du modèle de base, le tokenizer et l’adaptateur. Charger la mauvaise base change la transformation que l’adaptateur devait corriger.",
      ],
    ],
    [
      [
        "Decide whether training is worth it",
        "A model writes minutes with different headings every time. Collect ten challenging examples. Try explicit instructions, a sample output and then a structured response. Count correct headings and omitted decisions. This small experiment helps locate the problem.",
        "If headings improve but the owner’s name was missing from the notes, additional training may encourage guessing. Allow an unknown value or retrieve a trustworthy source. Consider adaptation for a repeated behaviour you can demonstrate and measure.",
      ],
      [
        "What remains of the original model?",
        "Imagine a transformation from eight numbers to eight outputs. Freeze its coefficients. Pass the same input through a small parallel branch and add its correction to the original output. Setting this correction to zero recovers the original calculation in this example.",
        "Training still involves the base network. Freezing weights reduces the parameters requiring gradients and optimizer state. The weights themselves, some activations and working buffers still occupy memory. Measure peak usage at the intended sequence length.",
      ],
      [
        "Understand the role of rank",
        "Pass eight coordinates through an intermediate space of dimension two. The linear correction can combine at most two independent output directions. This constraint explains “rank” in Low-Rank Adaptation. The base path retains the model’s other directions.",
        "Compare ranks with the same data, targeted layers and a documented budget. Check formatting and factual errors on unseen meetings. Store the base revision, tokenizer and adapter together. Loading a different base changes the transformation the adapter was trained to correct.",
      ],
    ],
  ),
  "module/6": tr(
    [
      [
        "Quelle quantité de texte le modèle reçoit-il ?",
        "Un utilisateur envoie « Et demain ? ». L’application peut ajouter l’historique de la conversation, des consignes et les horaires de plusieurs magasins. Les quelques caractères visibles peuvent ainsi déclencher le traitement de milliers de tokens. Mesure la taille de l’entrée après assemblage, avec le tokenizer du modèle servi.",
        "Prépare deux requêtes identiques côté utilisateur. Ajoute un long document à une seule. Fixe la longueur de sortie pour comparer les délais. Conserve les mesures par tranche de longueur, car la moyenne de tous les prompts confond les changements de trafic et les ralentissements du moteur.",
      ],
      [
        "Ce qui se passe avant le premier mot",
        "Le serveur analyse le prompt et construit les représentations utiles pour prédire la suite. Lors du prefill, tous les tokens d’entrée sont connus. Un décodeur causal peut traiter de nombreuses positions en parallèle tout en empêchant une position de consulter le futur. Il conserve notamment les clés et valeurs utiles aux étapes suivantes.",
        "Pose des repères temporels à la réception, à la sortie de file, au début du calcul et au premier contenu visible. Distingue un événement réseau vide du premier morceau affichable. Si le serveur commence à répondre rapidement mais que le navigateur attend, examine la mise en tampon des intermédiaires.",
      ],
      [
        "Lire la cadence sans masquer les pauses",
        "Une fois le premier token choisi, le décodage autorégressif classique l’utilise pour calculer le suivant. L’application peut regrouper plusieurs tokens dans un seul envoi. Compter les messages reçus sur une connexion SSE donne alors une cadence de livraison différente de celle du moteur.",
        "Imagine dix intervalles de 50 ms, puis une seconde réponse avec neuf intervalles de 10 ms et un de 410 ms. Les deux moyennes valent 50 ms. Seule la deuxième réponse semble se figer. Relève aussi les longues pauses et la durée totale sur les réponses terminées.",
      ],
    ],
    [
      [
        "How much text reaches the model?",
        "A user writes “What about tomorrow?” The application may append chat history, instructions and opening hours for several shops. A handful of visible characters can mean thousands of tokens to process. Count the assembled input with the tokenizer of the model being served.",
        "Prepare two identical user questions. Attach a long document to one. Fix the output length for the timing comparison. Keep separate figures by input length, since averaging all prompts mixes shifts in traffic with changes in engine speed.",
      ],
      [
        "What happens before the first word?",
        "The server processes the prompt and constructs representations for predicting what comes next. All input tokens are known during prefill. A causal decoder can process many positions in parallel while masking future positions from each one. It retains keys and values for subsequent steps.",
        "Record receipt, queue exit, computation start and first visible content. Distinguish an empty network event from the first displayable text. If the server responds quickly while the browser waits, investigate buffering along the path.",
      ],
      [
        "Measure cadence without hiding stalls",
        "After selecting a first token, conventional autoregressive decoding uses it to compute the next. The application can group several tokens in one transmission. Counting messages on a server-sent events connection then measures delivery cadence rather than engine throughput.",
        "Compare ten gaps of 50 ms with nine gaps of 10 ms and one of 410 ms. Both average 50 ms. Only the second response appears to freeze. Track long gaps and end-to-end duration for completed responses too.",
      ],
    ],
  ),
  "module/7": tr(
    [
      [
        "Qui agit au nom de qui ?",
        "Alice ouvre un dossier depuis un assistant. Le service possède sa propre identité technique pour communiquer avec le stockage. Si le stockage connaît seulement cette identité, les requêtes d’Alice et de Bob peuvent lui paraître identiques. Il faut conserver l’identité du demandeur et le périmètre autorisé tout au long du parcours.",
        "Dessine le navigateur, le service applicatif et le stockage. À chaque passage, indique quelle identité est vérifiée et qui fournit le périmètre. Une phrase comme « je suis administrateur » dans le texte de la demande ne constitue aucune preuve d’identité.",
      ],
      [
        "Décomposer une permission en questions précises",
        "Note séparément le sujet, l’action, la ressource et les conditions. Alice peut consulter le dossier 42 pendant son affectation au projet. Changer « consulter » en « exporter », remplacer 42 par 43 ou attendre la fin de l’affectation crée trois décisions distinctes. Une autorisation globale intitulée « utiliser l’assistant » ne les résout pas.",
        "Construis une table de tests à partir d’un cas valide. Modifie un seul attribut par ligne, puis vérifie le verdict attendu. Ajoute la situation où l’attribut de projet manque. Pour un dossier confidentiel, refuse l’accès tant que le périmètre ne peut pas être établi.",
      ],
      [
        "Où placer le contrôle décisif ?",
        "Une réponse générée peut proposer un outil. Intercepte cette proposition avant l’appel, valide les arguments puis demande au service responsable de contrôler l’action au moment de l’exécuter. Entre la préparation et l’exécution, une autorisation peut avoir expiré. La vérification finale ferme cet intervalle autant que le mécanisme de stockage le permet.",
        "Examine aussi les chemins indirects, comme les caches et les liens de téléchargement. Une réponse conservée pour un groupe peut devenir visible à un autre si la clé ignore le périmètre. Journalise la décision et la version de la politique avec des identifiants adaptés, en minimisant les données personnelles.",
      ],
    ],
    [
      [
        "Who acts on whose behalf?",
        "Alice opens a record through an assistant. The service uses its own technical identity to talk to storage. If storage knows only that identity, Alice’s and Bob’s requests may look identical. Preserve the requester’s identity and authorized scope throughout the operation.",
        "Draw the browser, application service and storage. At every boundary identify which identity is verified and who supplies the scope. A sentence such as “I am an administrator” in a request provides no proof of identity.",
      ],
      [
        "Break permission down into precise questions",
        "Write down the subject, action, resource and conditions. Alice may read record 42 during her assignment. Change “read” to “export”, replace 42 with 43 or wait until the assignment ends. Each change requires a separate decision. A general permission to use the assistant settles none of them.",
        "Build a test table starting with one valid case. Change one attribute per row and verify the expected decision. Add a missing project attribute. For confidential records, deny access until the scope is established.",
      ],
      [
        "Where does the decisive check belong?",
        "Generated text can propose a tool. Intercept that proposal, validate arguments and have the responsible service check the action at execution time. Permissions may expire between planning and execution. Make authorization and enforcement as close to one operation as the storage layer allows.",
        "Check indirect paths such as caches and download links. A cached answer for one group can reach another if its key ignores scope. Record the decision and policy version using appropriate identifiers while minimizing personal data.",
      ],
    ],
  ),
  "module/8": tr(
    [
      [
        "Partir du résultat attendu par le client",
        "Un site de support peut compter les réponses HTTP, les réponses affichées et les problèmes résolus. Ces compteurs ne mesurent pas la même chose. Si le navigateur ferme la connexion après réception des en-têtes, le serveur peut déjà avoir enregistré un succès. Le client reste sans solution.",
        "Choisis une unité, par exemple une demande initiale avec toutes ses tentatives. Une requête relancée trois fois reste une seule demande côté client. Garde des mesures séparées pour les tentatives techniques et le résultat final. Sinon une hausse des retries peut ressembler à une hausse de l’activité métier.",
      ],
      [
        "Retrouver la requête derrière la courbe",
        "Le tableau de bord montre une hausse des réponses lentes après une nouvelle indexation. Sélectionne une trace lente et une trace ordinaire de même version, avec une taille de prompt comparable. Aligne les étapes de recherche, de reclassement, d’attente et de génération. Quelle durée a réellement changé ?",
        "Si la recherche semble plus lente, compare aussi le nombre de candidats et les tentatives. Une durée cumulée de trois appels courts peut ressembler à un seul appel lent. Conserve les identifiants uniques dans les traces. Leur utilisation comme étiquettes de métriques créerait trop de séries distinctes.",
      ],
      [
        "Vérifier que l’amélioration profite à quelqu’un",
        "Une réduction de la longueur des prompts accélère le service. Pour savoir si elle est utile, rejoue des questions nécessitant une exception en fin de document. Compare la présence de la preuve avant et après raccourcissement, puis la justesse des réponses. Le gain de vitesse peut avoir déplacé le problème.",
        "Sur un échantillon de production autorisé, sépare les langues, les types de demandes et les versions. Documente la proportion réellement évaluée. Si les utilisateurs mécontents donnent plus souvent leur avis, le taux de satisfaction parmi les votants ne représente pas nécessairement celui de l’ensemble des utilisateurs.",
      ],
    ],
    [
      [
        "Start with what the customer needs",
        "A support site can count HTTP responses, displayed answers and solved problems. Each answers a different question. If the browser disconnects just after the headers arrive, the server may already have recorded success. The customer still has no solution.",
        "Choose a unit such as one original request including all its attempts. Three retries still belong to one customer request. Measure technical attempts separately from the final outcome. Otherwise an increase in retries can look like growing customer demand.",
      ],
      [
        "Find a request behind the chart",
        "The dashboard shows more slow replies after a reindex. Pick one slow trace and one ordinary trace from the same version with similar prompt lengths. Line up retrieval, reranking, waiting and generation. Which duration actually changed?",
        "If retrieval looks slower, also compare candidate counts and attempts. Three short calls can add up to what looks like one slow call. Keep unique request IDs in traces. Using each ID as a metric label would create too many separate series.",
      ],
      [
        "Check whether the change actually helps",
        "Shorter prompts speed up the service. Replay questions that need an exception near the end of a document. Compare whether the evidence survives shortening, then check answer correctness. A speed improvement may have shifted the problem elsewhere.",
        "On an approved production sample, separate languages, request types and versions. Report what fraction was actually assessed. If dissatisfied users are more likely to leave feedback, satisfaction among voters may be unrepresentative of the whole population.",
      ],
    ],
  ),
  "expert/0": tr(
    [
      [
        "La charge prévue et la charge réellement émise",
        "Demande à dix utilisateurs virtuels d’attendre la réponse avant d’envoyer la requête suivante. Sans temps de réflexion, si chaque cycle prend une seconde, ils produisent environ dix demandes par seconde. Quand le cycle passe à deux secondes, ils n’en produisent plus que cinq. Le ralentissement réduit la pression exercée par le test lui-même.",
        "Essaie ensuite un scénario qui programme dix départs par seconde indépendamment des réponses. C’est un modèle ouvert. Compare le nombre de départs prévus, réellement émis et admis. Un générateur à court de ressources peut manquer des départs et faire croire que le serveur tient la charge.",
      ],
      [
        "Choisir une unité qui ne cache pas le travail",
        "Deux services terminent chacun vingt requêtes par seconde. Le premier génère cinquante tokens par réponse, le second cinq cents. Cela représente respectivement mille et dix mille tokens de sortie par seconde si les tailles sont constantes. La préparation des entrées ajoute encore du travail.",
        "Construis un lot de test avec les longueurs de prompts, les longueurs de sorties et les proportions de streaming réellement visées. Conserve une phase de chauffe distincte. Trace simultanément les réponses terminées, les abandons et le délai avant le premier token. Un débit élevé peut coexister avec une mauvaise expérience.",
      ],
      [
        "Mesurer la dette créée par une pointe",
        "Observe un guichet pendant dix secondes. Il accepte 120 demandes par seconde et en termine 100. Sans abandon, il accumule 200 demandes supplémentaires. Si les arrivées retombent à 100, cette accumulation reste en place. Il faut une capacité de sortie strictement supérieure aux arrivées pour la résorber.",
        "Mesure la reprise après la pointe, y compris les délais des demandes déjà présentes. Pour tester une limite d’admission, compare le nombre de refus explicites au nombre de requêtes qui auraient expiré après avoir consommé du calcul. Une file bornée rend ce compromis observable.",
      ],
    ],
    [
      [
        "Scheduled load and actual arrivals",
        "Ask ten virtual users to wait for each response before sending another request. With no think time and a one-second cycle, they produce roughly ten requests per second. When the cycle takes two seconds they produce only five. The slowdown itself reduces pressure on the service.",
        "Next, schedule ten starts per second independently of responses. This is an open model. Compare scheduled, sent and admitted requests. A saturated load generator can miss scheduled starts and make the service appear to handle traffic that never arrived.",
      ],
      [
        "Choose a unit that reflects the work",
        "Two services each finish twenty requests per second. One generates fifty tokens per answer, the other five hundred. At fixed lengths, that is one thousand versus ten thousand output tokens per second. Processing the inputs adds more work.",
        "Build a workload with the target mix of prompt lengths, output lengths and streamed responses. Separate warm-up from measurement. Plot completed responses, cancellations and time to first token together. High throughput can coexist with poor responsiveness.",
      ],
      [
        "Measure the backlog created by a burst",
        "Watch a service for ten seconds. It admits 120 requests per second and completes 100. With no cancellations it accumulates 200 extra requests. If arrivals fall to 100, the backlog remains. Completions must exceed arrivals for the backlog to shrink.",
        "Measure recovery after the burst, including delays for requests already present. To test admission limits, compare explicit rejections with requests that would have timed out after consuming computation. A bounded queue makes that trade-off observable.",
      ],
    ],
  ),
  "expert/1": tr(
    [
      [
        "Passer d’une conversation à des positions en mémoire",
        "Reprends l’étagère. Deux dossiers occupent ensemble six places. Si le premier en prend cinq, le second ne peut en prendre qu’une. Sur le GPU, une requête avec un long historique peut consommer autant de cache que plusieurs conversations courtes. Le nombre de connexions ouvertes donne donc peu d’information à lui seul.",
        "Une requête conserve 1 024 positions et une autre 3 072. Sans partage de préfixe et à format identique, la paire représente autant de données KV brutes qu’une seule séquence de 4 096 positions. Si chaque réponse continue pendant 100 tokens, il faudra compter 200 positions supplémentaires au total.",
      ],
      [
        "Pourquoi conserver deux vecteurs par tête KV ?",
        "Imagine un répertoire. Une clé permet d’estimer à quel point une entrée correspond à la recherche courante. Une valeur porte les informations à combiner. Si deux positions obtiennent des poids d’attention de 0,75 et 0,25 et des valeurs scalaires de 8 et 4, leur contribution pondérée vaut 7.",
        "Dans le modèle, ces valeurs sont des vecteurs. Le mélange se fait coordonnée par coordonnée. À la prochaine étape, la requête change et les poids d’attention sont recalculés. En attention causale classique, les anciennes clés et valeurs restent utilisables. Le cache évite de refaire leurs projections, mais leur lecture demande toujours de la bande passante.",
      ],
      [
        "Distinguer occupation logique et mémoire réservée",
        "Suppose une allocation par blocs de seize positions. Une séquence de dix-sept positions exige deux blocs, donc une capacité de trente-deux positions. Quinze sont encore libres dans le dernier bloc. Deux séquences indépendantes de dix-sept positions nécessitent quatre blocs, même si trente-quatre positions tiendraient arithmétiquement dans trois.",
        "Avant de fixer la concurrence, mesure les pics pendant le prefill et le décodage. Observe aussi les blocs disponibles, les préemptions et la longueur des sorties. Une enveloppe qui tient au premier token peut déborder au dernier. La limite utile dépend de la politique de réservation, des préfixes partagés et des autres allocations du moteur.",
      ],
    ],
    [
      [
        "From a conversation to memory positions",
        "Think back to the shelf. Two folders occupy six slots. When the first needs five, only one remains for the second. On a GPU, a request with long history may consume as much cache as several short conversations. Open connections alone tell you little.",
        "One request retains 1,024 positions and another retains 3,072. With identical layouts and no shared prefix, the pair needs the same raw KV storage as one sequence of 4,096 positions. If each reply grows by 100 tokens, budget 200 additional positions overall.",
      ],
      [
        "Why store two vectors per KV head?",
        "Think of a directory. A key helps estimate how well an entry matches the current query. A value carries the information to combine. If two positions receive attention weights of 0.75 and 0.25 with scalar values of 8 and 4, their weighted combination is 7.",
        "Real values are vectors, mixed one coordinate at a time. At the next step the query changes and attention weights are recomputed. In conventional causal attention earlier keys and values remain usable. Caching avoids repeating their projections, though reading them still consumes bandwidth.",
      ],
      [
        "Logical occupancy versus reserved memory",
        "Suppose allocation uses blocks of sixteen positions. Seventeen positions require two blocks with room for thirty-two. Fifteen slots in the last block remain unused. Two independent sequences of seventeen positions need four blocks, even though thirty-four positions could mathematically fit in three.",
        "Before setting concurrency, measure peaks during prefill and decoding. Track free blocks, preemptions and output lengths. A budget that fits the first token may overflow by the last. Reservation policy, prefix sharing and other engine allocations all affect the practical limit.",
      ],
    ],
  ),
  "expert/2": tr(
    [
      [
        "Choisir le bon plafond de calcul",
        "Une multiplication de matrices de dimensions m × k et k × n produit m × n résultats. Chaque résultat additionne k produits. Si tu comptes séparément multiplication et addition, l’ordre de grandeur est de deux fois m × n × k opérations. Précise la convention utilisée pour les opérations fusionnées.",
        "Compare ce volume au débit théorique correspondant au type de données et aux unités réellement exploitables. Un pic annoncé avec parcimonie structurée suppose une organisation particulière des poids. Employer ce chiffre pour un calcul dense ordinaire rendrait la comparaison trompeuse.",
      ],
      [
        "Compter les octets qui traversent la bonne frontière",
        "Deux kernels effectuent le même calcul. Le premier relit quatre fois le même bloc depuis la mémoire du GPU. Le second le conserve dans une mémoire plus proche des unités de calcul. Leur nombre d’opérations reste identique mais leur trafic vers la mémoire principale diffère.",
        "Choisis une frontière, par exemple entre la mémoire à haute bande passante et les caches. Additionne lectures et écritures mesurées à cette frontière. Diviser la taille théorique des tenseurs par le débit maximal donne une estimation optimiste lorsque les données sont relues. Un profileur aide à quantifier ces écarts.",
      ],
      [
        "Lire le coude du modèle Roofline",
        "Sur le graphique, place l’intensité arithmétique horizontalement et le débit de calcul verticalement. La limite mémoire monte avec l’intensité. La limite de calcul reste horizontale. Leur intersection indique le nombre d’opérations par octet nécessaire pour que le pic de calcul devienne théoriquement accessible.",
        "Pour une intensité de 30 opérations par octet, diviser le trafic par deux à travail égal porte l’intensité à 60. Si le coude est à 60, tu viens de le rejoindre. Un kernel très en dessous des deux limites mérite aussi une analyse des dépendances, de l’occupation et des lancements.",
      ],
    ],
    [
      [
        "Choose the right compute ceiling",
        "Multiplying matrices of shapes m × k and k × n produces m × n results. Each sums k products. Counting multiplies and adds separately gives roughly twice m × n × k operations. State how fused operations are counted.",
        "Compare that workload with theoretical throughput for the relevant data type and execution units. A peak quoted for structured sparsity assumes a particular pattern in the weights. Using it for ordinary dense computation would distort the comparison.",
      ],
      [
        "Count bytes crossing the right boundary",
        "Two kernels do the same arithmetic. One reads a block four times from device memory. The other retains it closer to the computing units. Their operation counts match, but their traffic to main memory differs.",
        "Choose a boundary, for example between high-bandwidth memory and the caches. Add reads and writes measured at that boundary. Dividing theoretical tensor size by peak bandwidth gives an optimistic estimate when data is fetched repeatedly. Use a profiler to quantify the discrepancy.",
      ],
      [
        "Read the Roofline ridge point",
        "Plot arithmetic intensity horizontally and compute throughput vertically. The memory ceiling rises with intensity. The compute ceiling stays horizontal. Their intersection tells you how many operations per byte are needed for peak compute to become theoretically reachable.",
        "At 30 operations per byte, halving traffic for unchanged work raises intensity to 60. If the ridge lies at 60, you have just reached it. A kernel far below both ceilings also warrants investigation of dependencies, occupancy and launch overhead.",
      ],
    ],
  ),
  "expert/3": tr(
    [
      [
        "Reconstituer la vie de chaque demande",
        "Trois clients arrivent à 0, 4 et 8 ms. Le premier attend déjà huit millisecondes quand le troisième se présente. Inscris une ligne par client avec son arrivée, le moment où le scheduler le sélectionne, le début du calcul et la fin. Les trois dernières colonnes peuvent être identiques pour un batch fixe.",
        "Si tu démarres le chronomètre au lancement du kernel, tu effaces toutes les différences d’attente. Mesure au moins la durée côté client et la décomposition côté serveur. Un délai avant admission ou une file en amont peut expliquer l’écart entre les deux.",
      ],
      [
        "Quand arrêter d’attendre ?",
        "Un scheduler simplifié lance le lot dès qu’il contient quatre demandes compatibles ou que la plus ancienne a attendu dix millisecondes. Avec les trois arrivées précédentes, le délai expire le premier. Si une quatrième requête compatible arrive à 9 ms et que le GPU est libre, le lot peut partir une milliseconde plus tôt.",
        "Compare un trafic dense avec une période creuse. Sous forte charge, les lots peuvent se remplir presque immédiatement. À faible trafic, une longue fenêtre risque surtout d’ajouter de l’attente. Pour les entrées de tailles variables, mesure aussi le travail perdu à compléter artificiellement les séquences courtes.",
      ],
      [
        "Passer du batch fixe au service continu",
        "Deux utilisateurs commencent ensemble. Le premier attend un seul mot, le second un long résumé. Un lot qui garde sa composition jusqu’à la fin peut laisser une place inutilisée après la réponse courte. En continuous batching, le moteur réévalue les séquences actives entre des étapes de génération.",
        "Une place libérée ne garantit pourtant pas l’admission immédiate d’un long prompt. Le scheduler tient aussi compte du budget de tokens et de la mémoire disponible. Rejoue un mélange de demandes courtes et longues et relève la cadence des réponses déjà en cours quand une nouvelle entrée volumineuse arrive.",
      ],
    ],
    [
      [
        "Reconstruct each request’s timeline",
        "Three clients arrive at 0, 4 and 8 ms. The first has already waited eight milliseconds when the third appears. Write one row per client with arrival, scheduler selection, compute start and completion. The last three columns can be identical for a fixed batch.",
        "Starting the clock at kernel launch hides the differences in waiting time. Measure client duration alongside a server-side breakdown. Admission delays or an upstream queue may account for the difference between the two.",
      ],
      [
        "When should the scheduler stop waiting?",
        "A simplified scheduler launches after four compatible requests arrive or the oldest has waited ten milliseconds. With the three arrivals above, the timer wins. A compatible fourth request at 9 ms could start the batch a millisecond earlier if the GPU is free.",
        "Compare busy and quiet periods. Under heavy load batches can fill almost immediately. With sparse traffic a long window may mostly add delay. For variable input lengths, also measure wasted computation from padding shorter sequences.",
      ],
      [
        "From fixed batches to continuous serving",
        "Two users start together. One wants a single word, the other a long summary. A batch that keeps its membership until the end can leave a slot idle after the short reply. Continuous batching lets the engine reconsider active sequences between generation steps.",
        "A free slot does not guarantee immediate admission of a long prompt. Token budgets and memory matter too. Replay a mix of short and long requests and monitor the cadence of ongoing replies as a large new input arrives.",
      ],
    ],
  ),
  "expert/4": tr(
    [
      [
        "Reconstruire une demande qui traverse plusieurs services",
        "Un navigateur envoie une question. L’API appelle un moteur de recherche et un service de profil, puis transmet le tout au modèle. Un identifiant de trace commun relie les opérations. Chaque service doit propager le contexte aux appels sortants pour que le suivant puisse rattacher son travail au bon ensemble.",
        "Si le moteur de recherche apparaît dans une autre trace, vérifie d’abord la propagation à travers la passerelle ou la file de messages. Une branche absente peut aussi provenir de l’échantillonnage ou d’un défaut d’instrumentation. Ne transforme jamais un trou de mesure en durée nulle.",
      ],
      [
        "Mesurer ce qu’un span contient déjà",
        "Un span parent dure 500 ms. À l’intérieur, deux enfants s’exécutent respectivement de 50 à 300 ms et de 200 à 400 ms. Leurs durées s’additionnent à 450 ms. Pourtant, ils couvrent ensemble 350 ms de temps écoulé parce qu’ils partagent 100 ms.",
        "Il reste donc 150 ms du parent hors des intervalles enfants observés. Cela peut correspondre à une sérialisation, une attente ou une opération non instrumentée. Ce calcul ne donne pas directement le temps CPU. Examine les événements et les mesures de ressources avant d’attribuer cette durée.",
      ],
      [
        "Trouver l’optimisation qui raccourcit la trace",
        "Colorie uniquement les opérations dont la fin conditionne directement la suite. Lorsque deux branches démarrent ensemble et doivent toutes deux finir, la dernière fixe le départ de l’étape commune. Une tâche de journalisation lancée en arrière-plan après la réponse ne contribue pas au délai perçu.",
        "Après chaque amélioration, redessine le chemin critique. Raccourcir la branche de 300 à 150 ms laisse celle de 200 ms prendre le relais. Confronte cette prédiction à plusieurs traces comparables. Additionner les p95 de services indépendants ne reconstitue pas le p95 vécu sur les requêtes complètes.",
      ],
    ],
    [
      [
        "Reconstruct a request across services",
        "A browser sends a question. The API calls a search engine and a profile service, then sends their results to a model. A shared trace ID links the operations. Each service needs to propagate context to outgoing calls so the next service can attach its work correctly.",
        "If search appears in another trace, first check propagation through the gateway or message queue. Missing branches can also reflect sampling or instrumentation gaps. Never treat missing telemetry as zero duration.",
      ],
      [
        "What does the parent span already include?",
        "A parent span lasts 500 ms. Two children run from 50 to 300 ms and from 200 to 400 ms. Their durations add to 450 ms, yet together they cover 350 ms of elapsed time because they overlap for 100 ms.",
        "That leaves 150 ms outside observed child intervals. It might reflect serialization, waiting or missing instrumentation. The calculation does not directly measure CPU time. Inspect events and resource measurements before assigning a cause.",
      ],
      [
        "Find the change that shortens the trace",
        "Highlight the operations whose completion gates subsequent work. When two branches start together and both must finish, the later one determines the next start. Background logging after the response contributes nothing to the delay the caller experienced.",
        "Redraw the critical path after each improvement. Reducing the 300 ms branch to 150 ms makes the 200 ms branch decisive. Compare your prediction with several similar traces. Adding service-level p95s does not reconstruct the p95 experienced across complete requests.",
      ],
    ],
  ),
  "expert/5": tr(
    [
      [
        "Quel texte accepte-t-on comme référence ?",
        "Écoute « rendez-vous à huit heures ». Une personne tape « rendez-vous à 8 h » et une autre écrit les mots en toutes lettres. Un évaluateur qui compare les unités séparées par des espaces peut compter plusieurs différences malgré un sens identique. Décide du traitement des nombres, des traits d’union et de la ponctuation avant la mesure.",
        "Conserve le texte original et une copie normalisée selon une règle commune aux deux versions. Vérifie manuellement un échantillon de références. Une erreur de transcription humaine peut faire paraître fautive une prédiction exacte. Documente la convention retenue pour les hésitations et les passages inaudibles.",
      ],
      [
        "Pourquoi aligner avant de compter ?",
        "Compare « le train arrive demain » avec « le train bleu arrive demain ». Une comparaison mot à mot à position fixe ferait diverger toute la fin. L’alignement insère un espace de travail en face de « bleu » et retrouve immédiatement « arrive » puis « demain ». Une seule insertion explique tout l’écart.",
        "Pour des phrases plus longues, un algorithme de programmation dynamique compare les préfixes des deux textes. Il choisit le coût minimal entre insertion, suppression et substitution, avec coût nul en cas d’égalité. Plusieurs alignements peuvent atteindre le même minimum et répartir les types d’erreurs différemment.",
      ],
      [
        "Passer du score global au risque métier",
        "Un enregistrement de deux mots contient une erreur. Un autre de 98 mots en contient une aussi. La moyenne simple de leurs taux donne environ 25,5 %. Le WER du corpus additionne les deux erreurs et les cent mots de référence, soit 2 %. Les longues séquences pèsent davantage dans ce dernier calcul.",
        "Un changement de « huit » en « dix » ne coûte qu’une substitution, même si le rendez-vous est manqué. Ajoute une évaluation des heures, noms et identifiants importants. Pour un segment silencieux sans mot de référence, mesure séparément les ajouts indus plutôt que de diviser par zéro.",
      ],
    ],
    [
      [
        "Which transcript counts as the reference?",
        "Listen to “appointment at eight o’clock”. One person writes “appointment at 8” and another spells everything out. Comparing space-separated units may produce several errors despite agreement on meaning. Decide how to handle numbers, hyphens and punctuation before measurement.",
        "Keep the original transcript and a copy normalized under identical rules for both versions. Audit a sample of references. A human transcription error can make a correct prediction look wrong. Document how hesitation and unintelligible audio are handled.",
      ],
      [
        "Why align before counting?",
        "Compare “the train arrives tomorrow” with “the blue train arrives tomorrow”. A fixed-position comparison would mark the remaining words as mismatches. Alignment leaves a gap opposite “blue” and matches “train”, “arrives” and “tomorrow” again. A single insertion explains the difference.",
        "For longer sentences, dynamic programming compares prefixes of both texts. It chooses the lowest cost among insertion, deletion and substitution, with zero cost for matching words. Different alignments can reach the same minimum while distributing error types differently.",
      ],
      [
        "From a global score to operational risk",
        "A two-word recording has one error. A 98-word recording also has one. Averaging the two rates gives about 25.5%. Corpus WER totals two errors over one hundred reference words, or 2%. Longer recordings carry more weight in the latter calculation.",
        "Changing “eight” to “ten” counts as one substitution even if someone misses an appointment. Score critical times, names and identifiers separately. For silent segments without reference words, track spurious output separately to avoid division by zero.",
      ],
    ],
  ),
  "expert/6": tr(
    [
      [
        "Quelle comparaison permettrait de conclure ?",
        "Une nouvelle version répond plus lentement que le service d’hier. Entre-temps le trafic du matin a laissé place à celui du soir et les demandes ont doublé de longueur. La comparaison mélange trois effets. Garde une partie du trafic sur la version de référence pendant la même période que le canary.",
        "Consigne la révision du modèle, le prompt, les paramètres de génération et l’index utilisé. Si tous changent ensemble, le test mesure l’effet de l’ensemble. Pour attribuer une différence au reranker, construis une seconde comparaison où lui seul varie.",
      ],
      [
        "Choisir l’unité de répartition",
        "Si une conversation change de version à chaque message, la deuxième version hérite du contexte produit par la première. Affecter une conversation entière à une version facilite l’interprétation. Pour une fonctionnalité partagée par une entreprise, le client entier peut devenir l’unité pertinente.",
        "Vérifie qui a réellement reçu le changement. Cinq cents requêtes peuvent provenir de cinq gros clients. Elles fournissent moins de diversité que cinq cents clients indépendants. Compare les langues, les régions, les longueurs et les catégories de demandes avant d’attribuer un écart au code.",
      ],
      [
        "Préparer le retour arrière avant d’ouvrir le trafic",
        "Fixe des règles distinctes pour un signal critique, une tendance de performance et un manque d’observations. Une fuite de données confirmée exige une réaction immédiate. Une hausse modérée de latence peut demander un échantillon plus large. Un tableau de bord vide doit suspendre l’extension.",
        "Teste le chemin inverse. Remets la version de référence sur les nouvelles requêtes, vérifie le traitement des conversations commencées et identifie les données écrites par le canary. Un rollback applicatif ne retire pas un message déjà envoyé. Vérifie le rétablissement sur la cohorte touchée.",
      ],
    ],
    [
      [
        "What comparison can support a conclusion?",
        "A new release responds more slowly than yesterday’s service. Morning traffic has given way to evening traffic and requests have doubled in length. Three effects are mixed together. Keep some traffic on the reference version during the same window as the canary.",
        "Record the model revision, prompt, generation settings and index. Changing everything together measures the combined effect. To attribute a difference to the reranker, design a second comparison where only the reranker changes.",
      ],
      [
        "Choose the allocation unit",
        "If a conversation switches versions at every turn, one version inherits the context generated by the other. Assigning a whole conversation to one version makes interpretation easier. For a feature shared across a company, the customer organization might be the right unit.",
        "Check who actually received the change. Five hundred requests may come from five large customers. They provide less diversity than five hundred independent customers. Compare languages, regions, lengths and request categories before attributing an observed gap to the code.",
      ],
      [
        "Plan rollback before admitting traffic",
        "Set separate rules for critical signals, performance trends and insufficient observations. A confirmed data leak demands immediate action. A modest latency increase may require a larger sample. A blank dashboard should pause expansion.",
        "Rehearse the reverse path. Route new requests to the reference version, check ongoing conversations and identify what the canary wrote. Rolling back application code cannot recall a message already sent. Verify recovery within the affected cohort.",
      ],
    ],
  ),
  "expert/7": tr(
    [
      [
        "Définir une bonne demande sans ambiguïté",
        "Prends un assistant qui doit terminer sa réponse en moins de deux secondes. Un HTTP 200 reçu en 100 ms suivi d’une coupure de flux est un échec au regard de cette promesse. Définis le départ du chronomètre, le signal de fin, la limite exacte et le traitement des flux interrompus.",
        "Écris ensuite la liste des demandes éligibles. Un test interne peut être hors périmètre. Une demande valide abandonnée parce que le service est trop lent mérite d’être examinée. Si les requêtes disparues avant le serveur manquent au dénominateur, compare aussi les événements observés côté client.",
      ],
      [
        "Choisir une fenêtre et un mode de calcul",
        "Le matin, 99 demandes sur 100 réussissent. Le soir, 900 sur 900 réussissent. La moyenne simple des pourcentages donne 99,5 %. Le rapport des totaux donne 999 sur 1 000, soit 99,9 %. Dans le premier calcul, les deux périodes pèsent autant. Dans le second, chaque demande pèse autant.",
        "Un objectif fondé sur les requêtes utilise les totaux de la fenêtre. Un objectif fondé sur des périodes conformes pose une autre question. Décide du contrat avant de bâtir les alertes et garde la définition visible à côté du graphique.",
      ],
      [
        "Estimer la vitesse de consommation",
        "Avec un objectif de 99,9 %, la fraction d’échecs tolérée vaut 0,1 %. Si une fenêtre récente contient 1 % d’échecs, le rythme relatif de consommation, ou burn rate, vaut dix. À trafic régulier, maintenir ce rythme épuiserait un budget neuf en un dixième de la période.",
        "Vérifie le signal sur une fenêtre courte et une fenêtre longue. La première réagit vite, la seconde indique si le phénomène dure. Sur un service peu sollicité, affiche aussi les volumes bruts. Un échec sur deux appels et cinq mille sur dix mille produisent le même taux avec des niveaux d’information différents.",
      ],
    ],
    [
      [
        "Define a good request precisely",
        "Consider an assistant required to finish replies in under two seconds. An HTTP 200 after 100 ms followed by a broken stream fails that promise. Define the clock start, completion signal, exact time boundary and treatment of interrupted streams.",
        "Specify eligible requests. An internal probe may be outside the scope. A valid request abandoned because the service was too slow deserves scrutiny. Compare client events if requests lost before reaching the server are missing from the denominator.",
      ],
      [
        "Choose a window and an aggregation",
        "In the morning 99 of 100 requests succeed. In the evening 900 of 900 succeed. Averaging the percentages gives 99.5%. Pooling the counts gives 999 of 1,000, or 99.9%. The first weights periods equally. The second weights requests equally.",
        "A request-based objective uses the counts across the window. An objective based on compliant time intervals asks a different question. Agree on the contract before building alerts and display its definition alongside the graph.",
      ],
      [
        "Estimate the pace of budget consumption",
        "A 99.9% objective tolerates a 0.1% failure fraction. If a recent window shows 1% failures, the relative burn rate is ten. At steady traffic this sustained rate would use a fresh budget in one tenth of the period.",
        "Inspect a short and a long window. The short one reacts quickly and the long one helps establish persistence. For low-volume services show raw counts too. One failure in two calls and five thousand in ten thousand calls produce the same rate with different amounts of evidence.",
      ],
    ],
  ),
  "cloud/aws": tr(
    [
      [
        "Où commence la frontière entre deux clients ?",
        "Deux entreprises déposent des contrats dans un même service. Les salariés peuvent appartenir à plusieurs entreprises et choisir celle pour laquelle ils travaillent. Le serveur récupère l’identité vérifiée, consulte les appartenances et valide l’entreprise active. Un identifiant fourni par le navigateur doit être confronté à cette liste.",
        "Dessine le chemin depuis l’authentification jusqu’à la base de connaissances Amazon Bedrock. Repère le moment où l’identité individuelle devient un appel exécuté sous le rôle IAM du service. Ce rôle peut autoriser l’appel technique alors que seule l’application connaît les dossiers accessibles à cette personne.",
      ],
      [
        "Suivre le propriétaire jusqu’au passage",
        "À l’import, associe à chaque document une entreprise issue d’un registre fiable. Après synchronisation, récupère un passage de test et vérifie que les métadonnées nécessaires sont toujours présentes. Un champ bien renseigné dans le fichier source peut manquer dans l’index si l’import ne l’exploite pas correctement.",
        "Prépare trois documents fictifs portant le même titre. Attribue le premier à A, le deuxième à B et laisse le dernier sans propriétaire. Insère une phrase témoin distincte dans chaque document. Le troisième doit être isolé à l’import. Contrôle les identifiants retournés avant d’examiner la réponse générée.",
      ],
      [
        "Tester la chaîne complète avec deux identités",
        "Avec un stockage compatible, l’application construit un filtre equals sur tenant_id à partir du contexte validé. Pour le même texte de recherche, compare les résultats autorisés pour A puis B. Répète ensuite dans l’ordre inverse afin de détecter une réutilisation incorrecte du cache.",
        "Ajoute une révocation entre deux requêtes. Vérifie les droits au niveau du dossier, les citations et les liens de téléchargement. En cas de propriété absente ou incohérente, interromps la génération et consigne un diagnostic sans recopier le passage confidentiel dans les logs. Un filtre unique ne suffit pas à démontrer l’isolation.",
      ],
    ],
    [
      [
        "Where does the boundary between customers begin?",
        "Two companies store contracts in one service. Employees may belong to several organizations and select which one they represent. The server takes a verified identity, looks up memberships and validates the active organization. Check any browser-supplied identifier against that list.",
        "Draw the path from authentication to the Amazon Bedrock knowledge base. Locate the point where a user action becomes a call under the service’s IAM role. That role can authorize a technical operation while only the application knows which records the individual may read.",
      ],
      [
        "Follow ownership down to each passage",
        "At ingestion, assign each document an organization from a trusted registry. After synchronization retrieve a test passage and check that the required metadata survived. A field in the source file may be missing from the index if ingestion handled it incorrectly.",
        "Prepare three synthetic documents with identical titles. Assign one to A, another to B and leave the third unowned. Add a distinct marker to each. Quarantine the third during ingestion. Inspect returned document IDs before evaluating the generated answer.",
      ],
      [
        "Test the full path with two identities",
        "With compatible storage the application builds an equals filter on tenant_id from the validated context. Run the same search for A and then B. Reverse the order to detect incorrect reuse of cached results.",
        "Revoke access between requests. Check record-level rights, citations and download links. If ownership is missing or inconsistent, stop before generation and log a diagnostic without including the confidential passage. A single filter cannot establish isolation on its own.",
      ],
    ],
  ),
  "cloud/azure": tr(
    [
      [
        "Retrouver une référence telle qu’elle est écrite",
        "Imagine deux recherches sur le même catalogue. Le technicien tape « A-17 ». Sa collègue décrit « la pompe qui vibre au démarrage ». Pour le premier, une différence d’un chiffre change la pièce à commander. Pour la seconde, la bonne fiche peut parler d’oscillations sans jamais employer le verbe vibrer.",
        "Commence par observer les tokens que produit l’analyseur sur la référence. Si le tiret est traité comme une séparation, le moteur peut retrouver des fragments communs à plusieurs pièces. Pour une égalité stricte, conserve aussi un champ d’identifiant filtrable et normalise sa valeur de la même façon à l’écriture et à la lecture.",
      ],
      [
        "Construire une seconde voie de recherche",
        "Découpe une notice en passages qui gardent le nom de la pièce et le symptôme ensemble. Un modèle transforme chaque passage en vecteur, une suite de nombres qui représente certains traits du texte. À la recherche, encode la question avec un modèle compatible et compare son vecteur aux vecteurs indexés.",
        "Deux modèles peuvent produire le même nombre de coordonnées tout en les organisant différemment. Après un changement de modèle, vérifie les passages voisins de quelques questions connues. Une forte proximité avec la fiche A-18 justifie de la lire pour une recherche de symptômes. Elle ne justifie jamais de commander A-18 à la place de A-17.",
      ],
      [
        "Expliquer une inversion de classement",
        "Affiche les deux listes avant fusion. Une fiche qui apparaît deux fois peut dépasser la gagnante d’une seule liste. RRF additionne des contributions liées aux rangs. Cette approche évite de comparer directement un score lexical et une similarité vectorielle dont les échelles diffèrent.",
        "Sépare trois réglages. Le nombre de voisins demandés détermine qui entre dans la liste vectorielle. La constante de fusion atténue les écarts entre rangs. Le nombre de résultats rendus limite ce que voit le lecteur. Si un passage manque, trouve d’abord la liste où il disparaît, avant d’essayer un autre reranker.",
      ],
    ],
    [
      [
        "Finding a part by its exact code",
        "Two people search the same catalogue. A technician types “A-17”. A colleague describes “the pump that shakes on startup”. For the technician, changing one digit means ordering the wrong part. For the colleague, the right manual might refer to vibration without ever mentioning shaking.",
        "Inspect the tokens that the analyzer produces for the part number. If it splits the code at the hyphen, unrelated parts may share the same tokens. For strict equality, keep a separate filterable identifier field and apply the same normalization when writing and reading it.",
      ],
      [
        "Building a second retrieval path",
        "Split the manual into passages that keep each symptom with its part name. A model turns each passage into a vector, a sequence of numbers representing properties of the text. At query time, encode the question with a compatible model and compare its vector with the indexed vectors.",
        "Two models may produce the same number of coordinates while using completely different coordinate systems. After a model change, inspect the nearest passages for familiar queries. A close match with the A-18 manual might help explain a symptom. It cannot authorize ordering A-18 instead of A-17.",
      ],
      [
        "Explaining a change in rank",
        "Display both lists before combining them. A manual appearing twice can overtake the winner of a single list. RRF adds contributions based on rank, so there is no need to compare a lexical score directly with a vector similarity on another scale.",
        "Distinguish three settings. The neighbor count controls entry into the vector list. The fusion constant softens differences between ranks. The result count limits what reaches the reader. If a passage goes missing, identify the list where it disappeared before trying a different reranker.",
      ],
    ],
  ),
  "cloud/gcp": tr(
    [
      [
        "Identifier ce qui refuse la requête",
        "Une application sur Cloud Run reçoit des enregistrements à résumer. Elle accepte une tâche et appelle Vertex AI. Le client observe un retard. Pour comprendre pourquoi, rattache à chaque tâche un identifiant stable et à chaque appel sortant un numéro de tentative. Une ligne par tâche effacerait les appels intermédiaires.",
        "Un statut HTTP 429 signale ici que le service n’a pas pu servir la demande dans les limites disponibles. Relève le service émetteur, le modèle, la région et le détail de l’erreur. Une capacité momentanément indisponible et un quota configuré trop bas peuvent produire le même code. Leurs remèdes diffèrent.",
      ],
      [
        "Compter ce qui part vraiment sur le réseau",
        "Prends une tâche et dessine sa chronologie. La première tentative échoue. La bibliothèque cliente en effectue deux autres. Si le gestionnaire de tâches considère ensuite le lot de trois comme un échec et le relance, le compteur interne repart de zéro. Le fournisseur, lui, reçoit chaque appel.",
        "Pour le vérifier en local, remplace le fournisseur par une fonction qui refuse les deux premiers appels puis réussit. Le journal doit montrer trois tentatives et une seule écriture du résultat. Recommence avec un refus permanent. Tu dois pouvoir prédire le dernier appel et retrouver la tâche en échec.",
      ],
      [
        "Donner une limite à l’attente",
        "Espace les nouvelles tentatives après un échec transitoire. Augmente progressivement le délai jusqu’à un plafond et ajoute une part aléatoire pour disperser les départs. Si le serveur indique un délai à respecter et que celui-ci dépasse le temps restant, diffère la tâche ou rends une erreur explicite.",
        "Surveille ensemble le nombre d’appels simultanés et l’âge de la plus ancienne tâche. Augmenter les instances peut vider la file locale tout en saturant davantage le fournisseur. Fixe un plafond global cohérent avec la capacité observée, puis teste la reprise après une période de refus.",
      ],
    ],
    [
      [
        "Finding the service that refused a request",
        "An application on Cloud Run accepts recordings for summarization and calls Vertex AI. The customer sees a delay. Give each job a stable identifier and each outbound call an attempt number. A single log entry per job would hide all the intermediate calls.",
        "An HTTP 429 here indicates that the service could not handle the request within available limits. Record which service returned it, the model, region and error details. Temporary capacity pressure and a configured quota that is too low can produce the same status. They call for different remedies.",
      ],
      [
        "Counting actual network calls",
        "Sketch one job on a timeline. Its initial request fails. The client library tries twice more. If the task runner treats the entire sequence as a failure and starts it again, the inner counter resets. The provider receives every single call.",
        "To test locally, replace the provider with a function that refuses the first two calls and succeeds on the third. The log should show three attempts and a single result written. Repeat with a permanent refusal. You should be able to predict the final call and locate the failed job.",
      ],
      [
        "Bounding the wait",
        "Space out retries after transient failures. Increase the delay up to a cap and add randomness so workers spread their attempts over time. If the server requests a delay that exceeds the remaining deadline, defer the job or return a clear failure.",
        "Monitor both concurrent calls and the age of the oldest queued job. Adding instances can drain the local queue while increasing pressure on the provider. Set an overall limit informed by observed capacity, then test recovery after a period of rejected calls.",
      ],
    ],
  ),
  "project/0": tr(
    [
      [
        "Formuler la promesse avant de choisir un modèle",
        "Une enseigne ouvre un magasin. Dès le premier jour elle veut savoir, à huit heures, quelles livraisons risquent d’arriver après midi. Définis une ligne par livraison prévue, la liste des colis connus à huit heures et la règle qui tranchera à midi. Conserve aussi les cas dont l’issue manque.",
        "Construis une première prévision sans apprentissage. Par exemple, signale un retard quand l’heure estimée par le transporteur à huit heures dépasse midi. Cette référence est utilisable dès l’ouverture. Pour la battre honnêtement, le futur modèle disposera exactement des informations accessibles à cet instant.",
      ],
      [
        "Repérer un avantage invisible",
        "Imagine qu’une colonne indique le retard moyen de chaque magasin sur toute la période. Même en retirant l’heure de livraison réelle, ce nombre contient une fraction du résultat à prédire. De plus, un nouveau magasin n’a encore aucun historique propre. Le calcul introduit deux avantages impossibles le premier jour.",
        "Pour chaque colonne, demande qui l’écrit, quand elle devient lisible et ce qui se passe si sa valeur manque. Rejoue l’extraction pour une journée ancienne avec les seules versions connues le matin. Si le tableau change quand on ajoute les événements du soir, cherche quelle jointure a traversé la limite.",
      ],
      [
        "Distinguer deux formes de nouveauté",
        "Masquer un magasin entier teste le transfert à un lieu inconnu. Masquer les dernières semaines teste l’évolution dans le temps. Si la promesse concerne une ouverture future, impose les deux contraintes à la fois sur un historique suffisant. Deux magasins permettent surtout de comprendre la méthode.",
        "Établis une ligne par magasin avec le nombre de livraisons, de retards manqués et de fausses alertes pour chaque système. Une moyenne globale favorise les grands magasins. Une moyenne des taux par magasin donne le même poids à chacun. Annonce la question à laquelle tu réponds avant de choisir la moyenne.",
      ],
    ],
    [
      [
        "Writing the promise before choosing a model",
        "A retailer is opening a store. From day one, it wants to know at eight in the morning which deliveries will arrive after noon. Define one row per planned delivery, the set known at eight and the rule for deciding the outcome at noon. Keep cases with missing outcomes visible.",
        "Start with a prediction that needs no training. Flag a delay if the carrier’s estimate at eight is later than noon. This baseline works on opening day. To beat it fairly, the new model must use only information available at the same instant.",
      ],
      [
        "Spotting an invisible advantage",
        "Suppose a column contains each store’s average delay over the entire period. Even after removing actual arrival times, the average contains a small part of the very outcome you want to predict. A new store also has no delivery history of its own. Both advantages disappear on opening day.",
        "For every column, ask who writes it, when it becomes readable and what happens if it is missing. Replay a past day using only versions known that morning. If adding evening events changes the morning table, trace which join crossed the cutoff.",
      ],
      [
        "Separating two kinds of novelty",
        "Holding out an entire store tests transfer to a new location. Holding out recent weeks tests change over time. A future opening requires both constraints together and enough history to enforce them. Two stores are useful primarily for learning how the method works.",
        "Give each store a row with delivery counts, missed delays and false alerts for both systems. Pooling deliveries favors larger stores. Averaging the store rates gives every store equal weight. State which question matters before choosing the average.",
      ],
    ],
  ),
  "project/1": tr(
    [
      [
        "Définir ce qui ferait preuve",
        "Pour répondre à « Peut-on retourner un appareil ouvert ? », une politique générale de retour peut être insuffisante. L’exception sur les appareils ouverts se trouve dans une autre section. Annote les passages nécessaires, leur version et les formulations équivalentes acceptables avant d’exécuter la recherche.",
        "Prépare dix questions et donne à chacune un identifiant. Enregistre pour chaque question les passages retrouvés dans l’ordre. Une liste de résultats peut partager tous les mots de la question sans contenir l’exception. Lis les candidats et marque précisément quelle preuve manque.",
      ],
      [
        "Suivre la preuve jusqu’au dernier token",
        "Conserve une deuxième liste juste avant l’appel au modèle. Entre les deux listes, un reranker peut modifier l’ordre, la déduplication retirer un passage proche et la limite de taille couper une phrase. Retrouver un identifiant dans les deux listes ne suffit donc pas. Vérifie le texte transmis.",
        "Fais une expérience sur une question ratée. Remplace uniquement le contexte final par les deux extraits annotés, garde les instructions et le modèle identiques, puis compare les réponses. Une amélioration invite à examiner la sélection des passages. Répète l’essai pour ne pas tirer de conclusion d’une seule génération.",
      ],
      [
        "Évaluer une réponse phrase par phrase",
        "Décompose la réponse en affirmations vérifiables. « Retour accepté sous trente jours » contient à la fois une autorisation et un délai. Pour chaque affirmation, repère la phrase qui la justifie et vérifie que l’exception s’applique bien au produit. Une citation peut être authentique et la conclusion erronée.",
        "Sépare ensuite deux tableaux. Le premier suit la perte de preuve à chaque étape. Le second suit le résultat pour le lecteur, y compris les refus justifiés sur les questions sans réponse. Une bonne abstention serait injustement pénalisée si toutes les questions devaient produire une réponse affirmative.",
      ],
    ],
    [
      [
        "Defining sufficient evidence",
        "To answer “Can I return an opened device?”, the general return policy may be insufficient. The exception for opened devices lives in another section. Label the necessary passages, their versions and acceptable alternatives before running retrieval.",
        "Prepare ten questions with stable identifiers. Record the ordered passages retrieved for each. A result list can share every word in the question while omitting the exception. Read the candidates and mark exactly which evidence is missing.",
      ],
      [
        "Following evidence to the final token",
        "Capture a second list immediately before the model call. Between the two lists a reranker can reorder results, deduplication can discard a similar passage and a length limit can cut off a sentence. Seeing the same ID twice is insufficient. Verify the text actually sent.",
        "Take a failed question. Replace just the final context with the two labeled excerpts, keep the instructions and model fixed, and compare the answers. An improvement points toward passage selection. Repeat the test to avoid drawing conclusions from a single generation.",
      ],
      [
        "Checking an answer claim by claim",
        "Break an answer into verifiable claims. “Returns accepted within thirty days” states both permission and a deadline. Locate a supporting sentence for each claim and check whether the exception applies to this product. A genuine citation can accompany an incorrect conclusion.",
        "Keep two scorecards. One tracks evidence loss at each stage. The other tracks the outcome for the reader, including appropriate refusals on unanswerable questions. Requiring every question to produce an affirmative answer would penalize a correct abstention.",
      ],
    ],
  ),
  "project/2": tr(
    [
      [
        "Choisir où commence le chronomètre",
        "Un nouveau service répond en streaming. Le serveur annonce deux secondes de calcul. La personne attend huit secondes avant de lire la réponse complète. Reconstitue les instants de soumission, de sortie de file, de premier texte visible et de fin. Les deux mesures peuvent être exactes simultanément.",
        "Définis le besoin métier. Si une validation automatique exige le document entier, le premier token indique seulement que le travail avance. Enregistre aussi les requêtes annulées et les timeouts. En les retirant du rapport, le service pourrait sembler plus rapide à mesure que les utilisateurs abandonnent.",
      ],
      [
        "Voir le groupe derrière le chiffre",
        "Écris les durées sur des cartes, une par requête. Trie toutes les cartes et compte jusqu’au rang choisi. Marque ensuite d’une couleur les cartes de la nouvelle version. Si elles sont toutes au bout de la pile, une bonne valeur globale peut coexister avec une mauvaise expérience pour chaque nouveau client exposé.",
        "Regroupe les observations brutes par version et compare des requêtes de taille semblable sur une même fenêtre. Ne fais pas la moyenne des percentiles des machines. Les rangs locaux ne conservent ni les effectifs ni la répartition des autres valeurs. Cinq observations donnent un signal fragile.",
      ],
      [
        "Préparer le retour en arrière",
        "Avant de diriger du trafic vers la nouvelle version, écris les conditions pour avancer, attendre ou revenir en arrière. Précise la population mesurée, le volume minimal, la fenêtre et la personne responsable. Définis à part les incidents qui exigent un arrêt immédiat, comme une réponse contenant les données d’un autre client.",
        "Rejoue le retour avec des données synthétiques. Coupe les nouvelles admissions, vérifie la destination des appels suivants et contrôle les tâches déjà en file. Si des réponses sont conservées en cache, confirme que les clés isolent versions et clients. Terminer le déploiement suppose de vérifier ce que reçoit effectivement l’utilisateur.",
      ],
    ],
    [
      [
        "Choosing where the clock starts",
        "A new service streams its replies. The server reports two seconds of computation. The user waits eight seconds for the complete answer. Reconstruct submission, exit from the queue, first visible text and completion. Both measurements can be accurate at once.",
        "Define what the business needs. If an automated check requires the whole document, the first token only signals progress. Track cancellations and timeouts as well. Excluding them could make the service appear faster as more people give up.",
      ],
      [
        "Seeing the group behind the number",
        "Write each duration on a card. Sort all cards and count to the chosen rank. Now color the cards from the new version. If they cluster at the end, a healthy global value can coexist with a poor experience for every user exposed to the release.",
        "Group raw observations by version and compare requests of similar size in the same time window. Avoid averaging machine percentiles. Local ranks lose group sizes and the distribution of other observations. Five observations give only a fragile signal.",
      ],
      [
        "Preparing a rollback",
        "Before sending traffic to a release, write down when to advance, hold or roll back. Specify the population, minimum volume, time window and owner. List incidents that require an immediate stop separately, such as a response containing another customer’s data.",
        "Rehearse the rollback with synthetic data. Stop new admissions, check where subsequent calls land and inspect jobs already queued. If responses are cached, verify that keys isolate versions and customers. Complete the rollout by checking what the user actually receives.",
      ],
    ],
  ),
};
const Decisions = {
  "debutant/0": {
    correct: 1,
    items: tr(
      [
        "Le mot « urgent » déclenche l’alerte, même dans « ce n’est plus urgent ». Que mesure le test actuel ?",
        "La gravité réelle",
        "La présence du mot",
        "Le test cherche une suite de caractères. Essaie « caisse en panne » puis « pas urgent ». Pour mesurer la gravité, compare chaque alerte avec le diagnostic du support.",
      ],
      [
        "“Urgent” triggers an alert even in “no longer urgent”. What does the current test measure?",
        "Actual severity",
        "Presence of the word",
        "The rule looks for a string. Try “checkout down” and “not urgent”. To assess severity, compare each alert with the support team’s diagnosis.",
      ],
    ),
  },
  "debutant/1": {
    correct: 0,
    items: tr(
      [
        "Un scan de 7 h 58 arrive à 8 h 04. Pour rejouer la décision de 8 h, que fais-tu ?",
        "Je masque le scan",
        "Je garde le scan",
        "Le fait existait déjà. Le serveur l’ignorait. Filtre aussi sur l’heure de disponibilité pour reproduire les informations accessibles à huit heures.",
      ],
      [
        "A 7:58 scan arrives at 8:04. When replaying the 8:00 decision, what do you do?",
        "Hide the scan",
        "Keep the scan",
        "The event had happened but the server had yet to receive it. Filter on availability time as well to reproduce what was known at eight.",
      ],
    ),
  },
  "debutant/2": {
    correct: 0,
    items: tr(
      [
        "Deux photos montrent la même facture sous des angles différents. Où les placer pour tester sur de nouvelles factures ?",
        "Dans le même lot",
        "Une dans chaque lot",
        "Groupe les photos par facture avant le découpage. Le numéro et les montants resteraient reconnaissables malgré le changement d’angle.",
      ],
      [
        "Two photos show the same invoice from different angles. Where should they go when testing on unseen invoices?",
        "Same split",
        "One in each split",
        "Group by invoice before splitting. The number and amounts remain recognizable even when the camera moves.",
      ],
    ),
  },
  "debutant/3": {
    correct: 1,
    items: tr(
      [
        "Une nouvelle règle détecte l’unique urgence oubliée et ajoute quatre fausses alertes. Quel est le nouveau coût ?",
        "24 €",
        "40 €",
        "Les dix fausses alertes coûtent chacune 4 €. L’oubli à 15 € disparaît. On paie donc 1 € de plus, même si le recall atteint 100 %.",
      ],
      [
        "A new rule finds the one missed emergency and adds four false alarms. What is the new cost?",
        "€24",
        "€40",
        "All ten false alarms cost €4 each and the €15 miss disappears. Cost increases by €1 even though recall reaches 100%.",
      ],
    ),
  },
  "debutant/4": {
    correct: 1,
    items: tr(
      [
        "Le modèle donne 60 % à « ouverte ». Peux-tu en déduire la probabilité que la gare soit ouverte ?",
        "60 %",
        "Elle reste inconnue",
        "Les 60 % décrivent le prochain token. Pour répondre au voyageur, vérifie les horaires officiels pour cette date et les fermetures exceptionnelles.",
      ],
      [
        "The model gives “open” 60%. What is the probability that the station is actually open?",
        "60%",
        "Still unknown",
        "The 60% describes the next token. Check official hours for the date and any exceptional closures before advising a traveler.",
      ],
    ),
  },
  "debutant/5": {
    correct: 0,
    items: tr(
      [
        "La facture indique 42 € TTC. Le JSON fournit 700 centimes et passe le contrôle de type. Que faire ?",
        "Vérifier le champ source",
        "Valider la dépense",
        "700 est bien un entier mais représente ici la TVA. Compare le champ TTC à la valeur convertie, 4 200 centimes, avant d’autoriser l’écriture.",
      ],
      [
        "An invoice totals €42 including tax. The JSON gives 700 cents and passes type validation. What next?",
        "Check the source field",
        "Approve the expense",
        "700 is an integer but represents tax here. Compare the total including tax with the converted value of 4,200 cents before allowing the write.",
      ],
    ),
  },
  "debutant/6": {
    correct: 1,
    items: tr(
      [
        "Le délai est documenté. Les frais ne figurent dans aucune pièce. Que répondre sur le coût ?",
        "Retour gratuit",
        "Tarif à confirmer",
        "Le silence du document laisse la question ouverte. Cite le délai séparément et demande le tarif applicable au lieu d’en déduire une gratuité.",
      ],
      [
        "The deadline is documented. No source mentions fees. What should the answer say about cost?",
        "Free return",
        "Fee to be confirmed",
        "Silence leaves the issue unresolved. Cite the deadline separately and request the applicable fee schedule before drawing a conclusion.",
      ],
    ),
  },
  "debutant/7": {
    correct: 0,
    items: tr(
      [
        "Pour status = 503, quelle branche gagne entre if status >= 400 et elif status >= 500 ?",
        "La première",
        "La deuxième",
        "La première condition vaut True. Python saute alors le elif. Place le test le plus restrictif en premier pour distinguer ces deux classes.",
      ],
      [
        "For status = 503, which branch runs with if status >= 400 followed by elif status >= 500?",
        "The first",
        "The second",
        "The first condition is True so Python skips the elif. Put the narrower test first to distinguish these two classes.",
      ],
    ),
  },
  "debutant/8": {
    correct: 1,
    items: tr(
      [
        "Avec treize pixels et quatre threads par bloc, combien de threads lancés doivent ignorer leur écriture ?",
        "1",
        "3",
        "Trois blocs couvrent seulement douze pixels. Quatre en lancent seize. Les indices 13, 14 et 15 sortent du tableau et doivent être écartés.",
      ],
      [
        "With thirteen pixels and four threads per block, how many launched threads must skip their write?",
        "1",
        "3",
        "Three blocks cover only twelve pixels. Four launch sixteen threads. Indices 13, 14 and 15 fall outside the array.",
      ],
    ),
  },
  "module/0": {
    correct: 0,
    items: tr(
      [
        "Le document signé passe de (4, 3) à (8, 6). Quelle est sa similarité cosinus avec (1, 0) ?",
        "0,8",
        "1,6",
        "Sa longueur passe à 10. Le produit scalaire double aussi. On obtient 8 / 10. Une multiplication par un nombre positif conserve la direction.",
      ],
      [
        "The signed document changes from (4, 3) to (8, 6). What is its cosine similarity with (1, 0)?",
        "0.8",
        "1.6",
        "Its length rises to 10. The dot product also doubles. We get 8 / 10. Multiplication by a positive scalar preserves direction.",
      ],
    ),
  },
  "module/1": {
    correct: 1,
    items: tr(
      [
        "La réponse cite trois fois le même fait exact sur trois faits demandés. Quelle est la couverture ?",
        "3/3",
        "1/3",
        "Marque une case par fait attendu. Les trois citations remplissent la même case. Il reste deux informations à rechercher.",
      ],
      [
        "An answer repeats one correct fact three times out of three required facts. What is its coverage?",
        "3/3",
        "1/3",
        "Tick one box per required fact. The three citations fill the same box. Two facts are still missing.",
      ],
    ),
  },
  "module/2": {
    correct: 1,
    items: tr(
      [
        "La connexion tombe après l’envoi du remboursement. Quelle est ta prochaine opération ?",
        "Créer un nouveau paiement",
        "Lire le statut de la demande",
        "Le serveur a pu écrire le paiement avant la coupure. Rapproche le résultat avec la clé initiale et vérifie le contrat d’idempotence avant toute reprise.",
      ],
      [
        "The connection drops after submitting a refund. Which operation comes next?",
        "Create another payment",
        "Read the request status",
        "The server may have recorded the payment before the disconnect. Reconcile using the original key and check the idempotency contract before retrying.",
      ],
    ),
  },
  "module/3": {
    correct: 0,
    items: tr(
      [
        "Sur deux trajets, les erreurs signées valent −3 et +3 minutes. Quelle est leur erreur quadratique moyenne ?",
        "9 min²",
        "0 min²",
        "Les signes s’annulent dans la moyenne simple. En élevant d’abord au carré, on conserve le coût des deux écarts et on obtient (9 + 9) / 2.",
      ],
      [
        "Signed errors on two trips are −3 and +3 minutes. What is their mean squared error?",
        "9 min²",
        "0 min²",
        "The signs cancel in the simple average. Squaring first preserves both errors and gives (9 + 9) / 2.",
      ],
    ),
  },
  "module/4": {
    correct: 1,
    items: tr(
      [
        "La pente vaut −16 en w = 1. Avec un pas de 0,5, quelle sera la perte (2w − 6)² après un pas ?",
        "0",
        "144",
        "On soustrait 0,5 × (−16). Le poids atteint 9, bien au-delà de l’optimum 3. La perte grimpe de 16 à (18 − 6)² = 144.",
      ],
      [
        "The slope is −16 at w = 1. With a learning rate of 0.5, what will the loss (2w − 6)² be after one step?",
        "0",
        "144",
        "Subtract 0.5 × (−16). The weight reaches 9, well past the optimum of 3. Loss rises from 16 to (18 − 6)² = 144.",
      ],
    ),
  },
  "module/5": {
    correct: 0,
    items: tr(
      [
        "Une projection de 16 × 8 reçoit un adaptateur de rang 2. Combien d’éléments ajustables ajoute-t-il, hors biais ?",
        "48",
        "128",
        "Dessine les matrices 16 × 2 et 2 × 8. Elles ajoutent 32 + 16 éléments. Les 128 paramètres de la matrice d’origine restent gelés.",
      ],
      [
        "A 16 × 8 projection gets a rank-2 adapter. How many trainable entries does it add, excluding biases?",
        "48",
        "128",
        "Draw the 16 × 2 and 2 × 8 matrices. They add 32 + 16 entries. The original 128 parameters remain frozen.",
      ],
    ),
  },
  "module/6": {
    correct: 1,
    items: tr(
      [
        "Premier token à 200 ms, dernier à 700 ms, toujours 11 tokens. Quel rythme moyen après le premier ?",
        "40 ms",
        "50 ms",
        "La fenêtre de décodage reste de 500 ms pour dix intervalles. Le gain de 100 ms au démarrage a avancé toute la réponse.",
      ],
      [
        "First token at 200 ms, last at 700 ms, still 11 tokens. What is the average gap after the first?",
        "40 ms",
        "50 ms",
        "The decoding window is still 500 ms across ten gaps. A 100 ms improvement at startup shifted the whole reply earlier.",
      ],
    ),
  },
  "module/7": {
    correct: 0,
    items: tr(
      [
        "Le compte technique peut exporter tous les dossiers. La personne connectée peut seulement lire le dossier 42. Quelle action autoriser ?",
        "Lire le dossier 42",
        "Exporter le dossier 42",
        "Le serveur doit vérifier l’opération et la ressource pour cette personne. Le droit technique de l’outil ne confère aucun droit supplémentaire à l’utilisateur.",
      ],
      [
        "A service account can export all records. The current user can only read record 42. What should be allowed?",
        "Read record 42",
        "Export record 42",
        "The server checks the action and resource for this person. The tool’s technical privileges confer no additional rights on its user.",
      ],
    ),
  },
  "module/8": {
    correct: 0,
    items: tr(
      [
        "Une version coûte 10 € et produit 50 réponses utiles. L’ancienne coûte 12 € pour 80 réponses utiles. Laquelle coûte moins par réponse utile ?",
        "L’ancienne",
        "La nouvelle",
        "L’ancienne coûte 0,15 € par succès contre 0,20 € pour la nouvelle. La baisse de la facture totale s’accompagne d’une baisse plus grande du nombre de succès.",
      ],
      [
        "One version costs €10 for 50 useful answers. The previous version costs €12 for 80. Which costs less per useful answer?",
        "Previous version",
        "New version",
        "The previous version costs €0.15 per success versus €0.20 for the new version. Total cost fell but useful answers fell by a larger fraction.",
      ],
    ),
  },
  "expert/0": {
    correct: 1,
    items: tr(
      [
        "Après le pic, 80 demandes arrivent chaque seconde et 100 quittent la file. En combien de temps résorber 1 200 demandes ?",
        "12 s",
        "60 s",
        "Seules 20 places se libèrent par seconde en moyenne. Avec ces débits constants, 1 200 / (100 − 80) = 60 s. Douze secondes supposeraient zéro arrivée.",
      ],
      [
        "After a peak, 80 requests arrive each second and 100 leave the queue. How long to drain 1,200 requests?",
        "12 s",
        "60 s",
        "Only 20 places are freed per second on average. With constant rates, 1,200 / (100 − 80) = 60 s. Twelve seconds would require zero arrivals.",
      ],
    ),
  },
  "expert/1": {
    correct: 0,
    items: tr(
      [
        "Deux séquences indépendantes gardent chacune 17 positions. Avec des blocs privés de 16, combien de blocs réserver ?",
        "4 blocs",
        "3 blocs",
        "Chaque séquence arrondit sa demande séparément. Elle remplit un bloc et en commence un autre. Les deux derniers blocs gardent chacun quinze places libres.",
      ],
      [
        "Two independent sequences each hold 17 positions. With private blocks of 16, how many blocks must you reserve?",
        "4 blocks",
        "3 blocks",
        "Round each sequence separately. Each fills a block and starts another. Both final blocks retain fifteen unused slots each.",
      ],
    ),
  },
  "expert/2": {
    correct: 0,
    items: tr(
      [
        "À 30 FLOP par octet et 2 To/s, le pic de calcul double de 120 à 240 TFLOP/s. Quelle borne reste applicable ?",
        "60 TFLOP/s",
        "120 TFLOP/s",
        "La bande passante limite toujours le débit à 2 × 30. Pour relever cette borne, augmente la réutilisation des données ou le débit mémoire disponible.",
      ],
      [
        "At 30 FLOP per byte and 2 TB/s, peak compute doubles from 120 to 240 TFLOP/s. Which bound still applies?",
        "60 TFLOP/s",
        "120 TFLOP/s",
        "Memory bandwidth still caps throughput at 2 × 30. Raising this bound requires more data reuse or greater available memory bandwidth.",
      ],
    ),
  },
  "expert/3": {
    correct: 1,
    items: tr(
      [
        "Le batch part à 10 ms et finit à 17 ms. Une demande arrive à 8 ms. Quel délai voit-elle jusqu’à la fin ?",
        "7 ms",
        "9 ms",
        "Elle attend deux millisecondes avant les sept millisecondes de calcul. Soustrais son arrivée de l’heure de fin pour retrouver le délai complet.",
      ],
      [
        "The batch starts at 10 ms and ends at 17 ms. A request arrives at 8 ms. How long does it wait for completion?",
        "7 ms",
        "9 ms",
        "It waits two milliseconds before the seven milliseconds of computation. Subtract arrival from completion to recover total latency.",
      ],
    ),
  },
  "expert/4": {
    correct: 1,
    items: tr(
      [
        "A dure 200 ms, B dure 300 ms en parallèle, puis C dure 400 ms. Si A tombe à 50 ms, combien gagne-t-on ?",
        "150 ms",
        "0 ms",
        "B termine toujours à 300 ms et C attend B. Réduire A libère éventuellement des ressources, mais le dernier résultat arrive toujours à 700 ms.",
      ],
      [
        "A takes 200 ms, B takes 300 ms in parallel, then C takes 400 ms. If A falls to 50 ms, how much time is saved?",
        "150 ms",
        "0 ms",
        "B still ends at 300 ms and C waits for it. Reducing A may free resources but the final result still arrives at 700 ms.",
      ],
    ),
  },
  "expert/5": {
    correct: 0,
    items: tr(
      [
        "Un extrait contient une erreur sur deux mots et un autre une erreur sur huit mots. Quel est le WER du corpus ?",
        "20 %",
        "31,25 %",
        "Additionne les erreurs et les mots. Deux erreurs sur dix mots donnent 20 %. Faire la moyenne des deux taux donnerait autant de poids au court extrait qu’au long.",
      ],
      [
        "One clip has one error in two words and another has one error in eight words. What is the corpus WER?",
        "20%",
        "31.25%",
        "Pool errors and words. Two errors across ten words gives 20%. Averaging the two rates would weight the short clip as heavily as the long one.",
      ],
    ),
  },
  "expert/6": {
    correct: 1,
    items: tr(
      [
        "Le seuil d’arrêt du canary est de 3 %. On observe 1,35 % globalement et 8 % sur le canary, avec un volume suffisant. Que faire ?",
        "Étendre le trafic",
        "Stopper l’extension",
        "Le seuil porte sur la version exposée. Figer la montée en charge protège les autres clients et laisse le temps de vérifier les différences entre cohortes.",
      ],
      [
        "The canary stop threshold is 3%. The global rate is 1.35% and the canary rate is 8%, with sufficient volume. What next?",
        "Expand traffic",
        "Stop expansion",
        "The threshold applies to the exposed version. Halting expansion protects other users while you investigate differences between cohorts.",
      ],
    ),
  },
  "expert/7": {
    correct: 0,
    items: tr(
      [
        "On compte 60 échecs et 45 requêtes lentes dont 10 en échec. Combien de requêtes distinctes sont mauvaises ?",
        "95",
        "105",
        "Les dix échecs lents apparaissent dans les deux compteurs. Calcule l’union des groupes avec 60 + 45 − 10. Il reste cinq requêtes sur un budget de cent.",
      ],
      [
        "There are 60 failures and 45 slow requests, including 10 failures. How many distinct requests are bad?",
        "95",
        "105",
        "Ten slow failures appear in both counters. Take the union with 60 + 45 − 10. Five requests remain in a budget of one hundred.",
      ],
    ),
  },
  "cloud/aws": {
    correct: 1,
    items: tr(
      [
        "Une recherche pour A renvoie un passage sans tenant_id. Quelle action précède la génération ?",
        "L’envoyer sans citation",
        "Bloquer le passage",
        "Sans propriétaire vérifiable, impossible d’établir le droit de lecture. Interromps le chemin concerné et vérifie l’import et le filtre avant toute transmission.",
      ],
      [
        "A search for A returns a passage without tenant_id. What comes before generation?",
        "Send it without a citation",
        "Block the passage",
        "Without a verified owner you cannot establish read access. Stop the affected path and check ingestion and filtering before forwarding any text.",
      ],
    ),
  },
  "cloud/azure": {
    correct: 0,
    items: tr(
      [
        "A devient premier dans les deux listes. B reste deuxième dans les deux. Qui gagne avec la même constante de fusion ?",
        "A",
        "B",
        "A reçoit maintenant deux fois 1/61. B garde deux fois 1/62. Le plus petit dénominateur donne la contribution la plus élevée.",
      ],
      [
        "A ranks first in both lists. B ranks second in both. Who wins with the same fusion constant?",
        "A",
        "B",
        "A now receives 1/61 twice. B still receives 1/62 twice. The smaller denominator gives the larger contribution.",
      ],
    ),
  },
  "cloud/gcp": {
    correct: 1,
    items: tr(
      [
        "Pour une tâche toujours refusée, deux couches imbriquées autorisent chacune deux retries. Quel maximum d’appels au fournisseur ?",
        "5 appels",
        "9 appels",
        "Chaque couche permet trois tentatives en comptant la première. La couche externe peut déclencher trois séries complètes de trois appels, si aucun autre plafond ne les interrompt.",
      ],
      [
        "For one repeatedly rejected job, two nested layers each allow two retries. What is the maximum provider call count?",
        "5 calls",
        "9 calls",
        "Each layer allows three attempts including the first. The outer layer may start three complete series of three calls if no other limit intervenes.",
      ],
    ),
  },
  "project/0": {
    correct: 1,
    items: tr(
      [
        "Le modèle doit servir un magasin inédit. Quelle séparation teste directement cette promesse ?",
        "Lignes tirées au hasard",
        "Magasin entier tenu à part",
        "Une séparation par ligne peut exposer le même magasin pendant l’entraînement. Réserve toutes ses lignes au test et ajuste les transformations sur les autres magasins.",
      ],
      [
        "The model must work for an unseen store. Which split directly tests that promise?",
        "Random rows",
        "Hold out an entire store",
        "A row split can expose the same store during training. Reserve all its rows for evaluation and fit transformations on the other stores.",
      ],
    ),
  },
  "project/1": {
    correct: 0,
    items: tr(
      [
        "Sur dix questions, six contextes contiennent toutes les preuves. Si le générateur justifie parfaitement ses réponses sur ces six questions, quel plafond atteint-il ici ?",
        "60 %",
        "80 %",
        "Les deux autres dossiers utiles à la recherche ont perdu une preuve avant la génération. Pour dépasser six succès justifiés, inspecte la sélection et la troncature du contexte.",
      ],
      [
        "Six of ten contexts contain all required evidence. If generation is perfect on those six, what is the ceiling here?",
        "60%",
        "80%",
        "Two more cases had useful retrieval but lost evidence before generation. To exceed six supported successes, inspect context selection and truncation.",
      ],
    ),
  },
  "project/2": {
    correct: 0,
    items: tr(
      [
        "Sur 100 requêtes, 94 durent 1 seconde et 6 durent 8 secondes. Quel est le p95 par rang supérieur ?",
        "8 s",
        "1 s",
        "Le rang 95 est maintenant le premier du groupe lent. Une seule observation déplacée suffit à faire basculer ce percentile sur cet échantillon.",
      ],
      [
        "Of 100 requests, 94 take 1 second and 6 take 8 seconds. What is the nearest-rank p95?",
        "8 s",
        "1 s",
        "Rank 95 is now the first slow request. Moving a single observation is enough to change this percentile in this sample.",
      ],
    ),
  },
};
// Small deterministic programs with an independently testable variation.
const Experiments = {
  "debutant/0": {
    code: 'messages = ["not urgent", "checkout down"]\npriority = [False, True]\ni = 1\nmatched = "urgent" in messages[i]\nprint(matched, priority[i])',
    instruction: tr(
      "Observe les deux décisions de la règle « urgent ». Change l’indice du message pour tester la panne sans mot-clé.",
      "Inspect the two decisions of the “urgent” rule. Change the message index to test the outage without a keyword.",
    ),
    expected: "False True",
    before: "1",
    after: "0",
    result: "True False",
  },
  "debutant/1": {
    code: "cutoff = 8 * 60\nevent = 478\nreceived = 484\nprint(event <= cutoff and received <= cutoff)",
    instruction: tr(
      "Les heures sont en minutes depuis minuit. Avance la réception du scan et vérifie s’il est disponible à huit heures.",
      "Times are minutes after midnight. Move receipt of the scan earlier and check availability at eight.",
    ),
    expected: "False",
    before: "484",
    after: "479",
    result: "True",
  },
  "debutant/2": {
    code: "total = 20\ncorrect = 14\ncopies = 8\nprint(100 * (correct - copies) // (total - copies))",
    instruction: tr(
      "Teste un lot où seulement six des réussites sont des copies. Observe le pourcentage entier sur les images inédites.",
      "Try a set where only six successes are duplicates. Read the whole-number percentage on unseen images.",
    ),
    expected: "50",
    before: "8",
    after: "6",
    result: "57",
  },
  "debutant/3": {
    code: "false_alarms = 6\nmissed = 1\nmiss_cost = 15\nprint(false_alarms * 4 + missed * miss_cost)",
    instruction: tr(
      "Double le coût d’une urgence oubliée. Que devient le coût total en euros si le classement reste identique ?",
      "Double the cost of a missed emergency. What is the new total in euros with identical predictions?",
    ),
    expected: "39",
    before: "15",
    after: "30",
    result: "54",
  },
  "debutant/4": {
    code: "weights = [6, 3, 1]\nprint(100 * weights[0] // sum(weights))",
    instruction: tr(
      "Les trois poids sont déjà exponentiés. Double le premier et observe sa part du total en pourcentage entier.",
      "The three weights are already exponentiated. Double the first and inspect its whole-number percentage of the total.",
    ),
    expected: "60",
    before: "6",
    after: "12",
    result: "75",
  },
  "debutant/5": {
    code: "expected_euros = 42\namount_cents = 700\nvalid = type(amount_cents) is int\nprint(valid and amount_cents == expected_euros * 100)",
    instruction: tr(
      "Compare le montant extrait en centimes au TTC attendu. Corrige seulement la valeur, puis teste aussi une chaîne de caractères.",
      "Compare extracted cents with the expected total. Correct just the value, then try a string too.",
    ),
    expected: "False",
    before: "700",
    after: "4200",
    result: "True",
  },
  "debutant/6": {
    code: "deadline = True\nfee = False\nprint(sum([deadline, fee]))",
    instruction: tr(
      "Chaque booléen représente une preuve vérifiée. Ajoute la preuve du tarif et recompte les faits établis.",
      "Each Boolean represents verified evidence. Supply the missing fee evidence and recount established facts.",
    ),
    expected: "1",
    before: "False",
    after: "True",
    result: "2",
  },
  "debutant/7": {
    code: "status = 599\nprint(500 <= status < 600)",
    instruction: tr(
      "Déplace le statut d’une unité pour vérifier si la borne supérieure appartient encore à la classe des erreurs serveur.",
      "Move the status up by one to test whether the upper bound still belongs to the server error class.",
    ),
    expected: "True",
    before: "599",
    after: "600",
    result: "False",
  },
  "debutant/8": {
    code: "pixels = 10\nthreads = 4\nblocks = (pixels + threads - 1) // threads\nprint(blocks, blocks * threads - pixels)",
    instruction: tr(
      "Simule la grille sans GPU. Modifie le nombre de pixels et lis le nombre de blocs, puis de threads inutilisés.",
      "Simulate the grid without a GPU. Change the pixel count and read the number of blocks followed by unused threads.",
    ),
    expected: "3 2",
    before: "10",
    after: "13",
    result: "4 3",
  },
  "module/0": {
    code: "x, y = 4, 3\nlength = (x*x + y*y) ** 0.5\nprint(round(100 * x / length))",
    instruction: tr(
      "Compare deux documents à la requête (1, 0). Le résultat est la similarité multipliée par cent, arrondie à l’entier.",
      "Compare two documents against query (1, 0). The output is similarity scaled by one hundred and rounded to an integer.",
    ),
    expected: "80",
    before: "4, 3",
    after: "3, 4",
    result: "60",
  },
  "module/1": {
    code: 'claims = ["duration", "fee"]\nrequired = ["duration", "fee", "notice"]\nprint(sum([fact in claims for fact in required]))',
    instruction: tr(
      "Remplace le fait tarifaire par une répétition de la durée. Compte les faits requis présents au moins une fois.",
      "Replace the fee with a repeated duration. Count required facts present at least once.",
    ),
    expected: "2",
    before: "fee",
    after: "duration",
    result: "1",
  },
  "module/2": {
    code: "attempts = [42, 42]\nrecorded = []\nfor key in attempts:\n    if key not in recorded:\n        recorded.append(key)\nprint(len(recorded))",
    instruction: tr(
      "Simule deux messages avec une clé d’opération. Change la deuxième clé. Ce contrôle en mémoire illustre le principe, une vraie écriture exige une garantie atomique et durable.",
      "Simulate two messages carrying an operation key. Change the second key. This in-memory check illustrates the principle. A real write needs durable, atomic enforcement.",
    ),
    expected: "1",
    before: "[42, 42]",
    after: "[42, 43]",
    result: "2",
  },
  "module/3": {
    code: "errors = [2, 2]\nsquared = [x*x for x in errors]\nprint(sum(squared) / len(errors))",
    instruction: tr(
      "Remplace les deux erreurs par celles du second modèle. Compare les moyennes des carrés, en minutes carrées.",
      "Use the second model’s errors. Compare the means of squared errors in squared minutes.",
    ),
    expected: "4.0",
    before: "2, 2",
    after: "1, 0",
    result: "0.5",
  },
  "module/4": {
    code: "w = 1\nrate = 0.1\nslope = 4 * (2*w - 6)\nw = w - rate * slope\nloss = (2*w - 6) ** 2\nprint(round(loss * 100))",
    instruction: tr(
      "Augmente le learning rate. La perte est affichée en centièmes pour faciliter la comparaison. Divise la sortie par cent.",
      "Increase the learning rate. The output shows loss in hundredths for comparison. Divide by one hundred.",
    ),
    expected: "64",
    before: "0.1",
    after: "0.5",
    result: "14400",
  },
  "module/5": {
    code: "rows = 8\ncols = 8\nrank = 2\nprint(rows * rank + rank * cols)",
    instruction: tr(
      "Change le rang LoRA. À quel moment le nombre de paramètres de l’adaptateur atteint-il celui de la matrice initiale ?",
      "Change the LoRA rank. When does the adapter parameter count reach that of the original matrix?",
    ),
    expected: "32",
    before: "rank = 2",
    after: "rank = 4",
    result: "64",
  },
  "module/6": {
    code: "first = 300\nlast = 800\ntokens = 11\nif tokens > 1:\n    print((last - first) // (tokens - 1))",
    instruction: tr(
      "Fais varier le nombre de tokens reçus pendant la même fenêtre. Le résultat est le délai moyen en millisecondes entières entre tokens.",
      "Change the number of tokens during the same window. The result is the mean gap in whole milliseconds.",
    ),
    expected: "50",
    before: "11",
    after: "6",
    result: "100",
  },
  "module/7": {
    code: 'allowed = [("read", 42)]\naction = "export"\nrecord = 42\nprint((action, record) in allowed)',
    instruction: tr(
      "Simule un contrôle côté serveur. Demande une lecture à la place de l’export puis essaie le dossier 43. Les droits sont fictifs.",
      "Simulate a server-side check. Ask to read instead of exporting, then try record 43. Permissions are synthetic.",
    ),
    expected: "False",
    before: "export",
    after: "read",
    result: "True",
  },
  "module/8": {
    code: "total_cents = 1200\nuseful = 80\nprint(round(total_cents / useful))",
    instruction: tr(
      "Réduis le nombre de réponses utiles à coût fixe. Compare le coût par succès en centimes entiers.",
      "Lower the number of useful replies at fixed cost. Compare cost per success in whole cents.",
    ),
    expected: "15",
    before: "80",
    after: "60",
    result: "20",
  },
  "expert/0": {
    code: 'queue = 1200\nincoming = 0\nnet = 100 - incoming\nif net > 0:\n    print((queue + net - 1) // net)\nelse:\n    print("no drain")',
    instruction: tr(
      "Fais arriver de nouvelles demandes pendant la vidange. Observe le temps en secondes entières puis teste une arrivée égale au débit.",
      "Add arrivals while draining the queue. Observe the time in whole seconds, then try matching the departure rate.",
    ),
    expected: "12",
    before: "incoming = 0",
    after: "incoming = 80",
    result: "60",
  },
  "expert/1": {
    code: "tokens = 4096\nlayers = 32\nkv_heads = 8\nper_token = 2 * layers * kv_heads * 128 * 2\nprint(tokens * per_token // (1024 ** 2))",
    instruction: tr(
      "Ajoute 256 positions. Le résultat en Mio représente une séquence, sans fragmentation, partage ni métadonnées.",
      "Add 256 positions. The result in MiB covers one sequence without fragmentation, sharing or metadata.",
    ),
    expected: "512",
    before: "4096",
    after: "4352",
    result: "544",
  },
  "expert/2": {
    code: "intensity = 30\nbandwidth = 2\npeak = 120\nprint(min(peak, bandwidth * intensity))",
    instruction: tr(
      "Triple le nombre de FLOP par octet. Observe la borne en TFLOP/s et identifie la ressource qui la fixe désormais.",
      "Triple the FLOP count per byte. Read the TFLOP/s bound and identify which resource sets it now.",
    ),
    expected: "60",
    before: "30",
    after: "90",
    result: "120",
  },
  "expert/3": {
    code: "start = 10\narrivals = [0, 4, 8]\nend = start + 7\nprint([end - t for t in arrivals])",
    instruction: tr(
      "Avance le départ du batch à l’arrivée de la troisième demande. Garde la même durée de calcul et compare les trois latences en ms.",
      "Start the batch when the third request arrives. Keep the same processing time and compare the three latencies in ms.",
    ),
    expected: "[17, 13, 9]",
    before: "10",
    after: "8",
    result: "[15, 11, 7]",
  },
  "expert/4": {
    code: "a = 200\nb = 300\nafter_join = 400\nprint(max(a, b) + after_join)",
    instruction: tr(
      "Raccourcis la branche B et mesure le nouveau temps total en ms. Les deux branches partent au même instant.",
      "Shorten branch B and read the new total time in ms. Both branches start together.",
    ),
    expected: "700",
    before: "300",
    after: "150",
    result: "600",
  },
  "expert/5": {
    code: "words = 6\nsubstitutions = 1\ndeletions = 0\ninsertions = 1\nerrors = substitutions + deletions + insertions\nprint(round(100 * errors / words))",
    instruction: tr(
      "Multiplie les insertions sur la même référence. Le WER est affiché en pourcentage arrondi. Observe le franchissement de 100 %.",
      "Add insertions against the same reference. The output rounds WER to a whole percentage. Watch it cross 100%.",
    ),
    expected: "33",
    before: "insertions = 1",
    after: "insertions = 6",
    result: "117",
  },
  "expert/6": {
    code: "baseline_errors = 95\ncanary_errors = 40\nrequests = 10000\nprint((baseline_errors + canary_errors) * 10000 // requests)",
    instruction: tr(
      "Réduis les erreurs du canary à effectif inchangé. Le résultat est le taux global en points de base. Cent points de base valent un point de pourcentage.",
      "Reduce canary errors without changing volume. The result is the overall error rate in basis points. One hundred basis points equal one percentage point.",
    ),
    expected: "135",
    before: "40",
    after: "10",
    result: "105",
  },
  "expert/7": {
    code: "budget = 100\nfailed = 60\nslow_success = 45\nprint(budget - failed - slow_success)",
    instruction: tr(
      "Réduis les succès trop lents sans toucher aux échecs. Un solde négatif indique de combien le budget est dépassé.",
      "Reduce slow successes without changing failures. A negative balance shows how far you exceeded the budget.",
    ),
    expected: "-5",
    before: "45",
    after: "35",
    result: "5",
  },
  "cloud/aws": {
    code: 'tenant = "A"\ndocs = [(1, "A"), (2, "B"), (3, None)]\nprint([i for i, owner in docs if owner == tenant])',
    instruction: tr(
      "Simule le filtrage sur trois passages fictifs. Change de client et vérifie que le passage sans propriétaire reste exclu. Aucun appel AWS.",
      "Simulate filtering three synthetic passages. Switch tenants and verify the unowned passage stays excluded. No AWS calls.",
    ),
    expected: "[1]",
    before: 'tenant = "A"',
    after: 'tenant = "B"',
    result: "[2]",
  },
  "cloud/azure": {
    code: 'a = [1]\nb = [2, 2]\ndef score(ranks):\n    return sum([1 / (60 + r) for r in ranks])\nprint("A" if score(a) > score(b) else "B")',
    instruction: tr(
      "Ajoute une apparition de A au premier rang de la deuxième liste. Le programme affiche le gagnant de cette fusion non pondérée, calculée localement.",
      "Add A at the top of the second list. The code displays the winner of this locally computed unweighted fusion.",
    ),
    expected: "B",
    before: "[1]",
    after: "[1, 1]",
    result: "A",
  },
  "cloud/gcp": {
    code: "tasks = 100\nfailed = 30\nretries = 2\nprint(tasks + failed * retries)",
    instruction: tr(
      "Réduis le nombre de retries sur les trente tâches en échec. La sortie donne la borne des appels, sans contacter le fournisseur.",
      "Reduce retries for the thirty failed jobs. The result bounds the calls without contacting a provider.",
    ),
    expected: "160",
    before: "retries = 2",
    after: "retries = 1",
    result: "130",
  },
  "project/0": {
    code: 'train = ["A"]\ntest = ["B"]\nprint(any([shop in train for shop in test]))',
    instruction: tr(
      "Insère un magasin déjà connu dans le test. True indique un chevauchement des groupes à corriger avant l’évaluation.",
      "Add a known store to the test set. True indicates group overlap to fix before evaluation.",
    ),
    expected: "False",
    before: '["B"]',
    after: '["B", "A"]',
    result: "True",
  },
  "project/1": {
    code: "questions = 10\nretrieved = 8\ncomplete = 6\nsuccess = 5\nif 0 <= success <= complete <= retrieved <= questions:\n    print(100 * success // questions)",
    instruction: tr(
      "Augmente le nombre de bonnes réponses sans dépasser les contextes complets. La sortie donne le pourcentage de réussite de bout en bout.",
      "Increase correct answers within the available complete contexts. The output gives end-to-end success as a percentage.",
    ),
    expected: "50",
    before: "success = 5",
    after: "success = 6",
    result: "60",
  },
  "project/2": {
    code: "slow = 5\ntimes = [1] * (100 - slow) + [8] * slow\nrank = (95 * len(times) + 99) // 100\nprint(sorted(times)[rank - 1])",
    instruction: tr(
      "Remplace une seule durée rapide par une durée lente. Observe le p95 en secondes avec la convention du rang supérieur.",
      "Replace a single fast observation with a slow one. Watch the nearest-rank p95 in seconds.",
    ),
    expected: "1",
    before: "slow = 5",
    after: "slow = 6",
    result: "8",
  },
};
function experimentSteps(experiment) {
  const { instruction, expected, before, after, result } = experiment;
  return `<p>${e(instruction)}</p>
<p>${tr("Lance le programme avec ses valeurs de départ. Tu dois lire", "Run the original program. Expect")} <code>${e(expected)}</code>.</p>
<p>${tr("Remplace la première occurrence de", "Replace the first occurrence of")} <code>${e(before)}</code> ${tr("par", "with")} <code>${e(after)}</code> ${tr("puis relance le programme.", "and run it again.")}</p>
<details class="pyHelp"><summary>${tr("Vérifier le second résultat", "Check the second result")}</summary><p>${tr("Sortie attendue après modification", "Expected output after the change")} · <code>${e(result)}</code></p></details>`;
}
