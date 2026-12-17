// The same diagram, lesson links and lifecycle are used everywhere.
const Architecture = (() => {
  const T = tr;
  const title = T("Carte des notions", "Concept map");
  const routes = Object.keys(Mechanisms);
  const mark = (id) =>
    `<img class="vendorMark" alt="" width="44" height="40" src="${e(Toolkit.get(id).src)}">`;
  const ref = (u, label) =>
    `<a class="source" href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(label)} ${I("external", 15)}</a>`;
  const code = (language, s) =>
    `<div class="snippet"><div class="row"><b>${e(language)}</b><button class="link" data-snippet>${T("Copier", "Copy")}</button></div><pre tabindex="0" class="solutionSrc"><code>${language === "Python" ? Studio.tokens("python", s) : language === "JSON" ? Studio.tokens("js", s) : e(s)}</code></pre></div>`;
  const label = (r) => Learn.title(Learn.keyOf(r));
  const passed = (r) => Learn.done(Learn.keyOf(r));
  const next = (r) => routes.filter((q) => Mechanisms[q].requires.includes(r));
  const list = (rs) =>
    rs
      .map(
        (r) =>
          `<a href="#${r}">${passed(r) ? I("check", 16) : I("book", 16)} ${e(label(r))}</a>`,
      )
      .join("");
  const toolLink = (id) =>
    `<a href="#tools/${id}">${mark(id)} ${e(Toolkit.get(id).name)}</a>`;
  const groups = [
    T("Premiers repères", "First principles"),
    T("Ingénierie IA", "AI engineering"),
    T("Cloud", "Cloud"),
    T("Exploitation", "Operations"),
    T("Projets de synthèse", "Capstone projects"),
  ];
  const group = (r) =>
    ["debutant", "module", "cloud", "expert", "project"].indexOf(
      r.split("/")[0],
    );
  // Postorder makes every prerequisite precede all its dependents, even across tracks.
  function ordered(route) {
    const path = new Set();
    function visit(r) {
      if (path.has(r)) return;
      Mechanisms[r].requires.forEach(visit);
      path.add(r);
    }
    visit(route);
    return [...path];
  }
  function mapView() {
    main.innerHTML =
      intro(
        title,
        T(
          "Choisis ce que tu veux savoir faire. Atlas remonte jusqu’aux bases et te propose un ordre de lecture. Tu peux entrer à n’importe quel niveau.",
          "Choose a learning goal. Atlas follows its prerequisites back to the basics and proposes a reading order. Enter at any level.",
        ),
      ) +
      `<div class="panel mapSelect"><label for="destination">${T("Mon objectif", "My goal")}</label><select id="destination">${groups
        .map(
          (g, i) =>
            `<optgroup label="${g}">${routes
              .filter((r) => group(r) === i)
              .map((r) => `<option value="${r}">${e(label(r))}</option>`)
              .join("")}</optgroup>`,
        )
        .join("")}</select><div class="branchModes">${[
        ["module/0", "RAG"],
        ["module/2", "Agents"],
        ["expert/1", "GPU"],
        ["project/2", T("Production", "Production")],
      ]
        .map(([r, n]) => `<button data-goal="${r}">${n}</button>`)
        .join("")}</div></div><div id="routePlan" aria-live="polite"></div>`;
    const choice = $("#destination");
    const query = location.hash.split("/").slice(1).join("/");
    choice.value = routes.includes(query) ? query : state.mapGoal || "module/0";
    // Only following a map link starts a goal. Previewing a map leaves the reader's plan alone.
    $("#routePlan").onclick = (ev) => {
      const a = ev.target.closest(".pathLead a,.tierGrid a");
      if (a && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey) {
        state.mapGoal = choice.value;
        save();
      }
    };
    const plan = () => {
      const order = ordered(choice.value),
        completed = order.filter(passed).length,
        target = order.find((r) => !passed(r)) ?? choice.value;
      main
        .querySelectorAll("[data-goal]")
        .forEach((b) =>
          b.setAttribute("aria-pressed", b.dataset.goal === choice.value),
        );
      const levels = new Map();
      for (const r of order)
        levels.set(
          r,
          1 + Math.max(0, ...Mechanisms[r].requires.map((k) => levels.get(k))),
        );
      const byLevel = Array.from(new Set(levels.values())).sort(
        (a, b) => a - b,
      );
      $("#routePlan").innerHTML =
        `<section class="pathLead"><div><div class="over">${T("Étapes validées", "Steps complete")} · ${completed} / ${order.length}</div><h2>${e(label(choice.value))}</h2></div><a class="btn" href="#${target}">${completed === order.length ? T("Revoir", "Review") : T("Prochaine étape", "Next step")} ${I("arrow", 16)}</a></section>
 <p>${T("Les leçons sur un même palier peuvent être suivies dans l’ordre de ton choix. Les flèches indiquent ce qui s’appuie sur les paliers précédents.", "Take lessons at the same level in any order. Arrows mark the progression from earlier levels.")}</p>
 <div class="tiers">${byLevel
   .map(
     (l) =>
       `<section><div class="over">${T("Palier", "Level")} ${l}</div><div class="tierGrid">${order
         .filter((r) => levels.get(r) === l)
         .map(
           (r) =>
             `<a href="#${r}" ${target === r ? 'aria-current="step"' : ""}><small>${groups[group(r)]} · ${passed(r) ? T("Validé", "Passed") : T("À étudier", "To study")}</small><b>${e(label(r))}</b><span>${Primers[r].points.map(([w]) => e(w)).join(" · ")}</span></a>`,
         )
         .join("")}</div></section>`,
   )
   .join("")}</div>
 <div class="panel"><h2>${T("Outils du parcours", "Tools along this path")}</h2><div class="archLinks">${[...new Set(order.flatMap((r) => Mechanisms[r].steps.map((s) => s.id)))].map(toolLink).join("")}</div></div>`;
    };
    choice.onchange = () => {
      history.replaceState(null, "", "#carte/" + choice.value);
      plan();
    };
    main.querySelectorAll("[data-goal]").forEach(
      (b) =>
        (b.onclick = () => {
          choice.value = b.dataset.goal;
          choice.onchange();
        }),
    );
    plan();
    return title;
  }
  let cancel = null,
    pauseGraph;
  function stop() {
    cancel?.();
    cancel = null;
    pauseGraph = null;
  }
  function graph(steps) {
    return `<section class="archGraph"><div class="archTitle"><div class="over">${T("Architecture possible", "One possible architecture")}</div><button class="link" data-play>${I("play", 15)} ${T("Lire le parcours", "Play walkthrough")}</button></div>
 <div class="archNodes">${steps.map((s, i) => `<button type="button" aria-controls="nodeDetails" data-point="${i}">${mark(s.id)}<span><small>0${i + 1} · ${e(Toolkit.get(s.id).name)}</small><b>${e(s.label)}</b></span></button>${i === steps.length - 1 ? "" : `<div class="archEdge">${I("arrow", 24)}<span>${e(s.transfer)}</span></div>`}`).join("")}</div>
 <p class="archLegend"><strong>${T("Légende", "Legend")}</strong> · ${T("Les flèches donnent l’ordre logique, pas forcément des appels réseau. Le cadre coloré indique l’étape expliquée. Sélectionne un logo pour l’explorer.", "Arrows show logical order and may span offline work. The highlighted frame marks the current step. Select a logo to explore it.")}</p>
 <div id="nodeDetails" class="archReadout" aria-live="polite" aria-atomic="true"></div>
 <div class="archTitle"><button class="link" data-previous>${I("back", 15)} ${T("Précédent", "Previous")}</button><span class="over" data-index></span><button class="link" data-next>${T("Suivant", "Next")} ${I("arrow", 15)}</button></div></section>`;
  }
  function bind(steps, activeId) {
    const box = main.querySelector(".archGraph"),
      q = (s) => box.querySelector(s);
    const buttons = box.querySelectorAll("[data-point]"),
      edges = box.querySelectorAll(".archEdge"),
      play = q("[data-play]");
    let index = 0,
      clock;
    function pause() {
      clearInterval(clock);
      clock = null;
      play.innerHTML =
        I("play", 15) +
        " " +
        (index === steps.length - 1
          ? T("Rejouer", "Replay")
          : T("Lire le parcours", "Play walkthrough"));
    }
    function show(i) {
      index = i;
      const s = steps[i],
        t = Toolkit.get(s.id);
      buttons.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
      edges.forEach((v, j) => v.classList.toggle("passed", j < i));
      q("[data-previous]").disabled = i === 0;
      q("[data-next]").disabled = i === steps.length - 1;
      q("[data-index]").textContent = i + 1 + " / " + steps.length;
      q("#nodeDetails").innerHTML =
        `<div class="over">${e(t.name)} · ${T("Pourquoi ici ?", "Why here?")}</div><h3>${e(s.label)}</h3><p>${e(s.reason)}</p><div class="exchanges">${i > 0 ? `<span><b>${T("Reçoit", "Receives")}</b> ${e(steps[i - 1].transfer)}</span>` : ""}${s.transfer ? `<span><b>${T("Transmet", "Passes on")}</b> ${e(s.transfer)}</span>` : ""}</div><details class="whyThis"><summary>${T("Rôle et limite de l’outil", "Role and trade-off")}</summary><p>${e(t.role)} ${e(t.limit)}</p></details>${activeId === s.id ? "" : `<a href="#tools/${s.id}" class="link">${T("Étudier", "Study")} ${e(t.name)} ${I("arrow", 16)}</a>`}`;
      q(".whyThis").ontoggle = (ev) => {
        if (ev.target.open) pause();
      };
      if (i === steps.length - 1 || !clock) pause();
    }
    const jump = (i) => {
      pause();
      show(i);
    };
    buttons.forEach((b, i) => (b.onclick = () => jump(i)));
    q("[data-previous]").onclick = () => jump(index - 1);
    q("[data-next]").onclick = () => jump(index + 1);
    play.onclick = () => {
      if (clock) {
        pause();
        return;
      }
      if (index === steps.length - 1) show(0);
      play.textContent = "Pause";
      clock = setInterval(() => {
        if (
          !box.isConnected ||
          !box.getClientRects().length ||
          document.hidden ||
          (box.contains(document.activeElement) &&
            document.activeElement !== play)
        ) {
          pause();
          return;
        }
        show(index + 1);
      }, 8000);
    };
    const onHide = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", onHide);
    const foldout = box.closest("details");
    if (foldout)
      foldout.ontoggle = () => {
        if (!foldout.open) pause();
      };
    pauseGraph = pause;
    cancel = () => {
      pause();
      document.removeEventListener("visibilitychange", onHide);
    };
    show(0);
  }
  // Retrieve prerequisite concepts without sending learners away or granting credit.
  function recall(container, keys) {
    if (!keys.length) return;
    const block = document.createElement("details");
    block.className = "recall";
    block.innerHTML = `<summary>${T("Tester mes prérequis", "Check prerequisites")} · ${keys.length}</summary><small>${T("Rappel facultatif et sans note. Pour chaque affirmation, choisis vrai ou faux.", "Optional, ungraded practice. Choose true or false for each statement.")}</small>${keys
      .map(
        (r) =>
          `<article><div class="over">${e(label(r))}</div><p>${e(Primers[r].statement)}</p><div class="wordChoices">${T(
            ["Vrai", "Faux"],
            ["True", "False"],
          )
            .map(
              (a) => `<button type="button" aria-pressed="false">${a}</button>`,
            )
            .join(
              "",
            )}</div><p role="status"></p><a href="#${r}" class="link">${T("Revoir", "Review")} · ${Primers[r].points.map(([w]) => e(w)).join(" · ")}</a></article>`,
      )
      .join("")}`;
    block.querySelectorAll("article").forEach((el, i) => {
      const p = Primers[keys[i]],
        buttons = el.querySelectorAll("button");
      buttons.forEach(
        (b, j) =>
          (b.onclick = () => {
            buttons.forEach((btn) =>
              btn.setAttribute("aria-pressed", btn === b),
            );
            const ok = (j === 0) === p.truth;
            el.querySelector("[role=status]").textContent =
              (ok
                ? T("Bien vu ! ", "Correct! ")
                : p.truth
                  ? T("C’est vrai. ", "It’s true. ")
                  : T("C’est faux. ", "It’s false. ")) + p.why;
          }),
      );
    });
    container.after(block);
  }
  function lesson(r) {
    const source = Mechanisms[r],
      host = main.querySelector(".trailExtra");
    if (!source || !host) return;
    const { requires, steps } = source;
    const more = next(r);
    recall(main.querySelector(".trailRecap"), requires);
    const otherTools = Object.entries(Workbenches)
      .filter(([, w]) => w.base === r)
      .map(([id]) => id);
    const nearby = [
      ...new Set([
        ...steps.map((s) => s.id),
        ...otherTools,
        ...([
          "module/2",
          "module/7",
          "module/8",
          "expert/3",
          "cloud/gcp",
        ].includes(r)
          ? ["litellm"]
          : []),
      ]),
    ];
    host.querySelector(".wordFoot").insertAdjacentHTML(
      "beforebegin",
      `<details class="openArch"><summary>${I("layers", 18)}<span>${T("Suivre le schéma d’architecture", "Explore the architecture")}<small>${steps.map((s) => e(s.label)).join(" · ")}</small></span>${I("down", 16)}</summary>${graph(steps)}</details>
 <div class="lessonConnections"><div class="archTitle"><h3>${T("Le fil d’Ariane", "Ariadne’s thread")}</h3><a class="link" href="#carte/${r}">${title} ${I("arrow", 16)}</a></div>
 ${requires.length ? `<small>${T("Prérequis conseillés", "Recommended prerequisites")}</small><div class="archLinks">${list(requires)}</div>` : ""}
 <small>${T("Cours sur les outils", "Tool courses")}</small><div class="archLinks">${nearby.map(toolLink).join("")}</div>
 ${more.length ? `<small>${T("Où réutiliser ces notions", "Where to apply these ideas")}</small><div class="archLinks">${list(more)}</div>` : ""}
 </div>`,
    );
    bind(steps);
    // Each concept opens the matching component of the existing diagram.
    const panels = main.querySelectorAll(".trailCard");
    const diagram = host.querySelector(".openArch"),
      box = diagram.querySelector(".archGraph");
    const back = document.createElement("button");
    back.className = "link";
    back.type = "button";
    back.hidden = true;
    box.after(back);
    panels.forEach((card, i) => {
      const step = steps[i];
      card
        .querySelector(".threadNote")
        .insertAdjacentHTML(
          "afterend",
          `<details class="mechanism"><summary>${I("plus", 16)} ${T("Comment ça fonctionne ?", "How does it work?")}</summary><p>${e(step.reason)}</p><button class="link" type="button">${I("diagram", 17)} ${T("Voir dans le schéma", "Find in the diagram")} · ${e(step.label)}</button></details>`,
        );
      const link = card.querySelector(".mechanism button");
      link.onclick = () => {
        host.open = true;
        diagram.open = true;
        const node = box.querySelector('[data-point="' + i + '"]');
        node.click();
        node.focus({ preventScroll: true });
        moveTo(node);
        back.hidden = false;
        back.innerHTML =
          I("back", 16) +
          T("Revenir à la notion", "Back to the concept") +
          " · " +
          e(Primers[r].points[i][0]);
        back.onclick = () => {
          diagram.open = false;
          host.open = false;
          link.focus({ preventScroll: true });
          moveTo(card);
        };
      };
    });
    host.addEventListener("toggle", () => {
      if (!host.open) {
        back.hidden = true;
        pauseGraph?.();
      }
    });
  }
  const progress = () =>
    `<div class="archTitle toolsProgress"><b>${T("Diagnostics réussis", "Diagnostics passed")} · ${state.toolPass.length} / ${Toolkit.items.length}</b><progress aria-label="${Toolkit.title}" max="${Toolkit.items.length}" value="${state.toolPass.length}"></progress></div>`;
  function tool(t) {
    const w = Workbenches[t.id],
      lite = t.id === "litellm",
      quiz = w.quiz;
    const header = main.querySelector(".toolHead"),
      old = main.querySelector(".toolWalk"),
      review = main.querySelector(".toolReview"),
      links = main.lastElementChild;
    header.insertAdjacentHTML(
      "afterend",
      `<section class="panel toolClass">
 <nav class="toolTabs" aria-label="${T("Cours outil", "Tool course")}">${T(
   ["Comprendre", "Architecture", "Atelier", "Diagnostic"],
   ["Understand", "Architecture", "Workshop", "Diagnosis"],
 )
   .map(
     (n, i) =>
       `<button type="button" data-unit="${i}" aria-controls="unit-${i}">${n}</button>`,
   )
   .join("")}</nav>
 <div id="unit-0" class="unit"><div class="over">${T("Les fondements", "Core concepts")}</div><h2 tabindex="-1">${T("Quel rôle joue", "What does")} ${e(t.name)}${T(" ?", " do?")}</h2>
 <p>${e(t.benefit)}</p>
 <div class="threadNote"><b>${T("Ta mission", "Your task")}</b><p>${e(t.when)}</p></div>
 <div class="toolIntroActions"></div><details class="toolBasics"><summary>${I("book", 16)} ${T("Reprendre les bases", "Review the basics")} ${I("down", 15)}</summary><p>${e(Primers[w.base].lead)}</p>
 <a class="link" href="#${w.base}">${I("book", 16)} ${T("Prérequis", "Prerequisite")} · ${e(label(w.base))}</a>
 </details>${ModelGuide.help()}
 <div class="toolTrail" hidden>${w.steps.map((s, i) => `<article class="toolPrinciple" hidden><div class="over">0${i + 1} · ${e(Toolkit.get(s.id).name)}</div><h3>${e(s.label)}</h3><p>${e(s.reason)}</p></article>`).join("")}
 <aside class="edgeNote"><b>${T("Quand ce choix atteint ses limites", "When this choice falls short")}</b><p>${e(t.limit)}</p></aside>
 </div>${lite ? GatewayLab.details() : ""}</div>
 <div id="unit-1" class="unit" hidden><h2 tabindex="-1">${T("Suivre les échanges", "Follow the data")}</h2>${graph(w.steps)}${lite ? GatewayLab.diagram() : ""}<div class="interfaceSlot"></div></div>
 <div id="unit-2" class="unit" hidden><h2 tabindex="-1">${T("Du cas au code", "From case to code")}</h2><div class="caseSlot"></div>
 <article class="workCode"><h3>${T("Lire et reproduire", "Read and reproduce")}</h3><p>${e(quiz.expected)}</p>${code(w.language, w.code)}<small>${T("Extrait à tester dans ton environnement. Atlas ne lance aucun appel externe.", "Run this excerpt in your own test environment. Atlas makes no external calls.")}</small>${w.reference ? ref(w.reference, T("Référence technique", "Technical reference")) : ""}</article>${lite ? GatewayLab.exercise() : ""}</div>
 <div id="unit-3" class="unit" hidden><div class="over">${T("Incident simulé", "Simulated incident")}</div><h2 tabindex="-1">${e(quiz.question)}</h2>
 <div class="toolAnswers">${quiz.answers.map((a, i) => `<button type="button" data-answer="${i}" aria-pressed="false">${e(a)}</button>`).join("")}</div>
 <div id="diagnosis" role="status"></div><div id="toolScore">${progress()}</div><p>${T("Seul le diagnostic compte dans ce suivi indépendant. Tu peux le réessayer librement.", "Only the diagnostic counts toward this independent progress track. Retry freely.")}</p></div></section>`,
    );
    const host = main.querySelector(".toolClass"),
      units = host.querySelectorAll(".unit"),
      tabs = host.querySelectorAll("[data-unit]");
    const start = units[0],
      flow = start.querySelector(".toolTrail"),
      topics = flow.querySelectorAll(".toolPrinciple"),
      boundary = flow.querySelector(".edgeNote"),
      introActions = start.querySelector(".toolIntroActions");
    recall(start.querySelector(".toolBasics .link"), [w.base]);
    ModelGuide.bind(start);
    const open = () =>
      `<button class="btn" type="button" data-intro>${T("Suivre le cas pas à pas", "Walk through the case")} ${I("arrow", 17)}</button>`;
    introActions.innerHTML = open();
    flow.insertAdjacentHTML(
      "beforeend",
      `<div class="trailActions"><button type="button" class="link" data-retreat>${I("back", 15)} ${T("Retour", "Back")}</button><button type="button" class="btn" data-proceed></button></div>`,
    );
    let at = -1;
    const advance = flow.querySelector("[data-proceed]");
    function teaching(point) {
      if (point === topics.length) {
        select(1);
        return;
      }
      at = point;
      flow.hidden = point < 0;
      introActions.hidden = point >= 0;
      start
        .querySelectorAll(
          ":scope > details.toolBasics,:scope > details.modelFold",
        )
        .forEach((d) => {
          d.open = false;
          d.hidden = point >= 0;
        });
      topics.forEach((v, j) => (v.hidden = j !== point));
      boundary.hidden = point !== topics.length - 1;
      advance.innerHTML =
        (point === topics.length - 1
          ? T("Voir l’architecture", "See the architecture")
          : T("Étape suivante", "Next step") + " · " + (point + 2) + "/3") +
        I("arrow", 17);
      const focus =
        point < 0
          ? introActions.querySelector("button")
          : topics[point].querySelector("h3");
      focus.tabIndex = point < 0 ? 0 : -1;
      focus.focus({ preventScroll: true });
      moveTo(point < 0 ? host : flow);
    }
    start.querySelector("[data-intro]").onclick = () => teaching(0);
    flow.querySelector("[data-retreat]").onclick = () => teaching(at - 1);
    advance.onclick = () => teaching(at + 1);
    host.querySelector(".caseSlot").append(old);
    units[3].append(review, links);
    units.forEach((u, i) => {
      if (i > 0 && i < 3)
        u.insertAdjacentHTML(
          "beforeend",
          `<button class="btn" type="button" data-advance="${i + 1}">${tabs[i + 1].textContent} ${I("arrow", 16)}</button>`,
        );
    });
    function select(i, focus = true) {
      units.forEach((el, j) => (el.hidden = j !== i));
      tabs.forEach((el, j) => el.setAttribute("aria-pressed", i === j));
      if (focus) {
        if (i !== 1) pauseGraph?.();
        if (i === 0 && at >= 0) teaching(-1);
        units[i].querySelector("h2").focus({ preventScroll: true });
        moveTo(host);
      }
    }
    host
      .querySelectorAll("[data-unit],[data-advance]")
      .forEach(
        (b) =>
          (b.onclick = () => select(+(b.dataset.unit ?? b.dataset.advance))),
      );
    const answers = host.querySelectorAll("[data-answer]");
    answers.forEach(
      (b, i) =>
        (b.onclick = () => {
          const ok = i === w.correct;
          answers.forEach((el, j) => el.setAttribute("aria-pressed", j === i));
          if (ok && !state.toolPass.includes(t.id)) {
            state.toolPass.push(t.id);
            save();
          }
          $("#toolScore").innerHTML = progress();
          $("#diagnosis").innerHTML =
            `<div class="response ${ok ? "good" : "bad"}"><strong>${ok ? T("Bien vu ! ", "Correct! ") : T("À revoir. ", "Try again. ")}</strong>${e(quiz.feedback)}</div>`;
        }),
    );
    host.querySelectorAll("[data-snippet]").forEach(
      (b) =>
        (b.onclick = async () => {
          try {
            await navigator.clipboard.writeText(
              b.closest(".snippet").querySelector("code").textContent,
            );
            b.textContent = T("Copié", "Copied");
          } catch {
            b.textContent = T("Sélectionne le code", "Select the code");
          }
        }),
    );
    host.insertAdjacentHTML(
      "afterend",
      `<section class="panel toolAfter"><h3>${T("Approfondir avec", "Explore alongside")} ${e(t.name)}</h3><div class="archLinks">${[
        ...new Set(w.steps.map((s) => s.id)),
      ]
        .filter((k) => k !== t.id)
        .map(toolLink)
        .join(
          "",
        )}${list(routes.filter((r) => Mechanisms[r].steps.some((s) => s.id === t.id)))}</div>${ref(t.source, T("Documentation officielle", "Official documentation"))}</section>`,
    );
    const related = main.querySelector(".toolAfter");
    const more = document.createElement("details");
    more.className = "toolRelated";
    more.innerHTML = `<summary>${I("layers", 17)} ${T("Outils associés et sources", "Related tools and sources")} ${I("down", 16)}</summary>`;
    related.before(more);
    more.append(related);
    select(0, false);
    bind(w.steps, t.id);
    if (lite) GatewayLab.bind();
  }
  return {
    lesson,
    tool,
    title,
    mapView,
    graph,
    mark,
    ref,
    code,
    stop,
    ordered,
    progress,
    next,
  };
})();
