const Learn = (() => {
  const T = tr;
  const projects = [
    {
      title: T("Une baseline sans fuite", "A leakage-free baseline"),
      links: [3],
      source: "https://scikit-learn.org/stable/modules/cross_validation.html",
      summary: T(
        "Prévoir les impayés dès la signature pour de nouveaux clients. Dans 1 200 dossiers, un même client peut apparaître plusieurs fois. Les données sont supposées stables dans le temps.",
        "Predict missed payments at signing for new customers. A customer can appear more than once in 1,200 records. Assume stable conditions over time.",
      ),
      decisions: T(
        [
          [
            "Quelles données conserver à la signature ?",
            [
              "Le montant et les relances futures",
              "Le montant et la durée contractuelle",
              "Le total finalement payé",
            ],
            1,
            "Les relances et le paiement final révèlent le futur. Reconstitue les données telles qu’elles existaient à la date de décision.",
          ],
          [
            "Comment isoler le test ?",
            [
              "Réserver des clients entiers",
              "Tirer les lignes au hasard",
              "Garder la dernière facture de chaque client",
            ],
            0,
            "Des lignes d’un client déjà vu peuvent gonfler le score. Vérifie que les identifiants sont disjoints. Si la distribution évolue, intègre aussi l’ordre temporel.",
          ],
          [
            "Où apprendre les moyennes du scaler ?",
            [
              "Avant tout découpage",
              "Sur le test pour l’adapter",
              "Sur le train de chaque fold",
            ],
            2,
            "Dans un Pipeline, fit apprend sur le train et transform applique les paramètres aux autres lignes. Après le choix du modèle, mesurer une seule fois sur le test indépendant.",
          ],
        ],
        [
          [
            "Which data is available at signing?",
            [
              "Amount and future reminders",
              "Amount and contract term",
              "Total eventually paid",
            ],
            1,
            "Reminders and final payments leak the future. Reconstruct features as they were known at decision time.",
          ],
          [
            "How should you hold out a test set?",
            [
              "Reserve entire customers",
              "Randomly sample rows",
              "Keep the last invoice for each customer",
            ],
            0,
            "Previously seen customers can inflate scores. Verify disjoint IDs. If conditions change over time, account for chronology too.",
          ],
          [
            "Where should the scaler learn its means?",
            [
              "Before splitting",
              "On the test set for adaptation",
              "On each fold’s training split",
            ],
            2,
            "In a Pipeline, fit learns from training data and transform applies those parameters elsewhere. Use the independent test once after model selection.",
          ],
        ],
      ),
    },
    {
      title: T("Localiser une erreur RAG", "Isolate a RAG failure"),
      links: [0, 1],
      source:
        "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/",
      summary: T(
        "Le support teste 100 questions avec une seule clause de référence par question. Sur 80 questions, la bonne clause figure dans les cinq premiers résultats. Sur ces 80, seules 60 réponses sont justes et justifiées.",
        "Support tests 100 questions with one reference clause each. For 80 questions the right clause appears in the top five. Only 60 of those 80 answers are correct and supported.",
      ),
      decisions: T(
        [
          [
            "Quel est le Recall@5 moyen ?",
            ["60 %", "75 %", "80 %"],
            2,
            "Chaque question attend une clause. On la retrouve 80 fois sur 100. Avec plusieurs clauses pertinentes, il faudrait mesurer la fraction retrouvée pour chaque requête.",
          ],
          [
            "Quel taux de réussite observe-t-on quand la clause est présente ?",
            ["75 %", "60 %", "80 %"],
            0,
            "60 / 80 = 75 %. Ce taux est conditionnel. Les 20 réponses ratées malgré une bonne recherche méritent une analyse séparée.",
          ],
          [
            "Que vérifier avant de changer de modèle ?",
            [
              "Doubler systématiquement le top_k",
              "Rejouer les échecs avec la clause seule, puis avec le contexte envoyé",
              "Réentraîner sur le test",
            ],
            1,
            "Contrôle le contexte réellement envoyé, une éventuelle troncature et les versions concurrentes. Compare ensuite les deux sorties sur les mêmes questions et garde un lot inédit pour confirmer.",
          ],
        ],
        [
          [
            "What is mean Recall@5?",
            ["60%", "75%", "80%"],
            2,
            "Each query expects one clause. It appears 80 times out of 100. With multiple relevant clauses, compute the retrieved fraction per query.",
          ],
          [
            "What is the success rate when the clause is present?",
            ["75%", "60%", "80%"],
            0,
            "60 / 80 = 75%. This rate is conditional. Investigate the 20 failures with successful retrieval separately.",
          ],
          [
            "What should you check before switching models?",
            [
              "Always double top_k",
              "Replay failures with the clause alone and with the context actually sent",
              "Retrain on the test set",
            ],
            1,
            "Check the delivered context, truncation and conflicting versions. Compare outputs on the same questions and confirm on a fresh set.",
          ],
        ],
      ),
    },
    {
      title: T("Suspendre ou étendre un canary", "Pause or expand a canary"),
      links: [7, 8],
      source: "https://sre.google/workbook/canarying-releases/",
      summary: T(
        "Sur deux cohortes comparables de 1 000 requêtes, le p95 passe de 1,3 s à 1,9 s. Le plafond est de 1,5 s. La qualité moyenne progresse de 86 % à 89 %, mais une citation non autorisée est confirmée sur le canary. La version stable a été vérifiée.",
        "Across two comparable groups of 1,000 requests, p95 rises from 1.3 s to 1.9 s against a 1.5 s limit. Average quality improves from 86% to 89%, but a restricted citation is confirmed on the canary. The stable version has been verified.",
      ),
      decisions: T(
        [
          [
            "Quelle décision immédiate ?",
            [
              "Passer à 50 % du trafic",
              "Attendre une seconde fuite",
              "Couper le canary et ouvrir un incident",
            ],
            2,
            "Reviens à la version vérifiée, isole les caches concernés et préserve des preuves minimales. Évalue le périmètre de l’exposition. Un gain moyen ne compense pas une violation d’accès.",
          ],
          [
            "Comment calculer le p95 combiné ?",
            [
              "Faire la moyenne des deux p95",
              "Repartir des durées brutes ou de buckets compatibles",
              "Prendre le plus haut p95",
            ],
            1,
            "Les percentiles ne s’additionnent pas. Les durées permettent de recalculer le quantile et les histogrammes compatibles d’en donner une estimation. Surveille aussi le canary séparément.",
          ],
          [
            "Quelle preuve demander avant reprise ?",
            [
              "Tests de révocation et d’isolation réussis, p95 dans la cible, reprise graduelle surveillée",
              "Trois réponses correctes",
              "Un coût moyen en baisse",
            ],
            0,
            "Reproduis le défaut, vérifie la correction sur le chemin complet, puis rejoue une charge représentative avec des critères d’arrêt. Un échantillon sans fuite ne prouve pas l’absence de risque.",
          ],
        ],
        [
          [
            "What should happen immediately?",
            [
              "Move to 50% traffic",
              "Wait for another leak",
              "Stop the canary and open an incident",
            ],
            2,
            "Return to the verified release, isolate affected caches and preserve minimal evidence. Assess exposure. Better averages cannot offset an access violation.",
          ],
          [
            "How can you get a combined p95?",
            [
              "Average both p95s",
              "Use raw durations or compatible histogram buckets",
              "Use the higher p95",
            ],
            1,
            "Percentiles are not additive. Recompute from raw data or estimate from compatible histograms. Keep the canary visible separately.",
          ],
          [
            "What evidence should precede a restart?",
            [
              "Isolation and revocation tests pass, p95 meets target and a monitored ramp is ready",
              "Three successful answers",
              "Lower average cost",
            ],
            0,
            "Reproduce the failure, verify the entire corrected path and replay representative traffic with stop conditions. A clean sample cannot prove zero risk.",
          ],
        ],
      ),
    },
  ];
  const stages = [
    T("Fondamentaux", "Foundations"),
    T("Avancé", "Advanced"),
    T("Expert et production", "Expert and production"),
  ];
  const clouds = ["aws", "azure", "gcp"];
  const plans = [
    [
      T("Tronc commun", "Core curriculum"),
      T(
        "Des données à l’exploitation d’une plateforme IA.",
        "From data preparation to operating an AI platform.",
      ),
      [
        [3, 4, "p0"],
        [0, 1, 5, 2, "p1", 7, 8],
        [6, ...clouds, "p2"],
      ],
    ],
    [
      "AI Engineer",
      T(
        "Construire et évaluer un assistant qui cite ses sources.",
        "Build and evaluate an assistant that cites its sources.",
      ),
      [
        [3, 4, "p0"],
        [0, 1, "p1", 5, 2, 7, 8],
        ["azure", "p2"],
      ],
    ],
    [
      "AI Platform Engineer",
      T(
        "Dimensionner le serving et piloter une mise en production.",
        "Plan serving capacity and roll out a model safely.",
      ),
      [
        [3, 4],
        [0, 1, 2, 8, 7],
        [6, ...clouds, "p2"],
      ],
    ],
    [
      "AI Security Engineer",
      T(
        "Protéger l’accès aux documents et contrôler les actions.",
        "Protect document access and govern tool use.",
      ),
      [
        [3, "p0"],
        [0, 1, 2, 7, 8],
        ["aws", "azure", "p2"],
      ],
    ],
    [
      "Cloud AI",
      T(
        "Comparer les architectures et traiter trois incidents Cloud.",
        "Compare architectures and handle three cloud incidents.",
      ),
      [[3, 4], [0, 1, 7, 8], clouds],
    ],
    ...Academy.plans,
  ];
  const allKeys = [...plans[0][2].flat(), ...Academy.lessons.keys()];
  const labels = () => Academy.stages[state.track - 5] || stages;
  function route(k) {
    if (Academy.get(k)) return k;
    return typeof k === "number"
      ? "module/" + k
      : clouds.includes(k)
        ? "cloud/" + k
        : "project/" + k[1];
  }
  function title(k) {
    if (Academy.get(k)) return Academy.get(k).title;
    return typeof k === "number"
      ? course[k].title
      : clouds.includes(k)
        ? Cloud.title(k)
        : projects[k[1]].title;
  }
  const keyOf = (path) => allKeys.find((k) => route(k) === path);
  const isProject = (k) => typeof k === "string" && k.startsWith("p");
  const projectScore = (i) =>
    [0, 1, 2].filter((j) => state.projects.includes(3 * i + j)).length;
  function done(k) {
    if (Academy.get(k)) return state.academy?.includes(k) || false;
    return typeof k === "number"
      ? state.done.includes(k)
      : isProject(k)
        ? projectScore(+k[1]) === 3
        : state.cloud.includes(clouds.indexOf(k));
  }
  // A finished reading contributes to the path. Only assessments grant a pass.
  const covered = (k) => done(k) || !!state.readLessons?.includes(route(k));
  function afterReading(current) {
    const fromMap = goalNext(current);
    if (fromMap) return fromMap;
    const chosen = plans[state.track][2].flat();
    const group = current.split("/")[0];
    const sequence = chosen.includes(keyOf(current))
      ? chosen
      : group === "debutant" || group === "expert"
        ? [...Academy.lessons.keys()].filter((k) => k.startsWith(group + "/"))
        : plans[0][2].flat();
    const i = sequence.indexOf(keyOf(current));
    const remaining = [...sequence.slice(i + 1), ...sequence.slice(0, i)];
    const candidate = remaining.find((k) => !covered(k));
    if (candidate === undefined)
      return `<a class="btn" href="#paths">${T("Voir les parcours", "Explore learning paths")} ${I("arrow", 16)}</a>`;
    return `<a class="btn" href="#${route(candidate)}">${T("Suite", "Next")} · ${e(title(candidate))} ${I("arrow", 16)}</a>`;
  }
  const started = (k) =>
    typeof k === "number"
      ? state.visited.includes(k)
      : state.seen.includes(route(k));
  function stats(keys = plans[state.track][2].flat()) {
    const total = keys.length,
      passed = keys.filter(covered).length;
    const pending = keys.filter((k) => !covered(k)),
      target = pending.find((k) => route(k) === state.current) ?? pending[0];
    return {
      passed,
      total,
      percent: Math.round((100 * passed) / total),
      target,
    };
  }
  // Only additive achievements are shared. A second tab must not change the
  // active goal, screen or unsaved answer in the lesson currently being read.
  function mergeProgress(stored, replace = false) {
    function include(key, valid) {
      const prior = replace ? [] : state[key] || [];
      const incoming = Array.isArray(stored?.[key]) ? stored[key] : [];
      state[key] = valid.filter(
        (id) => prior.includes(id) || incoming.includes(id),
      );
    }
    const routes = allKeys.map(route);
    include("readLessons", routes);
    include("seen", routes);
    include("academy", [...Academy.lessons.keys()]);
    include(
      "done",
      course.map((_, i) => i),
    );
    include(
      "projects",
      projects.flatMap((p, i) => p.decisions.map((_, j) => 3 * i + j)),
    );
    include(
      "cloud",
      clouds.map((_, i) => i),
    );
    include(
      "toolPass",
      Toolkit.items.map((t) => t.id),
    );
    include("puzzles", Studio.keys);
    include(
      "systems",
      Connections.cases.map((_, i) => i),
    );
  }
  function restore(stored) {
    mergeProgress(stored, true);
    state.reading = {};
    for (const k of allKeys) {
      const r = route(k),
        n = stored.reading?.[r];
      if (Number.isInteger(n) && n >= 1 && n <= 8) state.reading[r] = n;
    }
    state.mapGoal = keyOf(stored.mapGoal) !== undefined ? stored.mapGoal : null;
    state.hideCC = stored.hideCC === true;
    state.voiceOff = stored.voiceOff === true;
    state.track =
      Object.keys(stored).length === 0
        ? 5
        : Number.isInteger(stored.track) && plans[stored.track]
          ? stored.track
          : 0;
    state.lastLesson =
      keyOf(stored.lastLesson) !== undefined ? stored.lastLesson : null;
    state.current =
      keyOf(stored.current) !== undefined
        ? stored.current
        : stored.current === null || state.last === null
          ? null
          : "module/" + state.last;
  }
  const next = () => {
    const { target } = stats();
    return target === undefined ? "entretiens" : route(target);
  };
  const pathName = T("Parcours de formation", "Learning paths");
  const filmsName = T("Les films d’Atlas", "Atlas films");
  const badge = (keys, label) => {
    const { passed, total, percent } = stats(keys);
    return `<div class="meterHead"><b>${label}</b><span>${passed} / ${total} · ${percent} %</span></div><progress class="trackMeter" aria-label="${label}" value="${passed}" max="${total}">${percent}%</progress>`;
  };
  const mini = () =>
    `<a class="learnMini" href="#paths">${badge(undefined, plans[state.track][0])}</a>`;
  function more() {
    return `<nav class="studyLinks" aria-label="${T("Explorer Atlas", "Explore Atlas")}"><a href="#paths">${I("flow", 18)}${pathName}</a><a href="#carte">${I("layers", 17)}${Architecture.title}</a><a href="#studio">${I("code", 17)}${Studio.title}</a><a href="#systems">${I("layers", 18)}${Connections.title} · 6</a><a href="#tools">${I("layers", 18)}${Toolkit.title} · ${Toolkit.items.length}</a><a href="#films">${I("play", 15)}${filmsName} · 12</a></nav>`;
  }
  function goalNext(current) {
    if (!state.mapGoal || !current) return "";
    const order = Architecture.ordered(state.mapGoal);
    if (!order.includes(current)) return "";
    const to = order.find((r) => !covered(keyOf(r)) && r !== current);
    if (!to)
      return `<a class="btn" href="#carte/${state.mapGoal}">${T("Bilan de mon objectif", "Review my goal")} ${I("arrow", 16)}</a>`;
    return `<a class="btn" href="#${to}">${T("Suite", "Next")} · ${e(title(keyOf(to)))} ${I("arrow", 16)}</a>`;
  }
  function forward() {
    const mapped = goalNext(location.hash.slice(1));
    if (mapped) return mapped;
    const { target } = stats();
    return `<a class="btn" href="#${next()}">${target === undefined ? T("Préparer un entretien", "Interview practice") : title(target)} ${I("arrow", 17)}</a>`;
  }
  function dashboard(full = false) {
    const [label, desc, levels] = plans[state.track],
      { percent, target } = stats();
    return `<section class="learnBoard">
<div class="boardTop">
  <div class="goalField">
    <label for="track">${T("Mon objectif", "My goal")}</label>
    <div class="goalMenu">
      <span class="goalIcon">${I(["layers", "code", "flow", "mark", "cloud", "book", "lab"][state.track], 17)}</span>
      <select id="track" aria-describedby="trackDescription" aria-label="${T("Choisir mon parcours", "Choose my path")}">${plans.map(([l], i) => `<option value="${i}" ${i === state.track ? "selected" : ""}>${l}</option>`).join("")}</select>
      <span class="goalArrow">${I("down", 18)}</span>
    </div>
    <p id="trackDescription">${desc}</p>
  </div>
  <div class="boardProgress">${badge(undefined, T("Progression", "Progress"))}
    <div class="nextAction"><span>${percent === 100 ? T("Parcours terminé", "Path complete") : started(target) ? T("Reprendre", "Resume") : T("Prochaine étape", "Up next")}</span>${forward()}</div>
  </div>
</div>
<div class="boardLevels">${levels.map((keys, i) => `<a href="#paths/${i}">${badge(keys, labels()[i])}</a>`).join("")}</div>
${full ? "" : more()}</section>`;
  }
  const status = (k) =>
    done(k)
      ? T("Test réussi", "Passed")
      : covered(k)
        ? T("Lu", "Read")
        : started(k)
          ? T("En cours", "In progress")
          : T("À commencer", "Not started");
  function paths(n) {
    const { target } = stats();
    main.innerHTML =
      intro(
        pathName,
        T(
          "Choisis un objectif. Les leçons terminées sont conservées et toutes les étapes restent accessibles.",
          "Choose a goal. Completed lessons carry over and all steps stay available.",
        ),
      ) +
      Academy.levels() +
      dashboard(true) +
      `<div class="studyLinks"><a href="#carte">${I("flow", 17)} ${Architecture.title}</a><a href="#tools/litellm">LiteLLM · AI Gateway</a></div>` +
      Connections.banner() +
      `<p class="trackNote">${T("Choisis « Terminer la leçon » pour avancer. Les exercices sont facultatifs. Les tests réussis restent indiqués séparément.", "Select “Finish lesson” to advance. Exercises are optional. Passed checks are tracked separately.")} ${persistent ? T("Progression enregistrée sur ce navigateur.", "Saved in this browser.") : T("Stockage indisponible. Progression limitée à cette session.", "Storage unavailable. Progress lasts for this session only.")}</p>` +
      plans[state.track][2]
        .map(
          (keys, i) =>
            `<section class="trackSection" id="level${i}" tabindex="-1"><div class="over">${T("Niveau", "Level")} 0${i + 1}</div><h2>${labels()[i]}</h2>${keys.map((k) => `<a href="#${route(k)}" class="pathStep ${k === target ? "upNext" : ""}"><span>${I(covered(k) ? "check" : isProject(k) ? "lab" : typeof k === "number" || Academy.get(k) ? "book" : "cloud", 21)}</span><div><small>${typeof k === "number" || Academy.get(k) ? "Module" : isProject(k) ? T("Projet guidé", "Guided project") + " · " + projectScore(+k[1]) + "/3" : "Cloud"}</small><b>${title(k)}</b></div><small>${k === target ? T("À suivre", "Up next") : status(k)}</small>${I("chev", 16)}</a>`).join("")}</section>`,
        )
        .join("") +
      more();
    if (["0", "1", "2"].includes(n))
      requestAnimationFrame(() => {
        const el = $("#level" + n);
        if (el) {
          el.focus({ preventScroll: true });
          moveTo(el);
        }
      });
    return pathName;
  }

  function refresh() {
    all(
      ".learnMini",
      (el) => (el.innerHTML = badge(undefined, plans[state.track][0])),
    );
  }
  function project(i) {
    const p = projects[i];
    if (!p) return paths();
    const steps = p.decisions
      .map(([q, opts, right, why], j) => {
        const passed = state.projects.includes(3 * i + j);
        return `<section class="panel decision"><div class="over">${T("Décision", "Decision")} 0${j + 1} / 03</div><h2>${q}</h2><div class="gap">${opts.map((answer, k) => `<button class="opt" aria-pressed="${passed && k === right}">${I(passed && k === right ? "check" : "circle", 18)}${answer}</button>`).join("")}</div><div aria-live="polite">${passed ? `<div class="response good">${why}</div>` : ""}</div></section>`;
      })
      .join("");
    main.innerHTML = `<a class="link" href="#paths">${I("back")}${pathName}</a>${intro(p.title, p.summary)}
 <div class="projectWork">${mini()}<p class="trackNote">${T("Projet guidé · Données simulées", "Guided project · Simulated data")} · <strong id="projectTotal" role="status">${projectScore(i)} / 3</strong></p>${steps}
 <div id="projectNext">${projectScore(i) === 3 ? forward() : ""}</div>
 <div class="panel"><h3>${T("Pour réviser", "Review")}</h3><div class="studyLinks">${p.links.map((n) => `<a href="#module/${n}">${course[n].title}${I("arrow", 16)}</a>`).join("")}</div><a class="source" href="${p.source}" target="_blank" rel="noopener noreferrer">${["scikit-learn · Cross-validation", "Ragas · Context Recall", "Google SRE · Canarying Releases"][i]}${I("external", 17)}</a></div></div>`;
    all(".decision", (section, j) => {
      const [, opts, right, why] = p.decisions[j],
        buttons = section.querySelectorAll("button");
      buttons.forEach(
        (b, k) =>
          (b.onclick = () => {
            const pass = k === right,
              key = 3 * i + j;
            if (pass && !state.projects.includes(key)) {
              state.projects.push(key);
              save();
              refresh();
              $("#projectTotal").textContent = projectScore(i) + " / 3";
              if (projectScore(i) === 3)
                $("#projectNext").innerHTML = forward();
            }
            buttons.forEach((btn, v) => {
              btn.setAttribute("aria-pressed", k === v);
              btn.innerHTML =
                I(k === v && pass ? "check" : "circle", 18) + opts[v];
            });
            section.lastElementChild.innerHTML = `<div class="response ${pass ? "good" : "bad"}"><strong>${pass ? T("Décision validée. ", "Decision confirmed. ") : T("À revoir. ", "Try again. ")}</strong>${why}</div>`;
          }),
      );
    });
    return p.title;
  }
  const episode = (id) => Films.info(id, EN);
  const stamp = (n) => "0:" + String(Math.floor(n)).padStart(2, "0");
  function draw(canvas, film, time) {
    if (typeof Path2D === "undefined") return false;
    const ctx = canvas.getContext?.("2d");
    if (!ctx) return false;
    ctx.setTransform(canvas.width / 1280, 0, 0, canvas.height / 720, 0, 0);
    Films.paint(ctx, film, time, EN);
    return true;
  }
  function library() {
    main.innerHTML =
      intro(
        filmsName,
        T(
          "Douze cas en 46 secondes chacun. Choisis une question, explore les étapes puis teste le mécanisme.",
          "Twelve cases, each in 46 seconds. Pick a question, explore the steps and try the mechanism.",
        ),
      ) +
      `<div class="learnGrid">${Films.ids
        .map((id, i) => {
          const f = episode(id);
          return `<a class="filmCard" href="#films/${id}"><canvas aria-hidden="true" width="640" height="360"></canvas><div><div class="over">${f.category}</div><h2>${f.title}</h2><p>${f.chapters[0].text}</p><small>${I("play", 13)} ${stamp(Films.duration)} · 6 ${T("séquences", "scenes")}</small></div></a>`;
        })
        .join("")}</div>` +
      more();
    function paintPosters() {
      all(".filmCard canvas", (canvas, i) => {
        if (!draw(canvas, episode(Films.ids[i]), [12, 22, 31][i % 3]))
          canvas.hidden = true;
      });
    }
    paintPosters();
    document.fonts?.ready.then(paintPosters);
    return filmsName;
  }
  let dispose, pauseActive;
  function stop() {
    Architecture.stop();
    dispose?.();
    dispose = null;
    pauseActive = null;
  }
  function films(id) {
    const film = episode(id);
    if (!film) return library();
    const { n, chapters } = film;
    const sound = T("Musique", "Music"),
      wide = T("Agrandir", "Expand");
    main.innerHTML = `<div class="row"><a class="link" href="#films">${I("back")}${filmsName}</a><span class="over">${film.category}</span></div>
 <div class="screening"><article><h1>${film.title}</h1>
 <section class="screen" aria-label="${film.title}">
 <canvas width="1280" height="720" aria-hidden="true"></canvas>
 <div id="filmCaption"></div>
 <div class="screenControls">
 <input id="playhead" type="range" min="0" max="${Films.duration}" value="0" step="0.1" aria-label="${T("Position de lecture", "Playback position")}">
 <div><button id="transport"></button><span id="timecode"></span>
 <select aria-label="${T("Vitesse de lecture", "Playback speed")}" id="pace">${[0.5, 0.75, 1, 1.25, 1.5, 2].map((v) => `<option value="${v}" ${v === 1 ? "selected" : ""}>${v}×</option>`).join("")}</select>
 <select id="filmVoice" aria-label="${T("Langue de la voix", "Narration language")}"><option value="fr">${T("Voix FR", "Voice FR")}</option><option value="en">${T("Voix EN", "Voice EN")}</option><option value="off">${T("Sans voix", "Voice off")}</option></select>
 <button id="cc" aria-controls="filmCaption"></button>
 <button id="score" aria-pressed="false">♫ ${sound}</button>
 <button id="expandFilm" aria-pressed="false">${wide}</button></div><small role="status" id="voiceState"></small></div></section>
 <div class="formulaKey"><div class="over">${T("Clé de lecture", "Reading the diagram")}</div><p id="mathTip"></p></div>
 <div class="studyLinks"><a class="btn" href="#${film.route}">${n < 3 ? T("Résoudre le cas Cloud", "Solve the cloud case") : T("Manipuler le schéma", "Try the diagram")} ${I("arrow", 17)}</a>
 ${n < 3 ? `<a href="#tools/${Toolkit.byKey(id).id}">${Toolkit.byKey(id).name}</a>` : `<a href="#module/${n - 3}">${course[n - 3].title}</a>`}</div>
 <p class="trackNote">${T("Chiffres illustratifs. Voix de synthèse en français et en anglais. Sous-titres dans la langue du site et musique facultative. Les sources sont dans le cours associé.", "Illustrative figures. Synthetic French and English narration. Captions follow the site language. Music is optional. See the linked lesson for sources.")}</p>
 <div class="row filmSwitch">${[-1, 1]
   .map((d) => {
     const dest = episode(Films.ids[n + d]);
     return dest
       ? `<a class="link" href="#films/${dest.id}">${d < 0 ? I("back") : ""}${dest.title}${d > 0 ? I("chev") : ""}</a>`
       : "";
   })
   .join("")}</div>
 </article>
 <aside class="panel shotList"><h2>${T("Séquences", "Scenes")}</h2>${chapters.map((c) => `<button><small>${stamp(c.at)}</small><b>${c.title}</b></button>`).join("")}</aside></div>
 <details class="panel scriptText"><summary>${T("Transcription complète", "Full transcript")}</summary>${chapters.map((c) => `<h3>${stamp(c.at)} · ${c.title}</h3><p>${c.text}</p>`).join("")}</details>`;
    const canvas = $(".screen canvas"),
      screen = $(".screen"),
      cursor = $("#playhead"),
      play = $("#transport"),
      audioBtn = $("#score"),
      pace = $("#pace"),
      expand = $("#expandFilm"),
      duration = Films.duration;
    let time = 0,
      speed = 1,
      last = -1,
      playing = false,
      muted = true,
      ctx,
      source,
      buffer,
      handle,
      base,
      then,
      dead = false,
      previous = -1;
    const buttons = main.querySelectorAll(".shotList button");
    const voice = $("#filmVoice"),
      cc = $("#cc"),
      caption = $("#filmCaption"),
      status = $("#voiceState");
    const language = EN ? "en" : "fr";
    let media,
      attempt = 0,
      request,
      voiceReady = false;
    voice.value = state.voiceOff ? "off" : language;
    function setCC(value) {
      caption.hidden = !value;
      cc.setAttribute("aria-pressed", value);
      cc.textContent = (value ? "✓ " : "") + T("Sous-titres", "Captions");
    }
    setCC(!state.hideCC);
    cc.onclick = () => {
      state.hideCC = !caption.hidden;
      setCC(!state.hideCC);
      save();
    };
    const detach = () => {
      request?.abort();
      ++attempt;
      voiceReady = false;
      if (media) {
        media.onended = media.onerror = media.onloadedmetadata = null;
        media.pause();
        media.removeAttribute("src");
        media.load();
        media = undefined;
      }
    };
    function unavailable() {
      if (dead) return;
      const wasPlaying = playing;
      detach();
      play.disabled = false;
      status.textContent = T(
        "Voix indisponible. Les sous-titres restent accessibles.",
        "Audio unavailable. You can still use captions.",
      );
      voice.value = "off";
      setCC(true);
      if (wasPlaying) {
        base = time;
        then = performance.now();
      }
    }
    async function loadVoice() {
      detach();
      play.disabled = false;
      status.textContent = "";
      if (voice.value === "off") return;
      if (typeof Audio === "undefined" || typeof fetch !== "function")
        return unavailable();
      const ref = attempt;
      play.disabled = true;
      status.textContent = T("Préparation de la voix…", "Loading narration…");
      request = new AbortController();
      const timeout = setTimeout(() => {
        if (!dead && attempt === ref && !voiceReady) unavailable();
      }, 12000);
      try {
        const r = await fetch(
          "./assets/voice-" + voice.value + "-" + Math.floor(n / 3) + ".txt",
          { signal: request.signal },
        );
        if (!r.ok) throw Error();
        const clip = (await r.text())
          .trim()
          .split(/\r?\n\r?\n/)
          [n % 3].replace(/\s/g, "");
        if (dead || ref !== attempt) return;
        const a = (media = new Audio());
        a.preload = "auto";
        a.preservesPitch = true;
        a.onerror = () => {
          if (media === a) unavailable();
        };
        a.onended = () => {
          if (media === a && playing) seek(duration);
        };
        a.onloadedmetadata = () => {
          clearTimeout(timeout);
          if (media !== a) return;
          voiceReady = true;
          play.disabled = false;
          status.textContent = "";
        };
        a.src = "data:audio/mp4;base64," + clip;
        a.load();
      } catch {
        if (attempt === ref) unavailable();
      }
    }
    voice.onchange = () => {
      pause();
      state.voiceOff = voice.value === "off";
      save();
      loadVoice();
    };
    loadVoice();
    const math = [
      T(
        "Le serveur croise le tenant et les droits du lecteur à chaque requête. Il filtre aussi les citations et sépare les entrées de cache.",
        "The server checks tenant and reader permissions on every request. It also filters citations and isolates cache entries.",
      ),
      T(
        "RRF additionne 1 / (k + r) par liste qui contient le document. Ici k vaut 60 et le premier rang vaut 1. Un document absent apporte zéro. Les listes ont le même poids.",
        "RRF adds 1 / (k + r) for each list containing the document. Here k is 60 and ranks start at 1. Missing documents contribute zero. Both lists have equal weight.",
      ),
      T(
        "U indique un tirage uniforme en millisecondes. Le premier retry a l’indice i = 0. Le plafond borne l’attente. Respecte aussi le délai du fournisseur et le budget de bout en bout.",
        "U samples a uniform delay in milliseconds. The first retry uses i = 0. A cap bounds the delay. Respect provider guidance and the end-to-end deadline too.",
      ),
      T(
        "Le point désigne le produit scalaire et les doubles barres la norme euclidienne. Le cosinus est indéfini pour un vecteur nul. Aucun seuil de pertinence n’est universel.",
        "The dot denotes a dot product and double bars the Euclidean norm. Zero vectors have no defined cosine similarity. There is no universal relevance threshold.",
      ),
      T(
        "F compte les affirmations appuyées parmi celles du résumé. C compte les faits attendus présents parmi ceux de la référence. Définis la règle quand le dénominateur est nul.",
        "F measures supported claims among summary claims. C measures covered facts among expected facts. Set a policy for zero denominators.",
      ),
      T(
        "Une clé identifie une opération métier. Enregistre aussi l’empreinte des paramètres et le résultat. La durée de validité et les garanties dépendent du fournisseur.",
        "One key identifies a business operation. Store a fingerprint of its parameters and the outcome. Expiry and guarantees depend on the provider.",
      ),
      T(
        "FP compte les fausses alertes et FN les urgences manquées. Le coût en euros ne couvre ici que ces deux erreurs. Seuls trois seuils sont comparés.",
        "FP counts false alarms and FN counts missed emergencies. This cost in euros covers just these errors. Only three thresholds are compared.",
      ),
      T(
        "Pour une tête, s = QKᵀ / √dₖ avant masquage. Chaque ligne de softmax donne des poids de somme 1. Ici les valeurs sont scalaires et aucun token n’est masqué.",
        "For one head, s = QKᵀ / √dₖ before masking. Each softmax row sums to one. The example uses scalar values with no masked tokens.",
      ),
      T(
        "Pour LoRA classique, ΔW = (α / r) BA. On entraîne r × (entrée + sortie) paramètres par projection, hors biais. Les poids gelés occupent toujours de la mémoire.",
        "In classic LoRA, ΔW = (α / r) BA. Each projection trains r × (input + output) parameters, excluding biases. Frozen weights still occupy memory.",
      ),
      T(
        "Le facteur 2 compte clés et valeurs. Multiplie couches L, têtes KV H, dimension par tête D, tokens conservés T et octets par élément b. Somme sur les séquences puis divise par 2³⁰ pour obtenir des Gio. Hors fragmentation.",
        "The factor 2 counts keys and values. Multiply layers L, KV heads H, head dimension D, cached tokens T and bytes per element b. Sum across sequences and divide by 2³⁰ for GiB. Excludes fragmentation.",
      ),
      T(
        "Une décision positive requiert ici deux conditions simultanées. Si une permission est inconnue ou révoquée, le serveur refuse la lecture.",
        "A positive decision needs both conditions. If a permission is unknown or revoked, the server denies the read.",
      ),
      T(
        "A et B démarrent ensemble. G attend les deux résultats. En cas de départ décalé, compare les heures de fin et ajoute aussi les temps d’attente hors des spans.",
        "A and B start together. G waits for both. With staggered starts, compare end times and include waits outside the spans.",
      ),
    ][n];
    $("#mathTip").textContent = math;

    function silence() {
      if (source) {
        source.stop();
        source.disconnect();
        source = null;
      }
    }
    function sync() {
      silence();
      if (!ctx || muted || !playing || time >= duration) return;
      source = ctx.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = speed;
      const gain = ctx.createGain();
      gain.gain.value = voiceReady ? 0.22 : 0.7;
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0, time);
    }
    function paint(force = false) {
      const index = Films.shot(time),
        c = chapters[index];
      const still = reduced();
      if (!still || index !== last || force) {
        // A paused chapter uses a settled illustration while the clock stays at the exact cue.
        const pos =
          still || (!playing && time === c.at)
            ? Math.min(duration, c.at + (index > 0 ? 5.7 : 4.9))
            : time;
        if (!draw(canvas, film, pos)) canvas.hidden = true;
      }
      const line =
        (!playing && (time === c.at || time === duration)) || still
          ? c.text
          : (film.cues.find(([from, to]) => time >= from && time < to)?.[2] ??
            "");
      if (caption.textContent !== line) caption.textContent = line;
      if (index !== last) {
        buttons.forEach((b, j) => b.setAttribute("aria-pressed", j === index));
        last = index;
      }
      if (force || previous !== Math.floor(time * 10)) {
        cursor.value = time;
        cursor.setAttribute(
          "aria-valuetext",
          stamp(time) + " / " + stamp(duration),
        );
        $("#timecode").textContent = stamp(time) + " / " + stamp(duration);
        previous = Math.floor(time * 10);
      }
    }
    function update() {
      play.innerHTML = playing
        ? T("Pause", "Pause")
        : time >= duration
          ? I("repeat", 15) + T("Revoir", "Replay")
          : I("play", 14) + T("Lecture", "Play");
    }
    function frame(now) {
      if (!playing || dead) return;
      time = voiceReady
        ? Math.min(duration, media.currentTime)
        : Math.min(duration, base + (Math.max(0, now - then) * speed) / 1000);
      paint();
      if (time >= duration) pause();
      else handle = requestAnimationFrame(frame);
    }
    function pause() {
      playing = false;
      media?.pause();
      cancelAnimationFrame(handle);
      silence();
      update();
    }
    function seek(pos) {
      time = Math.min(duration, Math.max(0, pos));
      base = time;
      then = performance.now();
      if (voiceReady) {
        media.playbackRate = speed;
        media.currentTime = time;
      }
      if (time >= duration) pause();
      sync();
      paint(true);
      update();
    }
    play.onclick = () => {
      if (playing) return pause();
      playing = true;
      seek(time >= duration ? 0 : time);
      if (voiceReady) {
        const a = media;
        a.play().catch((err) => {
          if (playing && !dead && media === a && err.name !== "AbortError")
            unavailable();
        });
      }
      handle = requestAnimationFrame(frame);
    };
    canvas.onclick = () => play.click();
    cursor.oninput = () => seek(+cursor.value);
    pace.onchange = () => {
      speed = +pace.value;
      seek(time);
    };
    buttons.forEach(
      (b, j) =>
        (b.onclick = () => {
          seek(chapters[j].at);
          if (screen.getBoundingClientRect().top < -5) moveTo(screen);
        }),
    );
    audioBtn.onclick = async () => {
      try {
        if (!ctx) {
          ctx = new AudioContext();
          const data = Films.score(n);
          buffer = ctx.createBuffer(1, data.length, Films.rate);
          buffer.copyToChannel(data, 0);
        }
        if (ctx.state === "suspended") await ctx.resume();
        if (dead) return;
        muted = !muted;
        audioBtn.setAttribute("aria-pressed", !muted);
        seek(time);
      } catch {
        audioBtn.disabled = true;
        audioBtn.textContent = T("Son indisponible", "Audio unavailable");
        silence();
      }
    };
    const toggle = () => {
      const big = screen.classList.toggle("expandedFilm");
      document.body.classList.toggle("filmOpen", big);
      expand.setAttribute("aria-pressed", big);
      expand.textContent = big ? T("Réduire", "Shrink") : wide;
      if (big) expand.focus({ preventScroll: true });
    };
    expand.onclick = toggle;
    const escape = (ev) => {
      if (screen.classList.contains("expandedFilm")) {
        if (ev.key === "Escape") toggle();
        if (
          ev.key === "Tab" &&
          ((ev.shiftKey && document.activeElement === cursor) ||
            (!ev.shiftKey && document.activeElement === expand))
        ) {
          ev.preventDefault();
          (ev.shiftKey ? expand : cursor).focus();
        }
      }
    };
    document.addEventListener("keydown", escape);
    document.fonts?.ready.then(() => {
      if (!dead && !playing) paint(true);
    });
    paint(true);
    update();
    pauseActive = pause;
    dispose = () => {
      dead = true;
      detach();
      pause();
      ctx?.close().catch(() => {});
      document.body.classList.remove("filmOpen");
      document.removeEventListener("keydown", escape);
    };
    return film.title;
  }

  function setup() {
    state.toolPass ??= [];
    state.academy ??= [];
    state.systems ??= [];
    state.puzzles ??= [];
    $(".colophon section")?.insertAdjacentHTML(
      "beforeend",
      `<a href="#debutant">${T("Débutant", "Beginner")}</a><a href="#expert">${T("Expert", "Expert")}</a><a href="#paths">${pathName}</a><a href="#studio">${I("code", 17)}${Studio.title}</a><a href="#systems">${Connections.title}</a><a href="#tools">${Toolkit.title}</a><a href="#films">${filmsName}</a>`,
    );
    main.addEventListener("change", (ev) => {
      if (ev.target.id !== "track") return;
      state.track = +ev.target.value;
      state.mapGoal = null;
      main.querySelector("[data-active-goal]")?.remove();
      state.current = null;
      state.lastLesson = null;
      save();
      const home = !location.hash.startsWith("#paths");
      if (home) $(".learnBoard").outerHTML = dashboard();
      if (home) {
        const button = $(".hero .btn");
        button.innerHTML =
          I("play", 16) +
          (next() === "entretiens"
            ? T("Préparer un entretien", "Interview practice")
            : T("Commencer le parcours", "Start learning"));
        button.href = "#" + next();
      } else paths();
      $("#track").focus({ preventScroll: true });
      say(plans[state.track][0] + " · " + stats().percent + " %");
    });
    main.addEventListener("click", (ev) => {
      if (ev.target.closest(".cloudPage .caseActions button")) {
        refresh();
        if ($("#cloudAnswer .good"))
          $("#cloudAnswer").insertAdjacentHTML("beforeend", forward());
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pauseActive?.();
    });
    window.addEventListener("pagehide", () => pauseActive?.());
    modal.addEventListener("toggle", () => {
      if (modal.open) pauseActive?.();
    });
  }
  function view(p, n) {
    const level = Academy.view(p, n);
    if (level) return level;
    if (p === "carte") return Architecture.mapView();
    if (p === "modeles") return ModelGuide.view();
    if (p === "studio") return Studio.view(n);
    if (p === "systems") return Connections.view(n);
    if (p === "tools") return Toolkit.view(n);
    if (p === "compare") return Toolkit.compare(n);
    if (p === "paths") return paths(n);
    if (p === "ateliers") return Fieldwork.view(n);
    if (p === "operations") return Operations.view(n);
    if (p === "forge") return Forge.view(n);
    if (p === "ressources") return Fieldwork.resources();
    if (p === "project") return project(+n);
    if (p === "films") return films(n);
  }
  // One decision per module. Choose a tool for the stated constraint.
  const drills = [
    [
      "neoa",
      T(
        "L’avenant B remplace A, qui corrige le contrat initial. Quel outil permet de suivre ces liens explicites avec une requête de graphe ?",
        "Amendment B supersedes A, which corrects the original contract. Which tool follows those explicit links with a graph query?",
      ),
      T(
        "Dans Neo4j, parcours les relations entre avenants et contrôle les dates. Qdrant aide à retrouver un passage voisin et le Hub de Hugging Face à retrouver la révision de l’encodeur. La similarité seule ne détermine pas quel texte prévaut.",
        "Traverse the amendment edges in Neo4j and check effective dates. Qdrant helps find similar clauses and the Hugging Face Hub identifies the encoder revision. Similarity alone cannot establish precedence.",
      ),
    ],
    [
      "ml",
      T(
        "L’équipe a testé douze prompts sur le même lot. Où conserver dans des runs les paramètres, les scores et les sorties annotées de chaque essai ?",
        "Your team tested twelve prompts on the same batch. Which tool records each trial’s parameters, scores and annotated outputs in runs?",
      ),
      T(
        "MLflow Tracking associe les métriques et les artefacts à chaque run. Référence la version du dataset du Hub et conserve le lien vers la trace OpenTelemetry pour diagnostiquer un appel lent. Retire les données sensibles des artefacts.",
        "MLflow Tracking ties metrics and artifacts to each run. Record the Hub dataset version and link an OpenTelemetry trace to investigate a slow call. Redact sensitive artifacts.",
      ),
    ],
    [
      "mcp.png",
      T(
        "Un éditeur de code et un assistant doivent découvrir les mêmes outils avec tools/list. Quel contrat d’échange adopter ?",
        "An editor and an assistant need to discover the same tools with tools/list. Which protocol defines that exchange?",
      ),
      T(
        "MCP définit la découverte et les appels. LangChain peut piloter la boucle de décision. FastAPI peut héberger l’API métier. Chaque opération reste soumise à une autorisation côté serveur.",
        "MCP specifies discovery and invocation. LangChain can run the decision loop. FastAPI can host the business API. Enforce authorization on the server for every operation.",
      ),
    ],
    [
      "panda1",
      T(
        "1 000 factures deviennent 1 014 lignes après enrichissement. Avec quel outil imposer une jointure many_to_one sur la table clients ?",
        "Enriching 1,000 invoices produces 1,014 rows. Which tool can enforce a many_to_one join against the customer table?",
      ),
      T(
        "pandas vérifie la cardinalité avec validate. Commence par identifier les clés répétées dans la table clients. NumPy effectue les calculs sur les tableaux et scikit-learn entraîne la baseline une fois les données vérifiées.",
        "pandas checks cardinality with validate. Inspect duplicate keys in the customer table first. NumPy handles array calculations and scikit-learn fits the baseline after data checks.",
      ),
    ],
    [
      "ptl",
      T(
        "La loss ne baisse plus. Où inspecter les gradients des poids après backward() ?",
        "The loss has stopped falling. Where can you inspect weight gradients after backward()?",
      ),
      T(
        "Avec PyTorch, inspecte grad sur les paramètres entraînables avant de remettre les gradients à zéro. Jupyter sert à explorer ces mesures et le Hub à identifier le checkpoint initial. Vérifie aussi que l’optimiseur reçoit les bons paramètres.",
        "In PyTorch inspect grad on trainable parameters before clearing gradients. Use Jupyter to explore the measurements and the Hub to identify the starting checkpoint. Also check which parameters the optimizer received.",
      ),
    ],
    [
      "hf",
      T(
        "Un adaptateur LoRA a été appris sur un checkpoint public. Quel outil permet de télécharger le modèle de base du Hub au commit exact utilisé ?",
        "A LoRA adapter was trained on a public checkpoint. Which tool downloads the base model from the Hub at the exact training commit?",
      ),
      T(
        "Le client huggingface_hub accepte un hash de commit dans revision. Enregistre ce hash et la configuration dans MLflow. Au chargement, vérifie dans PyTorch la correspondance des noms et dimensions des couches.",
        "Pass the commit hash to the revision argument in huggingface_hub. Log the hash and settings in MLflow. On load, check layer names and dimensions in PyTorch.",
      ),
    ],
    [
      "vllm3.png",
      T(
        "L’équipe veut évaluer un serveur dédié au continuous batching et à PagedAttention sur un GPU partagé. Lequel tester en premier ?",
        "The team needs a server designed for continuous batching and PagedAttention on a shared GPU. Which should it benchmark first?",
      ),
      T(
        "Teste vLLM avec des tailles de contexte et une concurrence réalistes. Mesure débit, p95 du premier token et saturation mémoire. Ollama convient à un essai local. PyTorch permet d’examiner le calcul et les allocations plus en détail.",
        "Test vLLM with representative context lengths and concurrency. Measure throughput, p95 time to first token and memory saturation. Ollama is convenient for a local trial. PyTorch helps inspect computation and allocations.",
      ),
    ],
    [
      "kubernetes",
      T(
        "Le pod de l’agent ne doit pas lister les Secrets du cluster. Où limiter les droits de son ServiceAccount ?",
        "The agent pod must not list cluster Secrets. Where should you restrict its ServiceAccount permissions?",
      ),
      T(
        "Examine les RoleBindings et ClusterRoleBindings Kubernetes. Retire les droits inutiles et vérifie les permissions effectives. MCP définit l’interface des outils et OpenTelemetry aide au diagnostic. La décision d’accès appartient au serveur concerné.",
        "Review Kubernetes RoleBindings and ClusterRoleBindings. Remove unnecessary grants and verify effective access. MCP defines the tool interface and OpenTelemetry helps with diagnostics. The relevant server enforces access.",
      ),
    ],
    [
      "otel",
      T(
        "Une seule requête lente traverse trois services. Où instrumenter les spans et propager leur contexte pour retrouver son chemin critique ?",
        "A slow request crosses three services. Which instrumentation can propagate span context so you can find its critical path?",
      ),
      T(
        "OpenTelemetry relie les spans, que tu consultes dans un backend de traces. Prometheus aide à détecter une dérive sur la population entière et MLflow à retrouver les expériences associées à la version du modèle.",
        "OpenTelemetry connects spans for inspection in a tracing backend. Prometheus helps detect population-wide shifts and MLflow links back to experiments for the model version.",
      ),
    ],
  ];
  function toolDecision(i) {
    const [key, question, reason] = drills[i];
    const options = course[i].logos.map(Toolkit.byKey);
    main.querySelector(".reading .case").insertAdjacentHTML(
      "afterend",
      `<section class="panel toolWalk">
    <div class="over">${T("Choix d’architecture", "Architecture decision")}</div><h2>${T("Quel outil choisir ?", "Which tool fits?")}</h2><p>${question}</p>
    <div class="processFlow" id="toolChoices">${options.map((t) => `<button aria-pressed="false" aria-controls="toolReason" style="display:grid;justify-items:center;text-align:center;overflow-wrap:anywhere;padding:10px"><img class="vendorMark" alt="" width="58" height="46" src="${t.src}">${t.name}</button>`).join("")}</div>
    <div id="toolReason" aria-live="polite"></div><small>${T("Entraînement libre. Seul le test de fin de module compte pour ta progression.", "Optional practice. Only the end-of-module quiz earns credit.")}</small></section>`,
    );
    const choices = main.querySelectorAll("#toolChoices button");
    choices.forEach(
      (b, j) =>
        (b.onclick = () => {
          choices.forEach((button, n) =>
            button.setAttribute("aria-pressed", j === n),
          );
          const ok = options[j].key === key;
          $("#toolReason").innerHTML =
            `<div class="response ${ok ? "good" : "bad"}"><strong>${ok ? T("Bon choix. ", "Good choice. ") : T("À revoir. ", "Try again. ")}</strong>${reason}</div><div class="studyLinks">${options.map((t) => `<a href="#tools/${t.id}">${t.name}${I("arrow", 14)}</a>`).join("")}</div>`;
        }),
    );
  }

  function filmReview(id) {
    const film = episode(id);
    const review = T(
      [
        [
          "Le lecteur est-il autorisé ?",
          4,
          "Rejoue le retrait du droit et vérifie aussi le cache.",
        ],
        [
          "Pourquoi CR-42 remonte-t-il ?",
          3,
          "Additionne ses deux contributions. La fusion ne garantit pas la pertinence.",
        ],
        [
          "Le délai de reprise tient-il ?",
          4,
          "Compare les 410 ms d’attente aux 300 ms restantes.",
        ],
        [
          "Que devient une projection à 90° ?",
          4,
          "La projection tombe à zéro, la norme reste unitaire.",
        ],
        [
          "Quelle information reste absente ?",
          2,
          "Le résumé omet la marge. Sa fidélité seule ne le révèle pas.",
        ],
        [
          "Le délai expiré prouve-t-il un échec ?",
          2,
          "Le paiement peut déjà être enregistré. Rapproche le reçu et la référence.",
        ],
        [
          "Quel seuil minimise le coût ici ?",
          4,
          "Parmi les trois seuils comparés, 30 % coûte 36 €.",
        ],
        [
          "Pourquoi soustraire le maximum ?",
          2,
          "La distribution est inchangée, le risque de débordement numérique diminue.",
        ],
        [
          "Que change le rang ?",
          4,
          "Refais le calcul des paramètres pour une projection, puis double le rang.",
        ],
        [
          "À quel moment dépasse-t-on 24 Gio ?",
          4,
          "À treize séquences, la somme atteint environ 24,40 Gio.",
        ],
        [
          "L’identité suffit-elle ?",
          3,
          "Vérifie aussi l’établissement et l’autorisation explicite.",
        ],
        [
          "Quel appel ralentit la réponse ?",
          4,
          "La recherche de 500 ms termine après le catalogue. Le total atteint 900 ms.",
        ],
      ],
      [
        [
          "Is this reader authorized?",
          4,
          "Replay revocation and check cached data as well.",
        ],
        [
          "Why does CR-42 move up?",
          3,
          "Add the two contributions. Fusion does not guarantee relevance.",
        ],
        [
          "Does the retry fit?",
          4,
          "Compare the 410 ms wait with 300 ms remaining.",
        ],
        [
          "What happens at 90°?",
          4,
          "The projection drops to zero while the vector still has unit length.",
        ],
        [
          "What is still missing?",
          2,
          "The summary omits margin. Faithfulness alone cannot reveal that.",
        ],
        [
          "Does a timeout prove failure?",
          2,
          "The payment might already be recorded. Reconcile the receipt with the reference.",
        ],
        [
          "Which threshold costs least here?",
          4,
          "Of the three thresholds tested, 30% costs €36.",
        ],
        [
          "Why subtract the maximum?",
          2,
          "The distribution stays the same while numerical overflow becomes less likely.",
        ],
        [
          "What changes with rank?",
          4,
          "Recalculate the parameter count for a projection and double the rank.",
        ],
        [
          "When do we exceed 24 GiB?",
          4,
          "Thirteen sequences bring the total to about 24.40 GiB.",
        ],
        [
          "Is identity enough?",
          3,
          "Check the school and an explicit permission as well.",
        ],
        [
          "Which call holds up the answer?",
          4,
          "At 500 ms search finishes after the catalog. Total time reaches 900 ms.",
        ],
      ],
    )[film.n];
    $(".formulaKey").insertAdjacentHTML(
      "afterend",
      `<details class="acSteps"><summary>${review[0]}</summary><p>${review[2]}</p><button class="link" id="acReplay">${I("repeat", 15)} ${T("Revoir le passage", "Revisit the scene")} · ${stamp(film.chapters[review[1]].at)}</button></details>`,
    );
    $("#acReplay").onclick = () => {
      const btn = document.querySelectorAll(".shotList button")[review[1]];
      btn.click();
      moveTo($(".screen"));
      $("#transport").focus({ preventScroll: true });
    };
  }
  function enhance(p, n) {
    if (p === "module" && course[+n]) toolDecision(+n);
    Connections.enhance(p, n);
    if (p === "cloud") Guidance.cloud(n);
    if ($("#workshop")) Guidance.python();
    if ((p === "schemas" || p === "animations") && $("#screen"))
      Guidance.diagram(scenes[+n] ? +n : 0);
    if (p === "module" && course[+n])
      $(".modHero")?.insertAdjacentHTML("afterend", Academy.bridge(+n));
    if (p === "films" && Films.ids.includes(n)) filmReview(n);
    const path = p + "/" + n,
      k = keyOf(path);
    if (k !== undefined) {
      state.lastLesson = path;
      if (
        !covered(k) &&
        (plans[state.track][2].flat().includes(k) ||
          (state.mapGoal && Architecture.ordered(state.mapGoal).includes(path)))
      )
        state.current = path;
      if (!state.seen.includes(path)) state.seen.push(path);
      save();
    }
    const head = main.querySelector(".modHero,.stageIntro,.cloudHero");
    if (head) {
      const id = p === "cloud" ? n : Films.ids[3 + Number(n)],
        f = episode(id);
      if (f)
        head.insertAdjacentHTML(
          "afterend",
          `<div class="lessonStrip">${mini()}<a href="#films/${id}" class="filmJump">${I("play", 16)}<span><small>${T("Film", "Film")} · ${stamp(Films.duration)}</small>${f.title}</span></a>${p === "cloud" ? `<a class="link" href="#tools/${Toolkit.byKey(n).id}">${Toolkit.byKey(n).name} ${I("chev", 16)}</a>` : ""}</div>`,
        );
    }
    Foundations.mount(path);
    if (p === "journal")
      main.querySelector(".intro")?.insertAdjacentHTML(
        "afterend",
        `<section class="panel gap"><div class="over">${T("26 décembre 2026", "December 26, 2026")}</div><h2>${T("La Forge : réparer, tester, livrer","The Forge: repair, test, deliver")}</h2><p>${T("Six projets avec code Python réellement exécuté, traces fictives, tests de non-régression, canary synthétique et débrief exportable. Les projets utilisent des données publiques de formation et aucune ressource Cloud réelle.","Six projects with real Python execution, fictional traces, regression tests, a synthetic canary and an exportable debrief. Projects use public training data and no live cloud resources.")}</p><a class="link" href="#forge">${T("Entrer dans la Forge","Enter the Forge")}</a></section><section class="panel gap"><div class="over">${T("26 décembre 2026", "December 26, 2026")}</div><h2>${T("De la notion à la production", "From concept to production")}</h2><p>${T("Six missions interactives sur la sécurité, les agents, les évaluations, les GPU, les coûts et la fiabilité. Analyse des preuves synthétiques, prends trois décisions et télécharge ton débriefing. Un nouveau système de couleurs distingue les domaines dans les leçons et les labs, en mode jour comme en mode nuit.", "Six interactive missions cover security, agents, evaluation, GPUs, costs and reliability. Analyze synthetic evidence, make three decisions and download your debrief. A new color system distinguishes topics in lessons and labs in both light and dark modes.")}</p><a class="link" href="#operations">${T("Ouvrir les missions", "Open the missions")} ${I("arrow",16)}</a></section>
        <section class="panel gap"><div class="over">${T("26 décembre 2026", "December 26, 2026")}</div><h2>${T("Apprendre à décider avec des preuves", "Learn to make evidence-based decisions")}</h2><p>${T("32 ateliers bilingues, chacun relié à sa leçon. Compare trois hypothèses sur des données synthétiques, observe les résultats, approfondis le mécanisme et établis des critères de recette. Neuf programmes Python supplémentaires permettent de reproduire et de modifier les calculs.", "32 bilingual workshops, each linked to its lesson. Compare three assumptions using synthetic data, inspect the results, deepen your understanding and define acceptance criteria. Nine additional Python programs let you reproduce and change the calculations.")}</p><a class="link" href="#ateliers">${T("Explorer les ateliers", "Explore the workshops")} ${I("arrow",16)}</a></section>
        <section class="panel gap"><div class="over">${T("17 décembre 2026", "December 17, 2026")}</div><h2>${T("Du raisonnement au code","From reasoning to code")}</h2><p>${T("Les 32 leçons se lisent chacune en trois chapitres. Suis un exemple, prends une décision et vérifie ton raisonnement en modifiant le programme Python de la leçon. Pour 23 sujets, un rappel mathématique facultatif explique les symboles et reprend le calcul avec les chiffres du cours.", "Each of the 32 lessons now spans three chapters. Follow an example, make a decision and check your reasoning by editing the lesson’s Python program. For 23 topics, an optional math refresher explains the symbols and works through the numbers from the lesson.")}</p><a class="link" href="#expert/1">${T("Calculer la mémoire du KV cache","Calculate KV cache memory")} ${I("arrow",16)}</a></section>
        <section class="panel gap"><div class="over">${T("17 décembre 2026", "December 17, 2026")}</div><h2>${T("Mises à jour automatiques", "Automatic updates")}</h2><p>${T("Atlas télécharge les nouveautés en arrière-plan. Si tu as commencé un exercice, continue à ton rythme. La nouvelle version s’ouvrira au prochain chargement. Pense à copier tes brouillons avant de recharger toi-même la page.", "Atlas downloads updates in the background. If you have started an exercise, finish at your own pace. The next page load will use the new version. Copy any drafts before manually refreshing.")}</p></section>
        <section class="panel gap"><div class="over">${T("17 décembre 2026", "December 17, 2026")}</div><h2>${T("Du quotidien au raisonnement technique", "From everyday questions to technical reasoning")}</h2><p>${T("Commence par la visite du musée. Dans chaque leçon, une situation familière introduit trois notions. Suis ensuite les étapes de l’exemple guidé et observe ce qui change quand une hypothèse varie. Les 21 fiches outils expliquent aussi comment vérifier le résultat.", "Start with a museum visit. Each lesson introduces three concepts through a familiar situation. Follow the worked example, then see how changing an assumption affects the result. All 21 tool guides also explain how to check the output.")}</p><a class="link" href="#accueil">${T("Découvrir l’accueil", "Visit the welcome page")} ${I("arrow", 16)}</a></section>
        <section class="panel gap"><div class="over">${T("17 décembre 2026", "December 17, 2026")}</div><h2>${T("Trois notions pour comprendre chaque leçon", "Three concepts in every lesson")}</h2><p>${T("Explore le schéma, puis suis les échanges dans le flux technique. Ouvre « La subtilité » pour voir ce qui change le résultat. Tu peux terminer les sept parcours sans exercice. Les tests réussis restent comptés séparément.", "Explore the diagram, then follow the technical flow. Open “A closer look” to see what changes the outcome. You can finish all seven paths without exercises. Passed checks are tracked separately.")}</p><a class="link" href="#debutant/0">${T("Découvrir la première leçon", "Explore the first lesson")} ${I("arrow", 16)}</a></section>
          <section class="panel gap"><div class="over">${T("17 décembre 2026", "December 17, 2026")}</div><h2>${T("Un fil conducteur pour chaque leçon", "One question to guide each lesson")}</h2><p>${T("Suis une situation en sept étapes dans chacune des 32 leçons. Ouvre le schéma à la notion en cours ou reviens à la dernière étape lue dans ce navigateur. Les 21 fiches outils proposent aussi une découverte guidée.", "Work through a single scenario in seven stages in each of the 32 lessons. Jump to the matching diagram component or resume an unfinished lesson in this browser. All 21 tool courses also include a guided introduction.")}</p><div class="act"><a class="link" href="#debutant/0">${T("Comment un modèle apprend-il ?", "How does a model learn?")}</a><a class="link" href="#modeles">${ModelGuide.title}</a></div></section>
          <section class="panel gap"><div class="over">${T("17 décembre 2026", "December 17, 2026")}</div><h2>${T("Les notions en réseau", "Connecting the concepts")}</h2><p>${T("Construis ton parcours à partir d’un objectif. Retrouve les prérequis, suis les échanges dans 53 schémas et vérifie tes choix avec 21 diagnostics. Le cours LiteLLM propose six chapitres et cinq scénarios de routage.", "Build a path from a learning goal. Revisit prerequisites, trace exchanges in 53 diagrams and test your decisions with 21 diagnostics. The LiteLLM course offers six chapters and five routing scenarios.")}</p><div class="studyLinks"><a href="#carte">${Architecture.title}</a><a href="#tools/litellm">LiteLLM</a><a href="#tools">${Toolkit.title}</a></div></section><section class="panel gap"><div class="over">${T("16 décembre 2026", "December 16, 2026")}</div><h2>${T("Comprendre avant de pratiquer", "Concepts before examples")}</h2><p>${T("Les 32 leçons présentent trois notions, une à la fois. Essaie le vrai ou faux pour vérifier ce que tu as compris. Tu peux te tromper et réessayer sans effet sur ta progression. Ouvre ensuite l’exemple guidé ou passe directement à la pratique.", "Each of the 32 lessons introduces three concepts, one at a time. Try the true-or-false question and read the explanation. You can try again without affecting your progress. Then open the worked example or jump straight to practice.")}</p><div class="studyLinks"><a href="#debutant/3">${T("Comprendre une erreur", "Understand a mistake")}</a><a href="#module/4">Deep learning</a><a href="#expert/1">KV cache</a></div></section><section class="panel gap"><div class="over">${T("16 décembre 2026", "December 16, 2026")}</div><h2>${T("Des premiers pas à la production", "From first steps to production")}</h2><p>${T("Neuf leçons pour débuter et huit pour approfondir. Explore CUDA, la mémoire GPU et le batching, compare deux réglages dans chaque schéma et reproduis les cas Cloud avec Terraform. Les douze films ont une nouvelle narration bilingue.", "Nine beginner lessons and eight advanced production lessons. Explore CUDA, GPU memory and batching, compare settings in every diagram and reproduce the cloud calculations in Terraform. All twelve films have new bilingual narration.")}</p><div class="studyLinks"><a href="#orientation">${T("Trouver mon niveau", "Find my starting point")}</a><a href="#debutant">${T("Débutant", "Beginner")}</a><a href="#expert">Expert</a><a href="#cloud">Cloud</a></div></section><section class="panel gap"><div class="over">${T("16 décembre 2026", "December 16, 2026")}</div><h2>${T("Six architectures et douze films commentés", "Six architectures and twelve narrated films")}</h2><p>${T("Suis une requête entre les outils, examine les captures documentées et teste les cas limites en Python.", "Follow a request across tools, explore documented interfaces and test edge cases in Python.")}</p>${more()}</section>`,
      );
    if (["schemas", "cloud"].includes(p) && !head)
      main.insertAdjacentHTML("beforeend", more());
  }
  function search() {
    return [
      [
        Architecture.title,
        "Atlas",
        "carte",
        "prérequis prerequisites progression",
      ],
      [
        ModelGuide.title,
        "Atlas",
        "modeles",
        "modèles models régression classification clustering types familles de modèles supervised neural networks embeddings reranker",
      ],
      [pathName, "Atlas", "paths", plans.map((v) => v[0]).join(" ")],
      [Toolkit.title, "Atlas", "tools", ""],
      [filmsName, "Atlas", "films", ""],
      ...Academy.search(),
      ...Toolkit.search(),
      ...Connections.search(),
      ...Studio.search(),
      ...projects.map((p, i) => [
        p.title,
        T("Projet", "Project"),
        "project/" + i,
        p.summary,
      ]),
      ...Films.ids.map((id) => {
        const f = episode(id);
        return [
          f.title,
          "Film",
          "films/" + id,
          f.category + " " + f.chapters[0].text,
        ];
      }),
    ];
  }
  return {
    drills,
    plans,
    projects,
    route,
    keyOf,
    stats,
    restore,
    mergeProgress,
    done,
    covered,
    afterReading,
    dashboard,
    mini,
    stop,
    view,
    enhance,
    setup,
    refresh,
    search,
    forward,
    goalNext,
    next,
    title,
  };
})();
