// The tour stays local and never records a lesson or an assessment.
const Welcome = (() => {
  function stops(t) {
    return [
      [
        t("La question", "Question"),
        t("Que cherche le visiteur ?", "What is the visitor asking?"),
        t(
          "Choisis un sujet. L’assistant identifie ce qu’il doit vérifier.",
          "Choose a topic. The assistant needs to identify what information would actually answer the question.",
        ),
      ],
      [
        t("La recherche", "Retrieval"),
        t(
          "Quel passage peut servir de preuve ?",
          "Which passage contains evidence?",
        ),
        t(
          "La recherche propose deux extraits. Lequel répond précisément à la question ?",
          "Retrieval returns two passages. Which one actually answers the question?",
        ),
      ],
      [
        t("La réponse", "Answer"),
        t("Jusqu’où va la preuve ?", "What does the evidence support?"),
        t(
          "Le modèle rédige à partir des passages retenus. Vérifie que chaque affirmation se retrouve dans la source.",
          "The model drafts an answer from the selected passages. Check whether each claim follows from the source.",
        ),
      ],
    ];
  }
  function topics(t) {
    return [
      [
        t("Horaires", "Hours"),
        t("Le musée ouvre-t-il le mardi ?", "Is the museum open on Tuesdays?"),
        t(
          "Cherche un jour d’ouverture ou de fermeture.",
          "Look for opening or closing days.",
        ),
        0,
        t(
          "Oui, de 10 h à 18 h le mardi.",
          "Yes, from 10 am to 6 pm on Tuesdays.",
        ),
        t(
          "La fiche A inclut le mardi dans les jours d’ouverture et précise les horaires.",
          "Tuesday is included in the opening days. Passage A gives both times.",
        ),
      ],
      [
        t("Accès", "Access"),
        t(
          "Quelle entrée est accessible en fauteuil roulant ?",
          "Which entrance is wheelchair accessible?",
        ),
        t(
          "Cherche une indication sur l’accès au bâtiment.",
          "Look for directions for entering the building.",
        ),
        1,
        t(
          "L’entrée nord est accessible en fauteuil roulant.",
          "The north entrance is wheelchair accessible.",
        ),
        t(
          "La fiche B indique où entrer. Elle ne dit rien sur l’accessibilité des étages.",
          "Passage B tells us how to enter. It says nothing about access to the upper floors.",
        ),
      ],
      [
        t("Tarifs", "Prices"),
        t("Combien coûte un billet adulte ?", "How much is an adult ticket?"),
        t(
          "Il faut un prix pour le bon type de billet.",
          "We need a price for the right ticket type.",
        ),
        -1,
        t(
          "Ces deux fiches ne donnent pas le tarif adulte.",
          "Neither passage gives the adult price.",
        ),
        t(
          "Aucune preuve ne permet d’annoncer un prix. Il faut récupérer la grille tarifaire avant de répondre.",
          "There is no evidence for a price. Retrieve the fee schedule before quoting one.",
        ),
      ],
    ];
  }
  function view() {
    const t = tr,
      stages = stops(t),
      examples = topics(t),
      extracts = [
        t(
          "Du mardi au dimanche, de 10 h à 18 h. Fermé le lundi.",
          "Open Tuesday through Sunday from 10 am to 6 pm. Closed Mondays.",
        ),
        t(
          "Les visiteurs en fauteuil roulant peuvent entrer par la porte nord.",
          "Wheelchair users can enter through the north door.",
        ),
      ];
    const last = [state.lastLesson, state.current].find(
      (path) =>
        Learn.keyOf(path) !== undefined && !Learn.covered(Learn.keyOf(path)),
    );
    const next = last || nextDestination().next,
      started = !!(
        state.current ||
        state.seen.length ||
        state.visited.length ||
        state.readLessons?.length
      );
    const ready = started && Learn.keyOf(next) !== undefined;
    const nav = $("#nav");
    nav.innerHTML = `<button type="button" class="introVisit" data-tour>${t("Visite guidée", "Take a tour")}</button><a href="#modules">${t("Parcours", "Learning paths")}</a><a href="#ateliers">${t("Ateliers", "Workshops")}</a><a href="#studio">Studio</a>`;
    main.innerHTML = `<section class="prologue" aria-labelledby="bookTitle"><div class="opening">
        <div class="openingText">
          <div class="rubric"><svg aria-hidden="true" viewBox="0 0 42 23" width="42" height="23"><path d="M1 12H41M31 2L21 12L31 22" fill="none" stroke="currentColor"/><path d="M20 2Q20 11 11 12Q20 13 20 22Q20 13 29 12Q20 11 20 2" fill="currentColor"/></svg> Atlas AI Engineering</div>
          <h1 id="bookTitle">${t("L’intelligence<br>artificielle,", "Artificial<br>intelligence,")}<br><em>${t("de l’intérieur.", "from within.")}</em></h1>
          <p>${t("Suis une donnée depuis le premier exemple jusqu’au modèle en production. À chaque étape, un schéma rend le mécanisme visible.", "Follow data from a first example to a model in production. Interactive diagrams reveal how each step works.")}</p>
          <div class="entryLinks"><a class="openBook" href="#${ready ? next : "modules"}">${ready ? (last ? t("Reprendre ma leçon", "Resume lesson") : t("Continuer mon parcours", "Continue learning")) : t("Explorer les parcours", "Explore learning paths")} ${I("arrow", 20)}</a><button type="button" data-tour>${I("play", 15)} ${t("Voir la démo", "Try the demo")}</button></div>
          ${ready ? `<a class="openChapter" href="#modules">${t("Tous les parcours", "All learning paths")} ${I("chev", 16)}</a>` : `<small class="entryNote">${t("Accès libre", "Free access")} <i></i> ${t("Sans inscription", "No account needed")}</small>`}
        </div>
        <div class="titan" aria-hidden="true">
          <svg class="meridians" viewBox="0 0 650 650" fill="none" stroke="currentColor">
            <circle cx="325" cy="320" r="302"/><circle cx="325" cy="320" r="286" stroke-width="8" stroke-dasharray="1 9"/>
            <circle cx="325" cy="320" r="250" stroke-dasharray="3 7"/>
            <path d="M25 500L625 120M30 170L624 446M325 5V635"/>
            <ellipse cx="325" cy="320" rx="361" ry="138" transform="rotate(-27 325 320)"/>
            <g stroke="none" fill="currentColor"><circle cx="77" cy="148" r="4"/><circle cx="599" cy="193" r="4"/><circle cx="613" cy="413" r="6"/></g>
          </svg>
          <img width="1254" height="1254" src="./assets/illustrations/atlas.webp" alt="" fetchpriority="high">
          <svg class="orbits" viewBox="0 0 1254 1254" fill="none">
            <path pathLength="1" d="M538 225L545 375L685 484L741 338L798 164" stroke="#ffd293" stroke-width="3"/>
            <g fill="#ffefb8">${[
              [538, 225],
              [545, 375],
              [685, 484],
              [741, 338],
              [798, 164],
            ]
              .map(
                ([x, y], i) =>
                  `<circle cx="${x}" cy="${y}" r="${i === 4 ? 15 : 7}" style="--step:${i}"/>`,
              )
              .join("")}</g>
          </svg>
        </div>
        </div></section>
        <div class="bookIndex">${[
          ["layers", Learn.plans.length, t("parcours", "paths"), "paths"],
          [
            "book",
            Academy.lessons.size + course.length,
            t("modules", "modules"),
            "modules",
          ],
          [
            "diagram",
            scenes.length,
            t("schémas interactifs", "interactive diagrams"),
            "schemas",
          ],
          [
            "code",
            Toolkit.items.length,
            t("outils expliqués", "tools explained"),
            "tools",
          ],
        ]
          .map(
            ([icon, n, title, href]) =>
              `<a href="#${href}">${I(icon, 22)}<b>${n}</b> ${title}</a>`,
          )
          .join("")}</div>
        ${Fieldwork.feature()}
        ${Operations.feature()}
        <section class="tour" id="tour" aria-labelledby="tourTitle">
          <div class="rubric">${t("Visite guidée", "Guided tour")} <i></i> ${t("Musée fictif d’Athéna", "Fictional Athena Museum")}</div>
          <h2 tabindex="-1" id="tourTitle">${t("D’où vient la réponse d’une IA ?", "Where does an AI answer come from?")}</h2>
          <p>${t("Un musée reçoit des questions. Son assistant cherche dans deux fiches avant de répondre. Cette méthode s’appelle le RAG (Retrieval-Augmented Generation).", "Visitors have questions. A museum assistant looks up two information sheets before answering. This approach is called retrieval-augmented generation (RAG).")}</p>
          <div class="tourSteps" role="group" aria-label="${t("Étapes de la démonstration", "Demo steps")}">${stages.map(([label], i) => `<button data-phase="${i}" type="button" aria-controls="museum"><span>0${i + 1}</span> ${label}</button>`).join("")}</div>
          <div id="museum">
          <div><h3 id="tourHeadline"></h3><p id="tourExplain"></p>
          <div class="chooseExample" role="group" aria-label="${t("Sujet de la question", "Question topic")}">${examples.map(([label], i) => `<button type="button" data-topic="${i}">${label}</button>`).join("")}</div>
          <div class="tourActions"><button type="button" data-back aria-label="${t("Étape précédente", "Previous step")}">${I("back")}</button><button type="button" data-go></button></div></div>
          <div class="museumCase" aria-live="polite" aria-atomic="true"></div></div>
          <div class="bookEnd"><a class="openBook" href="#modules">${t("Explorer les parcours", "Explore learning paths")} ${I("arrow")}</a><a class="openChapter" href="#debutant/6">${t("Commencer le cours sur les preuves", "Start the lesson on evidence")} ${I("chev", 16)}</a></div>
        </section>`;
    let phase = 0,
      topic = 0;
    function refresh() {
      const [, question, clue, source, answer, why] = examples[topic];
      const [, , explain] = stages[phase];
      all("[data-phase]", (el) =>
        el.setAttribute("aria-pressed", String(+el.dataset.phase === phase)),
      );
      all("[data-topic]", (el) =>
        el.setAttribute("aria-pressed", String(+el.dataset.topic === topic)),
      );
      $("#tourHeadline").textContent = stages[phase][1];
      $("#tourExplain").textContent = explain;
      $("[data-back]").disabled = !phase;
      $("[data-go]").innerHTML =
        phase === 2
          ? I("repeat", 17) + t("Recommencer", "Restart")
          : stages[phase + 1][0] + I("arrow", 18);
      $(".museumCase").innerHTML =
        `<div><small>${t("Visiteur", "Visitor")}</small><strong>${question}</strong>${phase === 0 ? `<p>${clue}</p>` : phase === 1 ? extracts.map((excerpt, i) => `<p><b>${String.fromCharCode(i + 65)}</b> ${excerpt}</p>`).join("") : `<small>${source < 0 ? t("Preuve manquante", "No evidence") : t("Fiche ", "Passage ") + String.fromCharCode(source + 65)}</small><strong>${answer}</strong><p>${why}</p>`}</div>`;
    }
    function stage(i) {
      phase = i;
      refresh();
      if (window.matchMedia("(max-width:800px)").matches)
        moveTo($(".tourSteps"));
    }
    all(
      "[data-tour]",
      (b) =>
        (b.onclick = () => {
          $("#tourTitle").focus({ preventScroll: true });
          moveTo($("#tour"));
        }),
    );
    all(
      "[data-topic]",
      (b) =>
        (b.onclick = () => {
          topic = +b.dataset.topic;
          stage(phase);
        }),
    );
    all("[data-phase]", (b) => (b.onclick = () => stage(+b.dataset.phase)));
    $("[data-go]").onclick = () => stage((phase + 1) % 3);
    $("[data-back]").onclick = () => {
      if (phase) stage(phase - 1);
    };
    refresh();
    return t("Accueil", "Welcome");
  }
  return { view, stops, topics };
})();
