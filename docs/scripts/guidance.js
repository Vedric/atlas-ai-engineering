// Commands are for a learner's terminal. The browser never receives credentials or invokes a cloud CLI.
const Guidance = (() => {
  const T = tr;
  const docs = [
    "https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html",
    "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html",
    "https://docs.aws.amazon.com/cli/latest/reference/bedrock/list-foundation-models.html",
    "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html",
    "https://learn.microsoft.com/en-us/cli/azure/install-azure-cli",
    "https://learn.microsoft.com/en-us/cli/azure/account?view=azure-cli-latest",
    "https://learn.microsoft.com/en-us/cli/azure/search/service?view=azure-cli-latest",
    "https://learn.microsoft.com/en-us/cli/azure/authenticate-azure-cli-interactively",
    "https://cloud.google.com/sdk/docs/install",
    "https://cloud.google.com/sdk/gcloud/reference/auth/list",
    "https://cloud.google.com/sdk/gcloud/reference/config/get-value",
    "https://cloud.google.com/sdk/gcloud/reference/services/list",
    "https://cloud.google.com/sdk/gcloud/reference/auth/login",
    "https://learn.microsoft.com/en-us/cli/azure/reference-index?view=azure-cli-latest",
  ];
  const keys = ["aws", "azure", "gcp"];
  const tf = [
    `terraform {
  required_version = ">= 1.5, < 2.0"
}

locals {
  tenant = "A"
  grant  = true
  documents = {
    "S3/17" = "A"
    "S3/25" = "B"
    "S3/42" = null
  }
}

output "admitted" {
  value = [for id, owner in local.documents : id
    if local.grant && owner != null && owner == local.tenant
  ]
}`,
    `terraform {
  required_version = ">= 1.5, < 2.0"
}

locals {
  k       = 60
  text    = ["CR-42", "CR-12"]
  vector  = ["CR-24", "CR-42"]
  lists   = [local.text, local.vector]
  results = distinct(concat(local.text, local.vector))
}

output "rrf" {
  value = {
    for doc in local.results : doc => format("%.5f", sum([
      for ids in local.lists :
      contains(ids, doc) ? 1 / (local.k + index(ids, doc) + 1) : 0
    ]))
  }
}`,
    `terraform {
  required_version = ">= 1.5, < 2.0"
}

variable "retries" {
  type    = number
  default = 2
  validation {
    condition     = contains([0, 1, 2], var.retries)
    error_message = "Choose 0, 1 or 2 retries."
  }
}

locals {
  requests = 100
}

output "max_calls" {
  value = local.requests * (1 + var.retries)
}`,
  ];
  const cloudSteps = [
    [
      [
        "aws --version",
        "aws-cli/2.…",
        T(
          "Installe AWS CLI v2 si la commande manque. Rouvre ton terminal après l’installation.",
          "Install AWS CLI v2 if missing. Reopen your terminal after installation.",
        ),
        0,
      ],
      [
        `aws sts get-caller-identity --query 'Account' --output text --no-cli-pager`,
        T(
          "Le numéro du compte AWS actif, sur 12 chiffres. Compare-le au compte de ton sandbox.",
          "The active 12-digit AWS account ID. Check it against your sandbox account.",
        ),
        T(
          "Si la session a expiré, renouvelle le profil autorisé. Avec IAM Identity Center déjà configuré, lance aws sso login pour le profil actif. Vérifie AWS_PROFILE si plusieurs comptes sont configurés.",
          "Renew the authorized profile if the session expired. With IAM Identity Center already configured, use aws sso login for the active profile. Check AWS_PROFILE when using multiple accounts.",
        ),
        1,
        3,
      ],
      [
        `aws bedrock list-foundation-models --region us-east-1 --query 'modelSummaries[0:3].modelId' --output json --no-cli-pager`,
        T(
          "Un tableau JSON de zéro à trois identifiants du catalogue. Voir un modèle ne garantit ni le droit de l’appeler ni une capacité disponible.",
          "A JSON array with up to three catalog IDs. A listing proves neither invocation access nor available capacity.",
        ),
        T(
          "Si cette région est interdite, utilise celle approuvée par ton équipe. Pour AccessDeniedException, fais vérifier bedrock:ListFoundationModels. Aucun appel de génération n’est nécessaire.",
          "Use an approved region if this one is restricted. For AccessDeniedException, have bedrock:ListFoundationModels checked. No generation request is needed.",
        ),
        2,
      ],
    ],
    [
      [
        "az version --output json",
        T(
          "Objet JSON contenant azure-cli et sa version.",
          "A JSON object with azure-cli and its version.",
        ),
        T(
          "Si az est introuvable, installe Azure CLI et ouvre un nouveau terminal.",
          "If az is missing, install Azure CLI and reopen the terminal.",
        ),
        4,
      ],
      [
        `az account show --query '{subscription:name,state:state}' --output json`,
        T(
          "Le nom de l’abonnement prévu et l’état Enabled. Arrête-toi si le nom ou l’état diffère.",
          "The expected subscription name and Enabled state. Stop if either differs.",
        ),
        T(
          "Si la connexion manque, lance az login et choisis le bon tenant et l’abonnement de test. Vérifie-les avant de continuer.",
          "If signed out, run az login and choose the intended tenant and sandbox subscription. Check both before continuing.",
        ),
        5,
        7,
      ],
      [
        `read -r -p "Resource group: " RG
az search service list --resource-group "$RG" --query '[].{name:name,location:location}' --output json`,
        T(
          "Saisis le nom d’un groupe existant autorisé. Tu obtiens un tableau de services avec nom et région. [] signifie qu’aucun service n’est retourné pour ce groupe.",
          "Enter the name of an existing authorized group. Expect an array of service names and regions. [] means no services were returned for that group.",
        ),
        T(
          "ResourceGroupNotFound indique un nom ou un abonnement à vérifier. Pour AuthorizationFailed, vérifie le droit de lecture sur le groupe. Lister les services ne vérifie pas l’accès aux index.",
          "For ResourceGroupNotFound, check spelling and subscription. For AuthorizationFailed, check read permissions on that group. Listing services does not verify index access.",
        ),
        6,
      ],
    ],
    [
      [
        "gcloud version",
        T(
          "La première ligne indique la version du Google Cloud SDK.",
          "The first line reports the Google Cloud SDK version.",
        ),
        T(
          "Si gcloud est introuvable, installe Google Cloud CLI puis rouvre le terminal.",
          "If gcloud is missing, install the Google Cloud CLI and reopen the terminal.",
        ),
        8,
      ],
      [
        `gcloud auth list --filter=status:ACTIVE --format="value(account)"`,
        T(
          "L’identité active sur une ligne. Vérifie qu’elle est autorisée sur ton projet de test.",
          "The active account on one line. Check that it is authorized for your sandbox project.",
        ),
        T(
          "Si la sortie est vide, utilise gcloud auth login avec ton compte de test autorisé puis refais la vérification.",
          "If blank, use gcloud auth login with the approved sandbox account and check again.",
        ),
        9,
        12,
      ],
      [
        `read -r -p "Project ID: " PROJECT_ID
gcloud services list --enabled --project="$PROJECT_ID"`,
        T(
          "Saisis l’identifiant du projet, et non son nom d’affichage. Cherche aiplatform.googleapis.com dans la liste des services activés. Sa présence ne garantit aucun quota.",
          "Enter the project ID, distinct from its display name. Look for aiplatform.googleapis.com among enabled services. Its presence does not guarantee quota.",
        ),
        T(
          "Si la ligne manque, reste sur la simulation. Refuse toute demande d’activation. Pour PERMISSION_DENIED, vérifie compte, projet et serviceusage.services.list avec l’administrateur.",
          "If the entry is absent, use the simulation. Decline any prompt to enable APIs. For PERMISSION_DENIED, check the account, project and serviceusage.services.list with the administrator.",
        ),
        11,
      ],
    ],
  ];
  const tfExpected = [
    T(
      [
        "admitted contient uniquement S3/17.",
        "Passe grant à false, puis relance le plan. La liste doit être vide. Sans droit explicite, même le document A est exclu.",
      ],
      [
        "admitted contains S3/17 only.",
        "Set grant to false and rerun the plan. Expect an empty list. Even A is excluded without an explicit grant.",
      ],
    ),
    T(
      [
        "rrf place CR-42 à 0.03252, CR-24 à 0.01639 et CR-12 à 0.01613. Lis les scores, les clés du plan peuvent être triées par nom.",
        'Remplace vector par ["CR-24"]. CR-42 et CR-24 valent tous deux 0.01639. Le rang commence à 1.',
      ],
      [
        "rrf gives CR-42 0.03252, CR-24 0.01639 and CR-12 0.01613. Read the scores, since plan keys may be sorted by name.",
        'Change vector to ["CR-24"]. CR-42 and CR-24 both yield 0.01639. Ranks start at 1.',
      ],
    ),
    T(
      [
        "max_calls vaut 300, avec la première tentative et deux retries pour chaque appel.",
        "Essaie terraform plan -var='retries=0' pour obtenir 100. Avec 3, la validation de la variable doit échouer.",
      ],
      [
        "max_calls is 300, including the initial attempt and two retries for each request.",
        "Try terraform plan -var='retries=0' to get 100. A value of 3 should fail variable validation.",
      ],
    ),
  ];
  const install = T("Installation", "Installation");
  const link = (url, title) =>
    `<a href="${url}" class="source" target="_blank" rel="noreferrer">${title} ${I("external", 14)}</a>`;
  const snippet = (s) =>
    `<div class="guideSnippet"><pre tabindex="0"><code>${e(s)}</code></pre><button type="button" class="link clipSnippet">${T("Copier", "Copy")}</button></div>`;
  const runPlan =
    "terraform fmt\nterraform init -backend=false -input=false\nterraform validate\nterraform plan -input=false -refresh=false";
  const expected = T("Résultat attendu", "Expected result"),
    trouble = T("Si ça bloque", "Troubleshooting");
  function guide(i) {
    const provider = ["AWS", "Azure", "Google Cloud"][i];
    return `<section class="panel acGuide"><div class="over">${provider} · ${T("Lab guidé", "Guided lab")}</div><h2>${T("Reproduire l’expérience", "Reproduce the experiment")}</h2><p>${
      [
        T(
          "Dans la simulation ci-dessus, passe de « Accordé » à « Révoqué ». Seul S3/17 était admis. Il ne reste aucun extrait autorisé.",
          "Switch the simulation above from Granted to Revoked. Only S3/17 was allowed. Now there should be no authorized passage.",
        ),
        T(
          "Choisis le mode hybride ci-dessus. CR-42 reçoit 1/61 et 1/62, soit 0,03252 après arrondi. Compare ensuite avec le classement vectoriel seul.",
          "Choose Hybrid above. CR-42 receives 1/61 and 1/62, or 0.03252 rounded. Compare that with vector-only ranking.",
        ),
        T(
          "Passe de 0 à 2 retries ci-dessus. Pour 100 requêtes toutes refusées, le nombre maximal d’appels passe de 100 à 300.",
          "Change retries from 0 to 2 above. With all 100 requests rejected, maximum calls rise from 100 to 300.",
        ),
      ][i]
    }</p>
 <details><summary>${T("Terraform en local · sans compte", "Local Terraform · no account")}</summary>
 <p>${T("Reproduis le calcul avec des données fictives. Ce fichier ne contient ni provider externe ni ressource. Garde chaque exercice dans son propre dossier vide. Aucun apply à exécuter.", "Reproduce the calculation using fictional data. This file has no external provider or resource. Use a separate empty directory for each exercise. No apply step is needed.")}</p>
 <h3>01 · ${T("Préparer le dossier", "Prepare the directory")}</h3>
 ${snippet("terraform version\nmkdir atlas-" + keys[i] + "-lab && cd atlas-" + keys[i] + "-lab")}
 <p>${T("Utilise Terraform 1.5 ou supérieur dans la série 1.x. Si le dossier existe, arrête-toi et choisis un nouveau nom. Crée main.tf dans ce dossier avec le contenu suivant.", "Use Terraform 1.5 or later in the 1.x series. If the directory exists, stop and choose a new name. Save the following as main.tf in the new directory.")}</p>
 ${snippet(tf[i])}
 <h3>02 · ${T("Vérifier puis calculer", "Validate and calculate")}</h3>
 <p>${T("Lance les lignes une à une. fmt formate le fichier, init prépare le dossier, validate doit confirmer une configuration valide. Arrête-toi à la première erreur. plan calcule les sorties.", "Run one line at a time. fmt formats the file, init prepares the directory, validate should confirm a valid configuration. Stop on the first error. plan computes the outputs.")}</p>
 ${snippet(runPlan)}<h3>${expected}</h3><p>${tfExpected[i][0]}</p><h3>03 · ${T("Changer une hypothèse", "Change one assumption")}</h3><p>${tfExpected[i][1]}</p>
 <h3>${trouble}</h3><p>${T("No configuration files indique souvent un mauvais dossier ou un fichier main.tf.txt. Si Terraform demande des identifiants ou propose une ressource, arrête-toi et vérifie que le dossier contient uniquement cet exercice. Aucune ressource à détruire.", "No configuration files usually means a wrong directory or main.tf.txt. If Terraform asks for credentials or proposes a resource, stop and verify that the directory contains only this exercise. There are no resources to destroy.")}</p>
 <div class="acFurther">${link("https://developer.hashicorp.com/terraform/install", install)}${link("https://developer.hashicorp.com/terraform/cli/commands/validate", "validate")}${link("https://developer.hashicorp.com/terraform/cli/commands/plan", "plan")}</div></details>
 <details><summary>${T("CLI du fournisseur · compte de test", "Provider CLI · sandbox account")}</summary>
 <p>${T("Optionnel. Dans un terminal Bash, avec un compte de test autorisé, vérifie l’environnement en lecture seule. La version s’affiche en local. Les commandes suivantes peuvent contacter le fournisseur. Les sorties varient selon le compte. Ne partage ni identifiants ni sorties brutes.", "Optional. Use Bash with an authorized sandbox account for read-only checks. The version is local. Later commands may contact the provider. Output depends on your account. Never share credentials or raw output.")}</p>
 ${cloudSteps[i].map(([cmd, valid, err, doc, auth], j) => `<section><h3>0${j + 1} · ${[T("Contrôler la CLI", "Check the CLI"), T("Vérifier l’identité", "Verify identity"), ["Amazon Bedrock", "Azure AI Search", "Vertex AI"][i]][j]}</h3>${snippet(cmd)}<p><b>${expected}</b> · ${valid}</p><p><b>${trouble}</b> · ${err}</p><div class="acFurther">${link(docs[doc], j ? "CLI" : install)}${auth ? link(docs[auth], T("Connexion", "Sign in")) : ""}</div></section>`).join("")}
 <p><em>* ${T("Ces vérifications ne lancent aucune inférence. Les exemples JSON et Python plus haut illustrent les mécanismes du cours et ne sont pas des commandes Bash.", "These checks run no inference. JSON and Python snippets above illustrate concepts and are not Bash commands.")}</em></p></details></section>`;
  }
  function cloud(n) {
    const i = keys.indexOf(n);
    if (i < 0) return;
    $(".cloudSplit")?.insertAdjacentHTML("afterend", guide(i));
    all(
      ".clipSnippet",
      (btn) =>
        (btn.onclick = async () => {
          const code = btn.parentNode.querySelector("code");
          try {
            await navigator.clipboard.writeText(code.textContent);
            btn.textContent = T("Copié", "Copied");
          } catch {
            const selection = window.getSelection();
            selection?.selectAllChildren(code);
            btn.textContent = T("Copie la sélection", "Copy selection");
          }
        }),
    );
  }
  const exercises = [
    [
      [
        [4, 0],
        T(
          "Garde 4 passages avec la recherche initiale.",
          "Keep 4 passages using initial retrieval.",
        ),
        T(
          "Les documents 2 et 4 sont utiles. Precision = 2/4, recall = 2/3.",
          "Documents 2 and 4 are useful. Precision = 2/4, recall = 2/3.",
        ),
      ],
      [
        [4, 1],
        T(
          "Après reclassement, conserve les quatre premiers.",
          "Keep the top four after reranking.",
        ),
        T(
          "Le classement commence par 2, 4, 1, 7. Precision = 75 %, recall = 100 %. Si le 7 manque, vérifie le classement et la profondeur.",
          "The ranking starts with 2, 4, 1, 7. Precision = 75%, recall = 100%. If 7 is missing, check ranking and depth.",
        ),
      ],
    ],
    [
      [
        [0, 0, 2, 0],
        T(
          "Garde 12 M€ et 8 %, omets la marge et la cause.",
          "Keep €12m and 8%, omit margin and cause.",
        ),
        T(
          "Deux faits sur trois, aucune invention. Fidélité 100 %, couverture environ 67 %.",
          "Two facts out of three, no invention. Faithfulness 100%, coverage about 67%.",
        ),
      ],
      [
        [0, 0, 0, 1],
        T(
          "Restitue les trois faits et attribue la hausse au marché allemand.",
          "Include all three facts and attribute growth to Germany.",
        ),
        T(
          "La cause est sans preuve. Fidélité 75 %, couverture 100 %. Si les deux valent 100 %, vérifie la cause.",
          "The cause lacks support. Faithfulness 75%, coverage 100%. If both read 100%, check the cause.",
        ),
      ],
    ],
    [
      [
        [50, 4, 15],
        T("Seuil 50 %, coûts 4 € et 15 €.", "Threshold 50%, costs €4 and €15."),
        T(
          "Six fausses alertes et un oubli coûtent 39 €. Le recall vaut 80 %.",
          "Six false alarms and one miss cost €39. Recall is 80%.",
        ),
      ],
      [
        [30, 4, 15],
        T(
          "Baisse le seuil à 30 % à coûts constants.",
          "Lower the threshold to 30%, keeping costs fixed.",
        ),
        T(
          "Neuf fausses alertes, aucun oubli, soit 36 €. Vérifie le coût unitaire si le total diffère.",
          "Nine false alarms, no misses, €36. Check unit costs if your total differs.",
        ),
      ],
    ],
    [
      [
        [8, 2, 4096, 12, 24, 3],
        T(
          "8 milliards de poids à 16 bits, 4 096 tokens, 12 séquences, 24 Gio dont 3 réservés.",
          "8 billion 16-bit weights, 4,096 tokens, 12 sequences and 24 GiB with 3 reserved.",
        ),
        T(
          "Environ 23,90 Gio. Le cache occupe 6 Gio.",
          "About 23.90 GiB. The cache uses 6 GiB.",
        ),
      ],
      [
        [8, 2, 4096, 13, 24, 3],
        T("Ajoute une seule séquence.", "Add one sequence."),
        T(
          "Environ 24,40 Gio. Si tu vois une marge, vérifie la capacité, les bits et la réserve.",
          "About 24.40 GiB. If you see spare capacity, check capacity, bits and overhead.",
        ),
      ],
    ],
    [
      [
        [0, 150, 0, 0],
        T(
          "Autorise la lecture et demande un nouveau remboursement de 150 € en attente d’avis.",
          "Grant access and request a new €150 refund pending review.",
        ),
        T(
          "La politique attend une décision humaine. Le service reste inactif.",
          "Policy waits for a human decision. The service stays idle.",
        ),
      ],
      [
        [0, 150, 1, 2],
        T(
          "Approuve le montant et indique un statut inconnu.",
          "Approve the amount and set status to unknown.",
        ),
        T(
          "L’arrêt se fait dès le contrôle de transaction. Vérifie le statut avant toute reprise.",
          "Processing stops at the transaction check. Verify the status before any retry.",
        ),
      ],
    ],
    [
      [
        [2, 2, 2, 32],
        T(
          "Dimension 4 096, rang 8, deux projections par couche et 32 couches.",
          "Dimension 4,096, rank 8, two projections per layer and 32 layers.",
        ),
        T(
          "64 projections × 65 536 donnent 4 194 304 paramètres ajoutés.",
          "64 projections × 65,536 give 4,194,304 added parameters.",
        ),
      ],
      [
        [2, 3, 2, 32],
        T("Double le rang à 16.", "Double rank to 16."),
        T(
          "8 388 608 paramètres ajoutés. Si le nombre est différent, vérifie les projections et les couches.",
          "8,388,608 added parameters. If different, check projections and layers.",
        ),
      ],
    ],
  ];
  function lab(i) {
    const steps = exercises[i];
    $(".labgrid").insertAdjacentHTML(
      "beforebegin",
      `<details class="panel acGuide acSteps"><summary>${T("Me guider dans ce lab", "Guide me through this lab")}</summary><p>${T("Prévois le résultat. Applique les réglages, puis compare le panneau de résultats avec le repère. Chaque bouton remplace uniquement les réglages de cette simulation.", "Predict the result. Apply the settings and compare the results panel with the checkpoint. Each button replaces only the controls of this simulation.")}</p><div class="acDuo">${steps.map(([, step, result], n) => `<div><div class="over">0${n + 1}</div><p>${step}</p><button class="btn soft" data-preset="${n}">${T("Appliquer", "Apply")} ${n + 1} ${I("down", 15)}</button><details><summary>${expected}</summary><p>${result}</p></details></div>`).join("")}</div><p>${T("En cas d’écart, réinitialise le lab puis applique l’étape à nouveau. Les pourcentages affichés peuvent être arrondis.", "If results differ, reset the lab and reapply the step. Displayed percentages may be rounded.")}</p></details>`,
    );
    all(
      "[data-preset]",
      (btn, j) =>
        (btn.onclick = () => {
          const preset = steps[j][0];
          all("#settings input,#settings select", (input) => {
            const v = preset[Number(input.id.slice(1))];
            if (input.tagName === "SELECT") input.selectedIndex = v;
            else input.value = v;
          });
          calc();
          btn.nextElementSibling.open = true;
          say(steps[j][2]);
        }),
    );
  }
  function python() {
    const panel = $("#workshop");
    if (!panel) return;
    const name = panel.querySelector(".pyBar b").textContent.trim();
    panel.querySelector(".ide").insertAdjacentHTML(
      "beforebegin",
      `<details class="acSteps"><summary>${T("Pas à pas et dépannage", "Walkthrough and troubleshooting")}</summary><ol>
 <li>${T("Lance d’abord le code intact avec Exécuter. Si tu as déjà modifié le code, télécharge ton brouillon avant de le rétablir.", "Run the original example first. If you already changed it, download your draft before restoring.")}</li>
 <li>${T("Compare la console avec la sortie de référence ci-dessous. Puis modifie une seule entrée selon la consigne et relance.", "Compare the console against the reference below. Then change one input following the exercise and run again.")}<pre>${e($("#sampleOut").textContent)}</pre></li>
 <li>${T("En local, enregistre le code d’origine dans le fichier indiqué et lance la commande ci-dessous avec Python 3 depuis son dossier. Sous Windows, tu peux remplacer python3 par py -3.", "To run locally, save the original code under the indicated filename and run this command with Python 3 from that directory. On Windows you can use py -3 instead of python3.")}<pre>python3 ${e(name)}</pre></li>
 </ol><p>${T("SyntaxError indique souvent une parenthèse ou un guillemet manquant. Pour IndentationError, vérifie les espaces dans les blocs. Pour NameError, relis les noms et la casse. Si le moteur ne démarre pas, sauvegarde ton travail puis recharge en ligne.", "For SyntaxError, check brackets and quotes. For IndentationError, check block spacing. For NameError, check spelling and case. If the engine cannot start, save your work before reloading online.")}</p></details>`,
    );
  }
  function diagram(i) {
    const slider = $("#tune");
    if (!slider) return;
    const form = slider.tagName === "SELECT",
      init = slider.value;
    const text = () =>
      form ? slider.selectedOptions[0].textContent : $("#amount").textContent;
    $(".player").insertAdjacentHTML(
      "afterend",
      `<section class="panel acGuide acCompare"><div class="over">${T("Comparaison interactive", "Interactive comparison")}</div><h2>${T("Que se passe-t-il si… ?", "What changes if…?")}</h2><p>${T("Fige le résultat A, puis change une valeur pour observer B. Les deux schémas montrent l’étape finale.", "Pin result A and change one value to explore B. Both diagrams show the final step.")}</p>
 <div class="act"><button id="captureScene" class="btn soft">${I("mark", 16)} ${T("Figer A", "Pin A")}</button>${[...new Set(form ? Array.from(slider.options, (o) => o.value) : [slider.min, init, slider.max])].map((v) => `<button class="acOption" data-probe="${v}">${form ? slider.options[+v].textContent : v + scenes[i].control[5]}</button>`).join("")}<button class="link" id="clearScene">${I("repeat", 17)} ${T("Réinitialiser", "Reset")}</button></div><div id="sceneDiff"></div>${Academy.bridge(i)}</section>`,
    );
    const preview = (letter) =>
      `<div><h3>${letter} · ${e(text())}</h3><div class="acPreview">${$("#screen svg").outerHTML}</div><p>${e($("#finding strong").textContent)}</p><small>${e($("#finding p").textContent)}</small></div>`;
    let pinned = null;
    const update = () => {
      if (pinned)
        $("#sceneDiff").innerHTML =
          `<div class="acDuo">${pinned}${preview("B")}</div>`;
    };
    slider.addEventListener("input", update);
    const set = (v) => {
      slider.value = v;
      slider.dispatchEvent(new Event("input", { bubbles: true }));
    };
    const pin = () => {
      set(slider.value);
      pinned = preview("A");
      update();
    };
    $("#captureScene").onclick = pin;
    all(
      "[data-probe]",
      (btn) =>
        (btn.onclick = () => {
          if (!pinned) pin();
          set(btn.dataset.probe);
        }),
    );
    $("#clearScene").onclick = () => {
      pinned = null;
      set(init);
      $("#sceneDiff").replaceChildren();
    };
  }
  return { tf, runPlan, cloudSteps, cloud, lab, exercises, diagram, python };
})();
