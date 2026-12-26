// Executable reproductions of selected workshop calculations. No imports,
// credentials, external APIs or customer data. Compatible with the local VM.
const FieldworkCode = {
  "debutant/0": {
    code: 'rows = [(0.95, 1), (0.82, 1), (0.68, 0), (0.60, 1), (0.40, 0), (0.20, 0)]\nthreshold = 0.60\ntp = sum(1 for score, label in rows if score >= threshold and label == 1)\nfp = sum(1 for score, label in rows if score >= threshold and label == 0)\nfn = sum(1 for score, label in rows if score < threshold and label == 1)\nprint(tp, fn, fp)',
    expected: "3 0 1", before: "threshold = 0.60", after: "threshold = 0.85", changed: "1 2 0",
    instruction: tr("Change threshold à 0.85. Compare TP, FN et FP dans cet ordre.", "Change threshold to 0.85. Compare TP, FN and FP in that order."),
  },
  "debutant/3": {
    code: 'tp, fp = 9, 12\nfn = 10 - tp\ntn = 90 - fp\naccuracy = (tp + tn) / 100\ncost = 100 * fn + 5 * fp\nprint(round(100 * accuracy), cost)',
    expected:"87 160",before:"tp, fp = 9, 12",after:"tp, fp = 5, 2",changed:"93 510",
    instruction:tr("Remplace 9, 12 par 5, 2 et vérifie le pourcentage d’accuracy et le coût en euros.", "Replace 9, 12 with 5, 2 and check accuracy percentage and euro cost."),
  },
  "module/0": {
    code: 'ranked = [("A", "A", False), ("B", "B", True), ("C", "A", True), ("D", "A", True)]\napply_filter = True\nk = 2\nallowed = [r for r in ranked if not apply_filter or (r[1] == "A" and r[2])]\ncontext = allowed[:k]\nprint(",".join(r[0] for r in context))\nprint(sum(1 for r in context if r[0] == "C"), sum(1 for r in context if r[1] != "A"))',
    expected:"C,D\n1 0",before:"apply_filter = True",after:"apply_filter = False",changed:"A,B\n0 1",
    instruction:tr("Désactive apply_filter. Observe les IDs puis le recall en 0/1 et le nombre de chunks cross-tenant. N’applique jamais ce changement en production.", "Disable apply_filter. Inspect IDs, then 0/1 recall and cross-tenant chunk count. Never make this change in production."),
  },
  "module/4": {
    code: 'x, target, w = 2, 6, 1\neta = 0.25\ngradient = (w * x - target) * x\nw = w - eta * gradient\nprediction = w * x\nloss = (prediction - target) ** 2 / 2\nprint(round(w), round(prediction), round(loss))',
    expected:"3 6 0",before:"eta = 0.25",after:"eta = 0.75",changed:"7 14 32",
    instruction:tr("Passe eta de 0.25 à 0.75. Les trois sorties sont le poids, la prédiction et la loss, arrondies pour les deux cas entiers.", "Change eta from 0.25 to 0.75. The three outputs are weight, prediction and loss, rounded for these two integer cases."),
  },
  "expert/1": {
    code: 'layers, kv_heads, head_dim = 32, 8, 128\nbytes_per_value, tokens = 2, 4096\nsequences = 8\nkv_bytes = 2 * layers * kv_heads * head_dim * bytes_per_value * tokens * sequences\nkv_gib = kv_bytes / (1024 ** 3)\nheadroom = 24 - 18 - kv_gib\nprint(kv_gib, headroom)',
    expected:"4.0 2.0",before:"sequences = 8",after:"sequences = 13",changed:"6.5 -0.5",
    instruction:tr("Passe sequences à 13. Observe le KV cache et la marge en GiB. Ce calcul ne mesure pas la mémoire d’un vrai GPU.", "Set sequences to 13. Observe KV cache and headroom in GiB. This calculation does not measure real GPU memory."),
  },
  "expert/4": {
    code: 'auth, search, catalogue, generation = 50, 400, 120, 300\nsearch = 400\nlatency = auth + max(search, catalogue) + generation\nprint(latency, 750 - latency)',
    expected:"750 0",before:"search = 400\n",after:"search = 100\n",changed:"470 280",
    instruction:tr("Change la deuxième ligne à search = 100. Lis le temps total en ms et le gain par rapport à 750 ms.", "Change the second line to search = 100. Read total time in ms and the improvement from 750 ms."),
  },
  "cloud/aws": {
    code: 'ranked = [("B1", "B"), ("A1", "A"), ("U1", ""), ("A2", "A")]\nidentity = "A"\nrequested = "B"\ntrust_identity = True\ntenant = identity if trust_identity else requested\nresults = [r for r in ranked if r[1] == tenant][:2]\nprint(",".join(r[0] for r in results))\nprint(sum(1 for r in results if r[1] != identity))',
    expected:"A1,A2\n0",before:"trust_identity = True",after:"trust_identity = False",changed:"B1\n1",
    instruction:tr("Passe trust_identity à False pour reproduire la fuite dans la fixture. Aucun appel AWS n’est réalisé.", "Set trust_identity to False to reproduce the leak in the fixture. No AWS call is made."),
  },
  "cloud/azure": {
    code: 'lexical = ["CR-42", "D2", "D3"]\nvector = ["D2", "D3", "CR-42"]\nuse_vector = True\nscores = {}\nrankings = [lexical, vector] if use_vector else [lexical]\nfor ranking in rankings:\n    for i, doc in enumerate(ranking):\n        scores[doc] = scores.get(doc, 0) + 1 / (60 + i + 1)\nordered = sorted(scores, key=lambda doc: (-scores[doc], doc))\nprint(",".join(ordered))\nprint(ordered.index("CR-42") + 1)',
    expected:"D2,CR-42,D3\n2",before:"use_vector = True",after:"use_vector = False",changed:"CR-42,D2,D3\n1",
    instruction:tr("Désactive use_vector. Compare le classement et le rang de CR-42, sans appeler Azure.", "Disable use_vector. Compare the ranking and CR-42 rank without calling Azure."),
  },
  "project/2": {
    code: 'p95_ms, errors, useful, leaks = 490, 7, 960, 0\npassed = p95_ms <= 500 and errors <= 10 and useful >= 950 and leaks == 0\nprint("PASS" if passed else "STOP")',
    expected:"PASS",before:"490, 7, 960, 0",after:"450, 5, 965, 1",changed:"STOP",
    instruction:tr("Modifie les quatre mesures comme dans le canary avec fuite. Vérifie que le gate passe à STOP.", "Change all four measures to the leaking canary values. Confirm the gate changes to STOP."),
  },
};
