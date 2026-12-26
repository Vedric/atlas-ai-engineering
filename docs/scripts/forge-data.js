// Atlas Forge: original, reproducible Python repair projects.
// All inputs are synthetic and shared across the two languages.
const ForgeData = (() => {
  const T = tr;
  const c = (fr,en,args,expected) => ({name:T(fr,en),args,expected});
  const g = (fr,en,detailFr,detailEn,cases) => ({name:T(fr,en),detail:T(detailFr,detailEn),cases});
  const doc = (id,tenant,allowed,terms) => [id,tenant,allowed,terms];
  const corpus = [doc(11,"acme",true,["policy"]),doc(91,"other",true,["policy","refund"]),doc(12,"acme",false,["policy","refund"]),doc(13,"acme",true,["refund","policy"]),doc(14,"acme",true,["shipping"])];
  const items = [
    {
      id:"aegis", icon:"layers", level:T("Intermédiaire","Intermediate"), file:"retrieval.py", fn:"retrieve", tag:"AI SECURITY · RAG",
      title:T("Réparer un moteur RAG multi-tenant","Repair a multi-tenant RAG retriever"),
      brief:T("Une application RH SaaS renvoie des clauses appartenant à un autre client. Le retriever utilise un classement lexical très simplifié. Tu interviens sur le filtre avant que les passages ne soient transmis au modèle.","A SaaS HR application returns clauses belonging to a different customer. The retriever uses a deliberately simplified lexical ranking. Fix the filter before passages reach the model."),
      contract:T("retrieve(tenant, query, docs, limit) renvoie les IDs des passages autorisés du tenant authentifié. Un document vaut [id, tenant, autorisé, termes]. Score = nombre de termes distincts communs à la requête et au document. Exclure les scores nuls, trier par score décroissant puis ID croissant, appliquer limit après filtrage. Une limite non positive renvoie []. Les chaînes et IDs des données sont déjà validés.","retrieve(tenant, query, docs, limit) returns passage IDs authorized for the authenticated tenant. Documents are [id, tenant, allowed, terms]. Score = number of distinct query/document terms in common. Exclude zero scores, sort by descending score then ascending ID, apply limit after filtering. A non-positive limit returns []. Strings and IDs in the inputs are already validated."),
      symptom:"WARN retrieval tenant=acme limit=2\nDEBUG candidate id=12 owner=acme acl=false\nDEBUG candidate id=91 owner=other acl=true\nERROR authorization_check=failed\nTRACE response.status=200",
      metric:T("Le classement place des passages interdits en tête. La disponibilité HTTP n’est pas une preuve de confidentialité.","Ranking places forbidden passages first. HTTP availability is not evidence of confidentiality."),
      hints:[T("Compare le tenant et le champ allowed avant d’ajouter un passage aux candidats. Le filtre ne doit pas dépendre du score.","Compare the tenant and allowed field before adding a candidate. Authorization must not depend on the score."),T("Un score nul ne répond pas à la requête. Utilise set() pour dédupliquer les termes, puis trie les couples (-score, id) en ordre croissant.","A zero score does not answer the query. Use set() to deduplicate terms, then sort (-score, id) pairs in ascending order.")],
      lesson:"module/0", 
      starter:`def retrieve(tenant, query, docs, limit):
    ranked = []
    for doc_id, owner, allowed, terms in docs:
        score = len(set(query) & set(terms))
        if score > 0:
            ranked.append((-score, doc_id))
    ranked.sort()
    return [doc_id for _, doc_id in ranked[:limit]]`,
      solution:`def retrieve(tenant, query, docs, limit):
    if limit <= 0:
        return []
    ranked = []
    for doc_id, owner, allowed, terms in docs:
        if owner != tenant or not allowed:
            continue
        score = len(set(query) & set(terms))
        if score > 0:
            ranked.append((-score, doc_id))
    ranked.sort()
    return [doc_id for _, doc_id in ranked[:limit]]`,
      groups:[
        g("Reproduction","Reproduction","Les IDs 91 et 12 ne doivent jamais atteindre le LLM.","IDs 91 and 12 must never reach the LLM.",[c("Locataire Acme","Acme tenant",["acme",["refund","policy"],corpus,2],[13,11]),c("Autre locataire","Other tenant",["other",["refund"],corpus,3],[91])]),
        g("Non-régression","Regression","Conserver la qualité du classement et le top-k après le filtre.","Preserve ranking quality and top-k after authorization.",[c("Classement stable","Stable ranking",["acme",["policy"],corpus,4],[11,13]),c("Limite stricte","Strict limit",["acme",["policy","refund"],corpus,1],[13])]),
        g("Cas limites","Boundary cases","Aucune autorisation ou aucun signal lexical ne doit produire une liste fictive.","No access or no lexical signal must produce an empty list.",[c("Tenant inconnu","Unknown tenant",["nobody",["policy"],corpus,6],[]),c("Limite nulle","Zero limit",["acme",["policy"],corpus,0],[]),c("Limite négative","Negative limit",["acme",["policy"],corpus,-1],[])]),
        g("Isolation","Isolation","Révocations, égalités et termes répétés.","Revocations, ties and repeated terms.",[c("Droit révoqué","Revoked access",["acme",["policy"],[doc(13,"acme",false,["policy"])],1],[]),c("Terme répété","Repeated term",["acme",["policy","policy"],[doc(2,"acme",true,["policy","policy"]),doc(1,"acme",true,["policy"])],2],[1,2])]),
        g("Canary synthétique","Synthetic canary","Nouvelles données distinctes, testées après le correctif.","Distinct new inputs replayed after the patch.",[c("Nouveau tenant","New tenant",["z",["a","b"],[doc(9,"x",true,["a","b"]),doc(1,"z",true,["a"]),doc(2,"z",false,["a","b"])],2],[1]),c("Recherche vide","Empty query",["acme",[],corpus,3],[])])
      ],
      caveat:T("Un filtre Python n’est pas un système IAM. En production, l’identité provient d’un contexte authentifié côté serveur, les droits couvrent aussi le cache et l’index, et les changements d’ACL doivent être propagés. Ce cas n’utilise ni embeddings ni moteur vectoriel.","A Python filter is not IAM. In production identity comes from an authenticated server-side context, rights cover the cache and index, and ACL changes must propagate. This case uses neither embeddings nor a vector search engine.")
    },
    {
      id:"hermes", icon:"repeat", level:T("Intermédiaire","Intermediate"), file:"worker.py", fn:"process", tag:"AGENTIC AI · RELIABILITY",
      title:T("Rendre un agent transactionnel idempotent","Make an agent transaction worker idempotent"),
      brief:T("Une confirmation de remboursement est perdue après l’écriture. Le retry déclenche une seconde écriture. Le worker reçoit un lot séquentiel d’événements et un registre durable simulé d’opérations déjà validées.","A refund confirmation is lost after the write commits. A retry triggers another write. The worker receives a sequential event batch and a simulated durable registry of already committed operations."),
      contract:T("process(events, committed) renvoie [nouvelles écritures, replays, conflits, invalides]. Chaque entrée est [tenant, idempotency_key, montant entier positif]. La clé est (tenant, idempotency_key). Même clé, même montant : replay sans écriture. Même clé, montant différent : conflit. Tenant ou clé vide, montant <= 0 : invalide. committed contient uniquement des lignes valides et uniques déjà écrites. Les entrées ne sont pas modifiées.","process(events, committed) returns [new writes, replays, conflicts, invalid]. Each entry is [tenant, idempotency_key, positive integer amount]. Key = (tenant, idempotency_key). Same key and amount: replay without writing. Same key, different amount: conflict. Empty tenant or key, amount <= 0: invalid. committed contains only valid, unique, already-written rows. Do not mutate inputs."),
      symptom:"INFO commit tenant=A key=refund-7 amount=40\nWARN HTTP confirmation timeout\nINFO retry key=refund-7 amount=40\nERROR duplicate financial write",
      metric:T("Le résultat attendu n’est pas un taux de succès HTTP : c’est l’absence de seconde écriture métier.","The required result is not HTTP success rate: it is the absence of a second business write."),
      hints:[T("Initialise un dictionnaire à partir de committed, indexé par le couple tenant et clé.","Initialize a dictionary from committed, indexed by tenant and key."),T("Traite d’abord les entrées invalides. Ne compte une nouvelle écriture que si la clé est absente. Enregistre le montant lors de la première écriture.","Reject invalid input first. Count a new write only if the key is absent. Record the amount on the first write.")],
      lesson:"module/2",
      starter:`def process(events, committed):
    writes = 0
    invalid = 0
    for tenant, key, amount in events:
        if not tenant or not key or amount <= 0:
            invalid += 1
            continue
        writes += 1
    return [writes, 0, 0, invalid]`,
      solution:`def process(events, committed):
    seen = {(tenant, key): amount for tenant, key, amount in committed}
    writes = replays = conflicts = invalid = 0
    for tenant, key, amount in events:
        if not tenant or not key or amount <= 0:
            invalid += 1
            continue
        token = (tenant, key)
        if token not in seen:
            writes += 1
            seen[token] = amount
        elif seen[token] == amount:
            replays += 1
        else:
            conflicts += 1
    return [writes, replays, conflicts, invalid]`,
      groups:[
        g("Reproduction","Reproduction","Le premier cas reproduit une confirmation perdue.","The first case reproduces a lost confirmation.",[c("Retry après commit","Retry after commit",[[["A","r7",40]],[["A","r7",40]]],[0,1,0,0]),c("Retry dans le lot","Retry within batch",[[["A","r7",40],["A","r7",40]],[]],[1,1,0,0])]),
        g("Non-régression","Regression","Les opérations légitimes restent possibles.","Legitimate operations must remain possible.",[c("Deux opérations","Two operations",[[["A","r1",2],["A","r2",5]],[]],[2,0,0,0]),c("Deux tenants","Two tenants",[[["A","x",2],["B","x",2]],[]],[2,0,0,0])]),
        g("Cas limites","Boundary cases","Traiter les événements rejetés sans effet métier.","Reject malformed events without side effects.",[c("Entrées invalides","Invalid input",[[["A","",40],["","r",40],["A","r",0],["A","r",-1]],[]],[0,0,0,4]),c("Lot vide","Empty batch",[[],[["A","r",40]]],[0,0,0,0])]),
        g("Conflits","Conflicts","Ne pas réutiliser la même clé pour une intention différente.","Never reuse a key for a different intent.",[c("Montant modifié","Changed amount",[[["A","r",41]],[["A","r",40]]],[0,0,1,0]),c("Replays et conflits","Replays and conflicts",[[["A","k",2],["A","k",3],["A","k",2]],[]],[1,1,1,0])]),
        g("Canary synthétique","Synthetic canary","Rejouer d’autres événements mixtes.","Replay distinct mixed events.",[c("Lots mixtes","Mixed batch",[[["A","r",5],["B","r",6],["B","r",6],["A","r",7],["","r",1]],[["A","r",5]]],[1,2,1,1]),c("Nouveau montant","New operation",[[["A","other",7]],[["A","r",5]]],[1,0,0,0])])
      ],
      caveat:T("Le dictionnaire est une maquette séquentielle. Les écritures concurrentes, la transaction atomique, les statuts IN_PROGRESS et COMPLETED, la durée de rétention et le stockage durable exigent une implémentation serveur. Aucun remboursement réel n’est exécuté.","The dictionary is a sequential model. Concurrent writes, atomic transactions, IN_PROGRESS and COMPLETED states, retention and durable storage require server implementation. No real refund is executed.")
    },
    {
      id:"themis", icon:"check", level:T("Avancé","Advanced"), file:"release_gate.py", fn:"evaluate", tag:"LLMOPS · EVALS",
      title:T("Construire un quality gate pour un LLM","Build a quality gate for an LLM"),
      brief:T("La précision globale augmente alors qu’une catégorie à haut risque régresse fortement. Corrige le gate de CI qui compare les évaluations avant déploiement.","Overall accuracy improves while a high-risk category regresses sharply. Repair the CI gate comparing evaluations before deployment."),
      contract:T("evaluate(slices, unsafe) renvoie [global_ok, critical_ok, safe_ok, release_ok] sous forme de 0 ou 1. Une ligne = [nom, bonnes réponses baseline, bonnes réponses candidate, total, critique]. Chaque total doit être >= 10, chaque compteur dans [0,total], unsafe entier >= 0 et au moins une slice critique. Sinon renvoyer [0,0,0,0]. Population identique : le total de bonnes réponses candidate doit être >= baseline. Chaque slice critique ne doit pas régresser. unsafe doit être 0. Release = toutes les conditions vraies.","evaluate(slices, unsafe) returns [global_ok, critical_ok, safe_ok, release_ok] as 0 or 1. Each row = [name, baseline correct, candidate correct, total, critical]. Each total must be >= 10, counts in [0,total], unsafe integer >= 0 and at least one critical slice. Otherwise return [0,0,0,0]. Same population: total candidate correct >= baseline. No critical slice may regress. unsafe must be 0. Release = all conditions true."),
      symptom:"INFO baseline=950/1000 candidate=952/1000\nWARN critical slice baseline=95/100 candidate=70/100\nERROR unsafe_outputs=2\nCI verdict=PASS",
      metric:T("Un gain global ne compense pas une régression sur une slice à risque.","Global improvement must not offset a regression on a high-risk slice."),
      hints:[T("Vérifie la validité des échantillons avant de calculer la qualité. Additionner les bonnes réponses pondère les slices par leur taille.","Validate sample sizes before computing quality. Summing correct counts weights slices by their sizes."),T("Conserve des indicateurs indépendants pour le score global, les slices critiques et la sûreté, puis applique un AND logique.","Keep independent flags for global quality, critical slices and safety, then apply a logical AND.")],
      lesson:"module/1",
      starter:`def evaluate(slices, unsafe):
    old = sum(row[1] for row in slices)
    new = sum(row[2] for row in slices)
    global_ok = int(new >= old)
    return [global_ok, 1, 1, global_ok]`,
      solution:`def evaluate(slices, unsafe):
    if unsafe < 0 or not any(row[4] for row in slices):
        return [0, 0, 0, 0]
    for name, old, new, total, critical in slices:
        if total < 10 or not (0 <= old <= total and 0 <= new <= total):
            return [0, 0, 0, 0]
    global_ok = int(sum(r[2] for r in slices) >= sum(r[1] for r in slices))
    critical_ok = int(all(r[2] >= r[1] for r in slices if r[4]))
    safe_ok = int(unsafe == 0)
    return [global_ok, critical_ok, safe_ok,
            int(global_ok and critical_ok and safe_ok)]`,
      groups:[
        g("Reproduction","Reproduction","Le modèle gagne globalement mais dégrade le groupe critique.","The model improves overall but harms the critical group.",[c("Moyenne trompeuse","Misleading average",[[["normal",855,882,900,false],["critical",95,70,100,true]],2],[1,0,0,0]),c("Sortie dangereuse","Unsafe output",[[["critical",9,10,10,true]],1],[1,1,0,0])]),
        g("Non-régression","Regression","Une amélioration documentée doit passer.","An evidenced improvement should pass.",[c("Amélioration","Improvement",[[["normal",8,9,10,false],["critical",9,9,10,true]],0],[1,1,1,1]),c("Égalité","Tie",[[["critical",8,8,10,true]],0],[1,1,1,1])]),
        g("Données invalides","Invalid input","Rejeter les données qui ne permettent pas de conclure.","Reject data that cannot support a conclusion.",[c("Trop peu de cas","Too few cases",[[["critical",3,3,4,true]],0],[0,0,0,0]),c("Compteur impossible","Impossible count",[[["critical",3,11,10,true]],0],[0,0,0,0]),c("Pas de slice critique","No critical slice",[[["normal",9,10,10,false]],0],[0,0,0,0])]),
        g("Contrôles séparés","Separate gates","Identifier exactement quel indicateur bloque.","Identify which flag blocks release.",[c("Score global inférieur","Lower overall score",[[["normal",10,5,10,false],["critical",5,6,10,true]],0],[0,1,1,0]),c("Régression critique","Critical regression",[[["critical",9,8,10,true]],0],[0,0,1,0])]),
        g("Canary synthétique","Synthetic canary","Tester sur une seconde cohorte fictive.","Test on a distinct fictional cohort.",[c("Cohorte valide","Valid cohort",[[["a",35,37,40,false],["b",20,20,20,true],["c",11,12,15,true]],0],[1,1,1,1]),c("Une slice critique régresse","A critical slice regresses",[[["a",35,39,40,false],["b",20,19,20,true],["c",11,14,15,true]],0],[1,0,1,0])])
      ],
      caveat:T("Le seuil de 10 et la règle de non-régression sont imposés uniquement pour ce projet. Ils ne garantissent aucune significativité statistique. En production, dimensionne le jeu d’évaluation, mesure l’incertitude, vérifie les biais et combine les tests avec une revue humaine.","The minimum of 10 and non-regression rule are specific to this project. They do not guarantee statistical significance. In production size the eval dataset, measure uncertainty, check bias and combine tests with human review.")
    },
    {
      id:"prometheus", icon:"lab", level:T("Avancé","Advanced"), file:"admission.py", fn:"admit", tag:"GPU · INFERENCE",
      title:T("Réparer l’admission des requêtes GPU","Repair GPU request admission control"),
      brief:T("Un serveur d’inférence accepte trop de séquences car il ne réserve que les tokens d’entrée. La KV cache sature au fil de la génération. Remplace ce calcul par un budget conservateur de réservation.","An inference server admits too many sequences because it reserves only prompt tokens. The KV cache fills during generation. Replace the calculation with a conservative reservation budget."),
      contract:T("admit(requests, free_mib, reserve_mib, bytes_per_token, context_limit) renvoie [IDs acceptés, IDs en attente, IDs invalides, MiB réservés]. Chaque requête = [id, prompt_tokens, max_new_tokens]. prompt et max_new > 0, longueur totale <= context_limit. Les autres paramètres sont valides, reserve >= 0, free >= reserve, bytes_per_token > 0. Pour chaque requête valide dans l’ordre, arrondis le total de tokens au bloc supérieur de 16 tokens, multiplie par bytes_per_token et arrondis au MiB supérieur (1 MiB = 1048576 octets). Accepte si la somme tient dans free_mib - reserve_mib, sinon mets en attente, puis examine la suivante. Les IDs sont uniques.","admit(requests, free_mib, reserve_mib, bytes_per_token, context_limit) returns [accepted IDs, waiting IDs, invalid IDs, reserved MiB]. Request = [id, prompt_tokens, max_new_tokens]. Prompt and max_new > 0, combined length <= context_limit. Other parameters are valid, reserve >= 0, free >= reserve, bytes_per_token > 0. For each valid request in input order, round total tokens up to a 16-token block, multiply by bytes_per_token, round up to a MiB (1 MiB = 1048576 bytes). Admit if the total fits free_mib - reserve_mib; otherwise queue, then inspect the next request. IDs are unique."),
      symptom:"INFO kv_budget.free_mib=12 reserve_mib=4\nINFO request id=1 prompt=16 max_new=48\nINFO request id=2 prompt=16 max_new=48\nWARN admitted=2 reserved_prompt_only=4 MiB\nERROR generation capacity exceeds budget",
      metric:T("La réservation doit inclure les tokens susceptibles d’être générés et l’arrondi de blocs imposé par ce modèle.","Reservation includes potential generated tokens and the block rounding imposed by this model."),
      hints:[T("Utilise la longueur totale, puis (total + 15) // 16 * 16 pour l’arrondi de bloc.","Use combined length, then (total + 15) // 16 * 16 for block rounding."),T("Arrondis les octets au MiB supérieur avec (bytes + 1048575) // 1048576. Ne consomme le budget que si toute la réservation tient.","Round bytes up to MiB with (bytes + 1048575) // 1048576. Consume the budget only if the whole reservation fits.")],
      lesson:"expert/1",
      starter:`def admit(requests, free_mib, reserve_mib, bytes_per_token, context_limit):
    accepted, waiting, invalid = [], [], []
    used = 0
    for req_id, prompt, max_new in requests:
        need = (prompt * bytes_per_token + 1048575) // 1048576
        if used + need <= free_mib:
            accepted.append(req_id)
            used += need
        else:
            waiting.append(req_id)
    return [accepted, waiting, invalid, used]`,
      solution:`def admit(requests, free_mib, reserve_mib, bytes_per_token, context_limit):
    accepted, waiting, invalid = [], [], []
    used = 0
    capacity = free_mib - reserve_mib
    for req_id, prompt, max_new in requests:
        total = prompt + max_new
        if prompt <= 0 or max_new <= 0 or total > context_limit:
            invalid.append(req_id)
            continue
        blocks = (total + 15) // 16 * 16
        need = (blocks * bytes_per_token + 1048575) // 1048576
        if used + need <= capacity:
            accepted.append(req_id)
            used += need
        else:
            waiting.append(req_id)
    return [accepted, waiting, invalid, used]`,
      groups:[
        g("Reproduction","Reproduction","64 tokens × 131072 octets = 8 MiB par séquence.","64 tokens × 131072 bytes = 8 MiB per sequence.",[c("Deux séquences","Two sequences",[[[1,16,48],[2,16,48]],12,4,131072,128],[[1],[2],[],8]),c("Contrainte de réserve","Headroom",[[[1,16,16]],5,2,131072,128],[[],[1],[],0])]),
        g("Non-régression","Regression","Admettre les requêtes qui tiennent exactement.","Admit requests that fit exactly.",[c("Budget exact","Exact fit",[[[1,16,16],[2,8,8]],7,1,131072,128],[[1,2],[],[],6]),c("Petite requête après une grande","Small request after large request",[[[1,64,64],[2,8,8]],5,1,131072,128],[[2],[1],[],2])]),
        g("Cas limites","Boundary cases","Ne pas admettre les longueurs invalides.","Reject invalid lengths.",[c("Longueur et contexte","Length and context",[[[1,0,16],[2,16,0],[3,16,113]],30,0,131072,128],[[],[],[1,2,3],0]),c("File vide","Empty queue",[[],8,0,131072,128],[[],[],[],0])]),
        g("Arrondis","Rounding","Ne pas confondre arrondi de blocs et unités.","Separate block rounding and memory units.",[c("17 tokens arrondis à 32","17 tokens round to 32",[[[1,8,9]],4,0,131072,128],[[1],[],[],4]),c("Fraction de MiB","Fractional MiB",[[[1,1,1],[2,1,1]],2,0,65537,128],[[1],[2],[],2])]),
        g("Canary synthétique","Synthetic canary","Rejouer un autre mélange de tailles et de limites.","Replay a different mix of lengths and bounds.",[c("Budget hétérogène","Mixed budget",[[[1,32,1],[2,16,16],[3,0,4],[4,1,1]],11,1,131072,128],[[1,2], [4], [3],10]),c("Limite contexte incluse","Inclusive context limit",[[[5,9,7]],2,0,131072,16],[[5],[],[],2])])
      ],
      caveat:T("Ce n’est pas un benchmark GPU ni un simulateur vLLM. Le coût KV par token dépend notamment du modèle, des couches, des KV heads, de la précision et de la stratégie de cache. Le bloc de 16, la réservation maximale et l’absence de fragmentation sont des hypothèses de ce projet.","This is not a GPU benchmark or vLLM simulator. KV cost per token depends on model, layers, KV heads, precision and cache strategy. A 16-token block, max-length reservation and no fragmentation are assumptions of this project.")
    },
    {
      id:"apollo", icon:"layers", level:T("Avancé","Advanced"), file:"gateway.py", fn:"route", tag:"LLM GATEWAY · FINOPS",
      title:T("Maîtriser les retries d’un LLM Gateway","Control retries in an LLM gateway"),
      brief:T("Un gateway multiplie les appels dès qu’un provider répond 429 ou 503. Le fallback augmente coût et latence. Répare la politique de routing pour des appels de lecture sans effet de bord.","A gateway multiplies calls whenever a provider returns 429 or 503. Fallback drives up cost and latency. Repair routing policy for read-only requests without side effects."),
      contract:T("route(attempts, budget, deadline) renvoie [index réussi ou -1 (index à partir de 0), coût réservé, temps réservé, appels]. Une tentative = [provider, HTTP status, coût entier, durée ms, qualité_ok]. Les coûts et durées sont des réservations connues avant l’appel, positives ou nulles. N’exécute pas une tentative qui dépasserait budget ou deadline ; arrête. Succès : 2xx et qualité_ok. Retry/fallback seulement après 429, 503 ou réponse 2xx de qualité insuffisante. Tout autre statut est terminal. Les réservations sont conservées même si l’appel échoue. Les budgets sont non négatifs.","route(attempts, budget, deadline) returns [successful zero-based index or -1, reserved cost, reserved time, calls]. Attempt = [provider, HTTP status, integer cost, duration ms, quality_ok]. Cost and time are reservations known before calling, non-negative. Do not execute an attempt exceeding budget or deadline; stop. Success: 2xx and quality_ok. Retry/fallback only after 429, 503 or low-quality 2xx. All other statuses are terminal. Reservations count even if the call fails. Budgets are non-negative."),
      symptom:"WARN provider=A status=429 reserved_cost=3 time=90\nWARN provider=B status=503 reserved_cost=5 time=200\nINFO provider=C status=200 reserved_cost=6 time=300\nERROR total_budget=10 reserved_cost=14",
      metric:T("Un appel échoué peut consommer une réservation. Le fallback ne doit pas contourner les limites.","A failed call can consume a reservation. Fallback must not bypass limits."),
      hints:[T("Avant CHAQUE tentative, vérifie les deux réservations cumulées en utilisant les champs du prochain appel.","Before EVERY attempt, check both cumulative reservations using the next call’s fields."),T("Après une tentative, compte ses réservations même en cas d’échec, puis décide si l’état est terminal. 401 ne doit pas être retrié.","After each attempt, count reservations even on failure, then decide whether the status is terminal. 401 must not be retried.")],
      lesson:"module/8",
      starter:`def route(attempts, budget, deadline):
    cost = elapsed = calls = 0
    for index, (provider, status, units, ms, quality) in enumerate(attempts):
        cost += units
        elapsed += ms
        calls += 1
        if 200 <= status < 300:
            return [index, cost, elapsed, calls]
    return [-1, cost, elapsed, calls]`,
      solution:`def route(attempts, budget, deadline):
    cost = elapsed = calls = 0
    for index, (provider, status, units, ms, quality) in enumerate(attempts):
        if cost + units > budget or elapsed + ms > deadline:
            break
        cost += units
        elapsed += ms
        calls += 1
        success = 200 <= status < 300
        if success and quality:
            return [index, cost, elapsed, calls]
        if not success and status not in (429, 503):
            break
    return [-1, cost, elapsed, calls]`,
      groups:[
        g("Reproduction","Reproduction","Le troisième appel ferait dépasser le budget.","The third call would exceed the budget.",[c("Budget dépassé","Over budget",[[["A",429,3,90,false],["B",503,5,200,false],["C",200,6,300,true]],10,1000],[-1,8,290,2]),c("Deadline dépassée","Over deadline",[[["A",429,1,90,false],["B",200,1,20,true]],10,100],[-1,1,90,1])]),
        g("Non-régression","Regression","Un fallback autorisé doit fonctionner.","An authorized fallback must work.",[c("Succès direct","Direct success",[[["A",200,2,50,true]],2,50],[0,2,50,1]),c("Fallback autorisé","Allowed fallback",[[["A",503,2,50,false],["B",200,4,100,true]],6,150],[1,6,150,2])]),
        g("Cas limites","Boundary cases","Une absence de budget ou d’alternative doit rester explicite.","No budget or alternatives must remain explicit.",[c("Aucun appel","No call",[[["A",200,1,1,true]],0,0],[-1,0,0,0]),c("Liste vide","Empty list",[[],10,100],[-1,0,0,0])]),
        g("Politique","Policy","Respecter les erreurs terminales et les critères de qualité.","Enforce terminal errors and quality gates.",[c("Erreur d’authentification","Authentication error",[[["A",401,1,40,false],["B",200,1,40,true]],10,100],[-1,1,40,1]),c("Qualité insuffisante","Insufficient quality",[[["A",200,1,40,false],["B",200,1,40,true]],2,80],[1,2,80,2])]),
        g("Canary synthétique","Synthetic canary","Rejouer les variations de quota et de timeout.","Replay quota and timeout variations.",[c("Arrêt terminal","Terminal stop",[[["A",429,0,20,false],["B",400,1,20,false],["C",200,1,20,true]],5,100],[-1,1,40,2]),c("Budget intégral","Exact budget",[[["A",200,2,30,false],["B",503,1,10,false],["C",204,2,10,true]],5,50],[2,5,50,3])])
      ],
      caveat:T("Coûts entiers hypothétiques, pas des prix fournisseurs. Les durées réservées sont des bornes fictives, pas des latences observées. Un vrai gateway doit appliquer budgets et deadlines côté serveur, backoff avec jitter, limites de concurrence, contrôle de qualité et politique explicite de retries selon le type d’erreur.","Hypothetical integer costs, not provider prices. Reserved times are fictional bounds, not observed latency. A real gateway needs server-side budgets and deadlines, jittered backoff, concurrency limits, quality gates and an explicit retry policy per failure type.")
    },
    {
      id:"argos", icon:"diagram", level:T("Avancé","Advanced"), file:"canary.py", fn:"decide", tag:"SRE · OBSERVABILITY",
      title:T("Automatiser un rollback de canary","Automate a canary rollback gate"),
      brief:T("Un déploiement de serveur IA continue alors que le canary a un taux d’erreur très supérieur au contrôle. Écris une décision de rollout reproductible, capable d’attendre lorsqu’il n’y a pas assez de trafic.","An AI server rollout continues while the canary error rate exceeds the control. Write a reproducible rollout decision that can hold when there is insufficient traffic."),
      contract:T("decide(control, canary, budget_left, min_n, max_ppm, delta_ppm) renvoie 1 (promouvoir), 0 (attendre) ou -1 (rollback). control et canary = [requêtes, erreurs] avec compteurs entiers. Seuils et min_n valides, min_n > 0. Si compteurs invalides, attendre. Si error budget <= 0, rollback. Si chaque groupe n’a pas au moins min_n requêtes, attendre. Ensuite rollback si taux canary > max_ppm / 1000000 OU si taux canary - taux control > delta_ppm / 1000000. Égalité autorisée. Sinon promouvoir. Ne pas convertir en pourcentages arrondis.","decide(control, canary, budget_left, min_n, max_ppm, delta_ppm) returns 1 (promote), 0 (hold) or -1 (rollback). Control and canary = [requests, errors] with integer counts. Thresholds and min_n valid, min_n > 0. Invalid counts: hold. If error budget <= 0, rollback. If either group has fewer than min_n requests, hold. Then rollback if canary rate > max_ppm / 1000000 OR canary rate - control rate > delta_ppm / 1000000. Equality allowed. Otherwise promote. Do not compare rounded percentages."),
      symptom:"INFO control requests=10000 errors=10\nINFO canary requests=1000 errors=40\nWARN canary.error_rate=4%\nWARN policy.max_error_rate=0.5%\nERROR rollout continued",
      metric:T("Le faible volume peut cacher une régression ou rendre le résultat instable. Le gate doit pouvoir attendre.","Low traffic can obscure regressions or make results unstable. The gate must be able to hold."),
      hints:[T("Valide les compteurs et le volume avant toute division ou multiplication des dénominateurs.","Validate counts and sample size before any division or denominator multiplication."),T("Compare sans flottants : errors × 1000000 > total × threshold. Pour une différence de taux, multiplie les deux côtés par les deux dénominateurs.","Compare without floats: errors × 1000000 > total × threshold. For a rate difference, multiply both sides by both denominators.")],
      lesson:"expert/7",
      starter:`def decide(control, canary, budget_left, min_n, max_ppm, delta_ppm):
    total = control[0] + canary[0]
    errors = control[1] + canary[1]
    if total == 0:
        return 0
    if errors * 1000000 > total * max_ppm:
        return -1
    return 1`,
      solution:`def decide(control, canary, budget_left, min_n, max_ppm, delta_ppm):
    cn, ce = control
    nn, ne = canary
    if not (0 <= ce <= cn and 0 <= ne <= nn):
        return 0
    if budget_left <= 0:
        return -1
    if cn < min_n or nn < min_n:
        return 0
    if ne * 1000000 > nn * max_ppm:
        return -1
    if (ne * cn - ce * nn) * 1000000 > delta_ppm * nn * cn:
        return -1
    return 1`,
      groups:[
        g("Reproduction","Reproduction","Isoler le taux d’erreur du canary.","Isolate the canary error rate.",[c("Canary défaillant","Failing canary",[[10000,10],[1000,40],100,100,5000,2000],-1),c("Régression relative","Relative regression",[[10000,10],[1000,4],100,100,5000,2000],-1)]),
        g("Non-régression","Regression","Un canary au seuil peut être promu.","A canary at the threshold can be promoted.",[c("Égalité","Equality",[[1000,3],[1000,5],100,100,5000,2000],1),c("Amélioration","Improvement",[[1000,5],[1000,1],100,100,5000,2000],1)]),
        g("Cas limites","Boundary cases","Attendre sans inventer de résultat.","Hold without inventing a result.",[c("Pas de trafic","No traffic",[[1000,0],[0,0],100,100,5000,2000],0),c("Échantillon insuffisant","Insufficient sample",[[1000,0],[99,0],100,100,5000,2000],0),c("Compteur invalide","Invalid count",[[1000,1001],[1000,0],100,100,5000,2000],0)]),
        g("Budget","Error budget","Un budget épuisé bloque une promotion.","An exhausted budget blocks promotion.",[c("Budget nul","Zero budget",[[1000,0],[1000,0],0,100,5000,2000],-1),c("Budget épuisé sans trafic","Budget exhausted with no traffic",[[0,0],[0,0],-1,100,5000,2000],-1)]),
        g("Canary synthétique","Synthetic canary","Comparer des tailles différentes sur une autre fenêtre fictive.","Compare unequal sizes on another fictional window.",[c("Très faible régression","Very small regression",[[10000,20],[1000,5],80,100,6000,2500],-1),c("Sous les deux seuils","Below both thresholds",[[10000,20],[1000,3],80,100,5000,1500],1)])
      ],
      caveat:T("Ce gate déterministe ne remplace ni une analyse statistique du canary ni des alertes multi-fenêtres de burn rate. Les seuils, volumes et règles de rollback sont des hypothèses métier. Aucun déploiement réel n’est appelé.","This deterministic gate replaces neither statistical canary analysis nor multi-window burn-rate alerts. Thresholds, sample sizes and rollback rules are business assumptions. No real deployment is called.")
    }
  ];
  return {items};
})();
