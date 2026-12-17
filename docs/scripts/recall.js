// Native MathML. Each reminder belongs to one worked step and opens on demand.
const Recall = (() => {
  const mi = (s) => "<mi>" + s + "</mi>",
    op = (s) => "<mo>" + s + "</mo>",
    row = (s) => "<mrow>" + s + "</mrow>";
  const sub = (s, i) =>
    "<msub>" +
    mi(s) +
    (i === "t+1"
      ? row(mi("t") + op("+") + num(1))
      : /^\d+$/.test(i)
        ? num(i)
        : mi(i)) +
    "</msub>";
  const pow = (base, exponent) =>
    "<msup>" + row(base) + row(exponent) + "</msup>";
  const num = (n) => "<mn>" + n + "</mn>",
    frac = (a, b) => "<mfrac>" + row(a) + row(b) + "</mfrac>";
  const times = op("×"),
    plus = op("+"),
    minus = op("−"),
    eq = op("="),
    sum = op("∑");
  const ceil = (x) => op("⌈") + x + op("⌉"),
    group = (x) => op("(") + x + op(")"),
    norm = (x) => op("‖") + mi(x) + op("‖");
  const exp = (i) => pow(mi("e"), sub("z", i));
  const entries = {
    "debutant/2": {
      chapter: 3,
      expression: mi("a") + eq + frac(mi("C"), mi("N")),
      copy: tr(
        [
          "Accuracy sur les cas inédits",
          "N compte les images inédites et C celles lues correctement parmi elles. Le taux a exige au moins une image. Retire les copies du numérateur et du dénominateur.",
          "Les huit copies étaient toutes réussies. Il reste 14 − 8 = 6 réussites sur 20 − 8 = 12 images. On passe de 70 % à 50 %, une baisse de 20 points de pourcentage.",
        ],
        [
          "Accuracy on unseen cases",
          "N counts unseen images. C counts correct readings among those images. The rate a requires at least one image. Remove copies from both counts.",
          "All eight duplicates were read correctly. That leaves 14 − 8 = 6 successes on 20 − 8 = 12 images. Accuracy falls from 70% to 50%, a drop of 20 percentage points.",
        ],
      ),
    },
    "debutant/3": {
      chapter: 2,
      expression:
        mi("P") +
        eq +
        frac(mi("TP"), mi("TP") + plus + mi("FP")) +
        op(",") +
        mi("R") +
        eq +
        frac(mi("TP"), mi("TP") + plus + mi("FN")),
      copy: tr(
        [
          "Precision et recall",
          "TP compte les urgences détectées, FP les fausses alertes et FN les urgences oubliées. Pour P, pars des alertes envoyées. Pour R, pars des urgences réelles.",
          "P = 4 / (4 + 6) = 40 %. R = 4 / (4 + 1) = 80 %. Sans alerte, le dénominateur de P vaut zéro. Une bibliothèque peut imposer une convention, à préciser dans le rapport.",
        ],
        [
          "Precision and recall",
          "TP counts detected emergencies, FP false alarms and FN missed emergencies. For P start with alerts sent. For R start with actual emergencies.",
          "P = 4 / (4 + 6) = 40%. R = 4 / (4 + 1) = 80%. With no alerts the denominator of P is zero. Document any convention used by the reporting library.",
        ],
      ),
    },
    "debutant/4": {
      chapter: 2,
      expression:
        sub("p", "i") +
        eq +
        frac(exp("i"), "<msub>" + sum + mi("j") + "</msub>" + exp("j")),
      copy: tr(
        [
          "Softmax et prochain token",
          "Le logit zᵢ est le score brut du candidat i. L’exponentielle e élevée à ce score donne un poids positif. Le symbole ∑ additionne ces poids pour tous les candidats j. La division donne la probabilité pᵢ.",
          "Avec des logits ln(6), ln(3) et ln(1), les exponentielles valent 6, 3 et 1. Le premier token reçoit 6 / 10 = 60 %. Les poids 6, 3 et 1 ne sont pas eux-mêmes les logits.",
        ],
        [
          "Softmax and the next token",
          "The logit zᵢ is the raw score for candidate i. Raising e to that score gives a positive weight. The sum sign ∑ adds the weights over all candidates j. Dividing by that sum gives probability pᵢ.",
          "For logits ln(6), ln(3) and ln(1), the exponentials are 6, 3 and 1. The first token gets 6 / 10 = 60%. The weights 6, 3 and 1 are distinct from the original logits.",
        ],
      ),
    },
    "debutant/8": {
      chapter: 3,
      expression: mi("B") + eq + ceil(frac(mi("N"), mi("T"))),
      copy: tr(
        [
          "Taille de la grille CUDA",
          "Dans une grille à une dimension, on lance un thread par pixel utile. N est le nombre de pixels et T le nombre de threads par bloc. Les crochets ⌈ ⌉ arrondissent au prochain entier si nécessaire pour obtenir B blocs.",
          "Pour 10 pixels et 4 threads par bloc, 10 / 4 = 2,5. Il faut trois blocs. La condition i < N autorise seulement les indices 0 à 9 à écrire.",
        ],
        [
          "CUDA grid size",
          "In a one-dimensional grid, each useful thread handles one pixel. N counts pixels and T counts threads per block. The ceiling brackets ⌈ ⌉ round up when needed to obtain B blocks.",
          "With 10 pixels and 4 threads per block, 10 / 4 = 2.5. We need three blocks. The guard i < N allows only indices 0 through 9 to write.",
        ],
      ),
    },
    "module/0": {
      chapter: 2,
      expression:
        mi("s") +
        eq +
        frac(mi("q") + op("·") + mi("d"), norm("q") + times + norm("d")),
      copy: tr(
        [
          "Similarité cosinus",
          "q représente la requête et d le document. Le point désigne le produit scalaire, obtenu en multipliant les coordonnées correspondantes puis en les additionnant. Les doubles barres indiquent la norme euclidienne. Les deux vecteurs doivent être non nuls.",
          "Pour (1, 0) et (4, 3), le produit vaut 4. La longueur du second vecteur vaut √(4² + 3²) = 5. Donc s = 4 / (1 × 5) = 0,8. Ce score ne donne aucune probabilité de validité.",
        ],
        [
          "Cosine similarity",
          "q represents the query and d the document. The dot denotes a dot product, the sum of products of matching coordinates. Double bars denote Euclidean length. Both vectors must have nonzero length.",
          "For (1, 0) and (4, 3) the dot product is 4. The second vector has length √(4² + 3²) = 5. So s = 4 / (1 × 5) = 0.8. The score gives no probability of validity.",
        ],
      ),
    },
    "module/1": {
      chapter: 2,
      expression:
        mi("F") +
        eq +
        frac(mi("S"), mi("A")) +
        op(",") +
        mi("C") +
        eq +
        frac(mi("H"), mi("N")),
      copy: tr(
        [
          "Deux dénominateurs pour évaluer la réponse",
          "Dans cette grille, A compte les affirmations produites et S les affirmations justifiées. N est le nombre de faits attendus et H le nombre de ces faits correctement restitués, chacun compté une seule fois.",
          "Ici, la fidélité F vaut 2 / 2 = 100 %. La couverture C vaut 2 / 3, soit environ 66,7 %. En cas de refus sans affirmation, note la fidélité comme non définie et évalue le refus séparément.",
        ],
        [
          "Two denominators for scoring an answer",
          "In this rubric A counts generated claims and S supported claims. N counts required facts and H counts the required facts reported correctly, each counted once.",
          "Faithfulness F is 2 / 2 = 100%. Coverage C is 2 / 3, about 66.7%. For a refusal with no claims, leave faithfulness unscored and assess the refusal separately.",
        ],
      ),
    },
    "module/3": {
      chapter: 2,
      expression:
        mi("MSE") +
        eq +
        frac(num(1), mi("n")) +
        "<msubsup>" +
        sum +
        row(mi("i") + eq + num(1)) +
        mi("n") +
        "</msubsup>" +
        pow(sub("ε", "i"), num(2)),
      copy: tr(
        [
          "Erreur quadratique moyenne",
          "Pour chacun des n trajets, εᵢ représente la durée prédite moins la durée réelle. ∑ additionne les carrés des écarts. Diviser par n donne une moyenne exprimée en minutes carrées.",
          "Avec des écarts de 2 et 2 minutes en valeur absolue, on obtient (4 + 4) / 2 = 4 min². Avec 1 et 0, on obtient 0,5 min². La racine carrée de cette seconde moyenne vaut environ 0,71 minute.",
        ],
        [
          "Mean squared error",
          "For each of n trips, εᵢ is the predicted duration minus the actual duration. The sum ∑ adds the squared errors. Dividing by n gives an average in squared minutes.",
          "Absolute errors of 2 and 2 minutes give (4 + 4) / 2 = 4 min². With 1 and 0, the result is 0.5 min². The square root of that second mean is about 0.71 minutes.",
        ],
      ),
    },
    "module/4": {
      chapter: 3,
      expression:
        sub("w", "t+1") +
        eq +
        sub("w", "t") +
        minus +
        mi("η") +
        times +
        frac(mi("d") + mi("L"), mi("d") + mi("w")) +
        group(sub("w", "t")),
      copy: tr(
        [
          "Une étape de descente de gradient",
          "Au pas t, w est le poids. η est le learning rate, qui règle la taille de l’ajustement. La dérivée dL/dw indique la pente de la perte L. Pour L(w) = (2w − 6)², on obtient 2(2w − 6) × 2 par la règle de la chaîne.",
          "En w = 1, la pente vaut −16. Avec η = 0,1, le nouveau poids vaut 1 − 0,1 × (−16) = 2,6. Vérifie en remplaçant w dans la perte. (5,2 − 6)² donne 0,64.",
        ],
        [
          "One step of gradient descent",
          "At step t, w is the weight. The learning rate η scales the update. The derivative dL/dw is the slope of loss L. For L(w) = (2w − 6)² the chain rule gives 2(2w − 6) × 2.",
          "At w = 1 the slope is −16. With η = 0.1, the new weight is 1 − 0.1 × (−16) = 2.6. Substitute into the loss to check. (5.2 − 6)² gives 0.64.",
        ],
      ),
    },
    "module/5": {
      chapter: 3,
      expression:
        mi("N") + eq + mi("r") + times + group(mi("m") + plus + mi("n")),
      copy: tr(
        [
          "Combien de paramètres pour LoRA ?",
          "Pour une matrice de m lignes et n colonnes, l’adaptateur utilise deux matrices de tailles m × r et r × n. Le rang de leur produit est au plus r. Ici N compte les éléments ajustables de ces seules matrices, hors biais.",
          "Avec m = n = 8 et r = 2, les deux matrices totalisent 32 paramètres contre 64 dans la matrice initiale. À r = 4, les comptes deviennent égaux. Les poids gelés occupent toujours de la mémoire.",
        ],
        [
          "Counting LoRA parameters",
          "For a matrix with m rows and n columns, the adapter uses two matrices of shapes m × r and r × n. Their product has rank at most r. Here N counts trainable entries in these matrices only, excluding biases.",
          "With m = n = 8 and r = 2, the matrices have 32 parameters compared with 64 in the original matrix. At r = 4 the counts match. Frozen weights still occupy memory.",
        ],
      ),
    },
    "module/6": {
      chapter: 3,
      expression:
        mi("TPOT") +
        eq +
        frac(sub("t", "N") + minus + sub("t", "1"), mi("N") + minus + num(1)),
      copy: tr(
        [
          "Temps moyen entre tokens",
          "t₁ et tₙ sont les instants de réception du premier et du dernier token, sur la même horloge. N compte les tokens de sortie. Entre N tokens, il y a N − 1 intervalles. Il en faut au moins un.",
          "Si le premier arrive à 300 ms et le onzième à 800 ms, (800 − 300) / 10 donne 50 ms par intervalle. Si le client reçoit plusieurs tokens par événement, mesure aussi les pauses visibles entre événements.",
        ],
        [
          "Average time between tokens",
          "t₁ and tₙ are the arrival times of the first and last token on the same clock. N counts output tokens. There are N − 1 gaps between N tokens. We need at least one gap.",
          "If the first token arrives at 300 ms and the eleventh at 800 ms, (800 − 300) / 10 gives 50 ms per gap. If the client receives several tokens per event, measure visible pauses between events too.",
        ],
      ),
    },
    "module/8": {
      chapter: 3,
      expression: mi("c") + eq + frac(mi("C"), mi("U")),
      copy: tr(
        [
          "Coût par réponse utile",
          "C regroupe les coûts retenus sur une période, y compris les tentatives infructueuses. U compte les réponses jugées utiles sur le même périmètre. Pour comparer deux versions, garde les mêmes critères et le même ensemble de demandes.",
          "Avec 12 € et 80 réponses utiles, c vaut 0,15 € par réponse utile. Diviser par les 100 demandes donnerait 0,12 € par demande reçue. Si U est nul, le coût unitaire utile est indéfini.",
        ],
        [
          "Cost per useful answer",
          "C is total cost in scope for the window, including failed attempts. U counts useful answers for the same scope. Use identical criteria and the same workload to compare versions.",
          "With €12 and 80 useful replies, c is €0.15 per useful answer. Dividing by all 100 requests gives €0.12 per incoming request. With zero useful answers, the first unit cost cannot be computed.",
        ],
      ),
    },
    "expert/0": {
      chapter: 3,
      expression:
        mi("Q") + eq + sub("Q", "0") + plus + mi("A") + minus + mi("D"),
      copy: tr(
        [
          "Bilan des demandes en attente",
          "Q₀ est la file initiale, A les entrées admises dans la file et D les sorties de cette file. Q est le stock final. Compte les départs vers le service et ajoute les abandons si le système en autorise.",
          "Sans abandon et en partant de zéro, 7 200 entrées et 6 000 départs laissent 1 200 demandes en file. À 100 départs par seconde, sans nouvelles entrées, la file se vide en 12 secondes. Les dernières demandes peuvent encore être en traitement.",
        ],
        [
          "Queue balance",
          "Q₀ is the starting queue, A counts admissions to it and D counts departures from it. Q is the final queue. Count departures when service starts and account separately for any cancellations that also remove queued requests.",
          "With no cancellations and an empty start, 7,200 arrivals and 6,000 departures leave 1,200 waiting. At 100 departures per second and no new arrivals, the queue drains in 12 seconds. The final requests may still be in service.",
        ],
      ),
    },
    "expert/1": {
      chapter: 2,
      expression:
        mi("M") +
        eq +
        [num(2), mi("L"), mi("H"), mi("d"), mi("b"), mi("T")].join(times),
      copy: tr(
        [
          "Mémoire brute du KV cache",
          "L compte les couches, H les têtes KV par couche, d les composantes par tête et b les octets par composante. T est le nombre de positions conservées. Le facteur 2 compte clé et valeur, de même taille ici. M est exprimée en octets.",
          "Avec 32 couches, 8 têtes KV, 128 composantes et 2 octets, chaque position coûte 131 072 octets. Pour 4 096 positions, M = 536 870 912 octets. Divise par 1 024³ pour obtenir 0,5 Gio. Cette estimation exclut les blocs partiellement remplis, les métadonnées et le partage.",
        ],
        [
          "Raw KV cache size",
          "L counts layers, H counts KV heads per layer, d counts components per head and b is bytes per component. T counts retained positions. The factor 2 covers keys and values of equal size here. M is in bytes.",
          "With 32 layers, 8 KV heads, 128 components and 2 bytes each, a position costs 131,072 bytes. For 4,096 positions, M = 536,870,912 bytes. Divide by 1,024³ to get 0.5 GiB. This estimate ignores block rounding, metadata and sharing.",
        ],
      ),
    },
    "expert/2": {
      chapter: 3,
      expression:
        mi("P") +
        op("≤") +
        mi("min") +
        group(sub("P", "max") + op(",") + mi("B") + times + mi("I")),
      copy: tr(
        [
          "Le plafond Roofline",
          "P est le débit de calcul. Pmax est le pic pour la précision choisie. B est la bande passante en octets par seconde et I le nombre d’opérations par octet transféré à ce niveau de mémoire. Le plus petit plafond limite le débit.",
          "2 × 10¹² octets/s multipliés par 30 FLOP par octet donnent 60 × 10¹² FLOP/s. Face à un pic de 120 TFLOP/s, la borne vaut donc 60 TFLOP/s. Les dépendances et la synchronisation peuvent encore réduire le débit observé.",
        ],
        [
          "The Roofline bound",
          "P is computational throughput. Pmax is peak throughput at the chosen precision. B is bandwidth in bytes per second and I is operations per byte transferred at that memory level. The lower ceiling constrains throughput.",
          "2 × 10¹² bytes/s times 30 FLOP per byte gives 60 × 10¹² FLOP/s. With a 120 TFLOP/s peak, the upper bound is 60 TFLOP/s. Dependencies and synchronization can further reduce observed throughput.",
        ],
      ),
    },
    "expert/3": {
      chapter: 2,
      expression:
        sub("L", "i") +
        eq +
        group(mi("s") + minus + sub("a", "i")) +
        plus +
        group(mi("f") + minus + mi("s")),
      copy: tr(
        [
          "Latence de chaque requête du batch",
          "aᵢ est l’arrivée de la requête i, s le démarrage du batch et f sa fin commune. Lᵢ additionne le temps en file puis la durée du traitement. Les trois instants utilisent la même horloge.",
          "Pour la deuxième requête, arrivée à 4 ms, le batch démarre à 10 ms et finit à 17 ms. On trouve (10 − 4) + (17 − 10) = 13 ms. La dernière, arrivée à 8 ms, reste seulement 9 ms dans le système.",
        ],
        [
          "Latency of each request in a batch",
          "aᵢ marks the arrival of request i, s the batch start and f the common finish. Lᵢ adds queue time and processing time. All timestamps use the same clock.",
          "For the second request, arriving at 4 ms, the batch starts at 10 ms and ends at 17 ms. We get (10 − 4) + (17 − 10) = 13 ms. The last arrival at 8 ms spends only 9 ms in the system.",
        ],
      ),
    },
    "expert/4": {
      chapter: 3,
      expression:
        mi("T") +
        eq +
        mi("max") +
        group(mi("A") + op(",") + mi("B")) +
        plus +
        mi("C"),
      copy: tr(
        [
          "Chemin critique avec deux branches",
          "A et B désignent les durées de deux opérations lancées simultanément. C attend la fin des deux. T est le temps total dans ce graphe, sans autre délai. Si les départs sont décalés, compare les instants de fin.",
          "Pour A = 200 ms, B = 300 ms et C = 400 ms, T vaut 700 ms. Réduire B à 150 ms fait passer T à 600 ms. Le gain est de 100 ms car A devient la branche qui termine en dernier.",
        ],
        [
          "Critical path with two branches",
          "A and B are durations of operations starting together. C waits for both. T is the elapsed time in this graph with no other delays. If starts differ, compare finish times instead.",
          "With A = 200 ms, B = 300 ms and C = 400 ms, T is 700 ms. Reducing B to 150 ms brings T down to 600 ms. The gain is 100 ms because A now finishes last.",
        ],
      ),
    },
    "expert/5": {
      chapter: 3,
      expression:
        mi("WER") +
        eq +
        frac(mi("S") + plus + mi("D") + plus + mi("I"), mi("N")),
      copy: tr(
        [
          "Word error rate",
          "Sur un alignement de coût minimal avec coûts unitaires, S compte les substitutions, D les suppressions et I les insertions. N compte les mots de référence après normalisation. Il faut une référence non vide pour ce ratio.",
          "Une substitution et une insertion sur six mots donnent (1 + 0 + 1) / 6 ≈ 33,3 %. Les insertions peuvent porter le WER au-delà de 100 %. Pour un corpus, additionne les erreurs puis divise par le total des mots de référence.",
        ],
        [
          "Word error rate",
          "For a minimum-cost alignment with unit costs, S counts substitutions, D deletions and I insertions. N counts normalized reference words. This ratio needs a nonempty reference.",
          "One substitution and one insertion over six words give (1 + 0 + 1) / 6 ≈ 33.3%. Insertions can bring WER above 100%. For a corpus, sum the errors and divide by the total number of reference words.",
        ],
      ),
    },
    "expert/6": {
      chapter: 2,
      expression: mi("R") + eq + frac(sub("p", "c"), sub("p", "b")),
      copy: tr(
        [
          "Rapport des taux d’erreur",
          "p_c représente le taux observé sur le canary et p_b celui de la version de référence. R compare les deux sur la même définition d’échec et la même fenêtre. Il exige un taux de référence non nul.",
          "40 échecs sur 500 donnent 8 %. Avec 1 % sur la référence, R vaut 8 et l’écart absolu vaut 7 points. Le rapport décrit les observations. Vérifie la répartition des clients et l’incertitude avant d’attribuer l’écart au changement.",
        ],
        [
          "Error rate ratio",
          "p_c is the canary error rate and p_b is the baseline error rate. R compares them over the same window and failure definition. It requires a nonzero baseline rate.",
          "40 failures out of 500 give 8%. Against a 1% baseline, R is 8 and the absolute difference is 7 percentage points. The ratio describes observations. Check traffic assignment and uncertainty before attributing the difference to the change.",
        ],
      ),
    },
    "expert/7": {
      chapter: 3,
      expression:
        mi("B") + eq + mi("N") + times + group(num(1) + minus + mi("s")),
      copy: tr(
        [
          "Budget d’erreur en nombre de requêtes",
          "N compte les requêtes éligibles sur la fenêtre et s est le SLO exprimé entre 0 et 1. Le produit donne le budget théorique B. Pour une limite entière, prends la partie entière inférieure sans arrondir en faveur du service.",
          "Pour 100 000 requêtes et s = 0,999, B vaut 100. Les 60 échecs et les 45 succès lents sont disjoints. Les 105 mauvaises requêtes consomment 105 % du budget. Le taux de bonnes requêtes est de 99,895 %.",
        ],
        [
          "Request-based error budget",
          "N counts eligible requests in the window and s is the SLO as a fraction between 0 and 1. Their expression gives the theoretical budget B. For an integer limit, round down so the target is still met.",
          "For 100,000 requests and s = 0.999, B is 100. The 60 failures and 45 slow successes are disjoint. The 105 bad requests consume 105% of the budget. The good request rate is 99.895%.",
        ],
      ),
    },
    "cloud/azure": {
      chapter: 3,
      expression:
        mi("S") +
        group(mi("d")) +
        eq +
        "<munder>" +
        sum +
        row(mi("j") + op("∈") + mi("J") + group(mi("d"))) +
        "</munder>" +
        frac(num(1), mi("k") + plus + sub("r", "j") + group(mi("d"))),
      copy: tr(
        [
          "Reciprocal Rank Fusion",
          "J(d) est l’ensemble des listes qui contiennent le document d. Pour chacune, rⱼ(d) est son rang à partir de 1. ∑ additionne les contributions sans pondération dans cet exemple. k est une constante de fusion, choisie ici égale à 60.",
          "A n’est classé que dans une liste, au premier rang. S(A) = 1 / 61 ≈ 0,0164. B est deuxième dans deux listes. S(B) = 2 / 62 ≈ 0,0323. La présence dans deux listes suffit à inverser leur ordre.",
        ],
        [
          "Reciprocal Rank Fusion",
          "J(d) is the set of lists containing document d. In each list rⱼ(d) is its rank starting at 1. The sum ∑ combines contributions without weighting in this example. The fusion constant k is set to 60 here.",
          "A ranks first in a single list. S(A) = 1 / 61 ≈ 0.0164. B ranks second in both lists. S(B) = 2 / 62 ≈ 0.0323. Appearing twice is enough to reverse their order.",
        ],
      ),
    },
    "cloud/gcp": {
      chapter: 2,
      expression:
        sub("A", "max") + eq + mi("N") + plus + mi("F") + times + mi("r"),
      copy: tr(
        [
          "Borne du nombre d’appels",
          "N est le nombre de premières tentatives, F le nombre de celles qui échouent et r le nombre maximal de retries autorisés après chaque premier échec. La borne suppose une seule couche de reprise et une requête par tentative.",
          "100 premières tentatives et 30 échecs avec deux retries donnent au plus 100 + 30 × 2 = 160 appels. Si les 30 réussissent au premier retry, on en compte seulement 130.",
        ],
        [
          "Upper bound on calls",
          "N counts initial attempts, F counts initial failures and r is the maximum number of retries allowed after each initial failure. The bound assumes a single retry layer and one request per attempt.",
          "100 initial attempts and 30 failures with two retries allow at most 100 + 30 × 2 = 160 calls. If all 30 succeed on the first retry, the actual count is 130.",
        ],
      ),
    },
    "project/1": {
      chapter: 3,
      expression:
        frac(mi("S"), mi("N")) +
        eq +
        frac(mi("A"), mi("N")) +
        times +
        frac(mi("C"), mi("A")) +
        times +
        frac(mi("S"), mi("C")),
      copy: tr(
        [
          "Décomposer la réussite de bout en bout",
          "Sur N questions, A ont les preuves parmi les candidats. Parmi elles C les gardent dans le contexte, puis S produisent une réponse justifiée. Ces groupes sont emboîtés. Les dénominateurs doivent être non nuls.",
          "8/10 × 6/8 × 5/6 = 5/10. Les effectifs intermédiaires se simplifient. Aucune hypothèse d’indépendance n’est nécessaire. Même une génération parfaite sur les six contextes complets plafonne ici à six réussites sur dix.",
        ],
        [
          "Breaking down end-to-end success",
          "Of N questions, A have the evidence among candidates. Of those, C keep it in context, then S yield supported answers. The groups are nested. Every denominator must be nonzero.",
          "8/10 × 6/8 × 5/6 = 5/10. Intermediate counts cancel. No independence assumption is needed. Even perfect generation on all six complete contexts can deliver only six successes out of ten here.",
        ],
      ),
    },
    "project/2": {
      chapter: 2,
      expression: mi("r") + eq + ceil(mi("p") + times + mi("N")),
      copy: tr(
        [
          "Percentile par rang supérieur",
          "Trie N durées par ordre croissant. p est la fraction visée, strictement positive et au plus égale à 1. Les crochets ⌈ ⌉ arrondissent vers le haut. Lis la valeur au rang r en commençant à 1. Certaines bibliothèques utilisent plutôt une interpolation.",
          "À p = 0,95 et N = 100, lis la durée numéro 95. Sur les cinq requêtes du canary, 0,95 × 5 = 4,75 donne le rang 5. On compare donc ici 1 s pour l’ensemble et 8 s pour le canary.",
        ],
        [
          "Nearest-rank percentile",
          "Sort N durations in ascending order. The target fraction p must be greater than zero and at most 1. Ceiling brackets ⌈ ⌉ round up. Read the value at rank r starting at 1. Some libraries use interpolation instead.",
          "With p = 0.95 and N = 100, read duration number 95. For the five canary requests, 0.95 × 5 = 4.75 gives rank 5. Here we compare 1 s across all requests with 8 s in the canary.",
        ],
      ),
    },
  };
  function render(route, i) {
    const x = entries[route];
    if (!x || x.chapter !== i) return "";
    const [title, symbols, example] = x.copy;
    return `<details class="mathRecall" id="lesson-equation">
<summary><span aria-hidden="true">∑</span><span><small>${tr("Rappel mathématique facultatif", "Optional math refresher")}</small>${e(title)}</span>${I("down", 18)}</summary>
<div class="equation"><math display="block">${row(x.expression)}</math></div>
<p>${e(symbols)}</p><p><strong>${tr("Application", "Worked calculation")}</strong> ${e(example)}</p></details>`;
  }
  return { entries, render };
})();
