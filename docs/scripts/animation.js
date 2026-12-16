// SVG coordinates are local to the diagram. Explanations stay in the document flow.
const Theatre = (() => {
  const gold = "#ffc378",
    ivory = "#fff3d4",
    mint = "#7ad9c0",
    red = "#ff987c",
    sky = "#9ecffe",
    dim = "#48627a";
  const M = AtlasMetrics;
  let frame = 0,
    film = 0,
    value = 0,
    clock = null,
    speed = 6500;
  const line = (x, y, u, v, c = dim, w = 2, attr = "") =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${attr}/>`;
  const dot = (x, y, c, r = 5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const box = (x, y, w, h, c, r = 6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const txt = (x, y, s, c = ivory, size = 15, a = "middle") =>
    `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${a}" font-family="DM, sans-serif" font-weight="700">${s}</text>`;
  const dash = 'stroke-dasharray="4 5"';
  const group = (j, str, kind = "draw") =>
    `<g class="${frame < j ? "later" : frame === j ? kind : "past"}">${str}</g>`;
  const sum = (n) => fmt(n, 3);
  function geometry(a) {
    const c = M.cosine(a),
      x = 210 + 146 * c,
      y = 187 - 146 * Math.sin((a * Math.PI) / 180);
    const s =
      line(32, 187, 388, 187) +
      line(210, 24, 210, 198) +
      '<path d="M64 187 A146 146 0 0 1 356 187" stroke="#688196" fill="none" stroke-dasharray="3 5"/>' +
      txt(64, 211, "−1") +
      txt(210, 211, 0) +
      txt(356, 211, "+1") +
      group(0, line(210, 187, 356, 187, gold, 6) + dot(356, 187, gold, 7)) +
      group(1, line(210, 187, x, y, mint, 4) + dot(x, y, mint, 6)) +
      group(2, line(x, y, x, 187, red, 2, dash) + dot(x, 187, red, 5)) +
      dot(210, 187, ivory, 4) +
      txt(22, 24, a + "°", mint, 20, "start") +
      group(3, txt(399, 24, sum(c), red, 19, "end"), "rise");
    return [
      s,
      [
        [tr("Requête", "Query"), gold],
        [tr("Clause", "Clause"), mint],
        [tr("Projection", "Projection"), red],
      ],
      tr("cos(", "cos(") +
        a +
        "°) " +
        (Number.isInteger(c) ? "=" : "≈") +
        " " +
        sum(c),
      tr(
        "Les deux vecteurs ont une longueur de 1. La projection donne leur similarité.",
        "Both vectors have unit length. The projection gives their cosine similarity.",
      ),
    ];
  }
  function claims(v) {
    const { h, n, fidelity, coverage } = M.grounding(v);
    let s =
      txt(84, 23, tr("Rapport", "Report")) +
      txt(336, 23, tr("Résumé", "Summary"));
    [
      tr("12 M€", "€12m"),
      "+8 %",
      tr("Marge stable", "Stable margin"),
      tr("Italie", "Italy"),
    ].forEach((label, j) => {
      const y = 55 + 44 * j,
        shown = j < n,
        ok = j < h;
      if (j < 3)
        s += group(
          0,
          box(20, y - 16, 128, 32, "#264967") + txt(84, y + 5, label),
        );
      s += group(
        1,
        box(272, y - 16, 128, 32, shown ? "#264967" : "#20384b") +
          txt(
            336,
            y + 5,
            shown ? label : tr("Omis", "Omitted"),
            shown ? ivory : "#a1b5c5",
          ),
      );
      if (shown)
        s += group(
          2,
          line(ok ? 148 : 223, y, 272, y, ok ? mint : red, 3) +
            txt(208, y - 6, ok ? tr("Oui", "Yes") : "?", ok ? mint : red),
        );
    });
    return [
      s,
      [
        [tr("Étayé", "Supported"), mint],
        [tr("Sans preuve", "Unsupported"), red],
      ],
      tr("Fidélité ", "Faithfulness ") +
        (n ? pct(fidelity) : tr("indéfinie", "undefined")) +
        tr(" · Couverture ", " · Coverage ") +
        pct(coverage),
      n
        ? h +
          tr(" sur ", " of ") +
          n +
          tr(" affirmations étayées. ", " claims supported. ") +
          h +
          tr(
            " sur 3 faits attendus restitués.",
            " of 3 expected facts included.",
          )
        : tr(
            "Aucune affirmation émise. La division par zéro est indéfinie.",
            "No claims were made. Division by zero is undefined.",
          ),
    ];
  }
  function pathFlow(i, v) {
    const pay = i === 2;
    const result = pay
      ? [
          tr("Rendre le reçu", "Return receipt"),
          tr("Suspendre", "Pause"),
          tr("Reprise à évaluer", "Check retry"),
        ][v]
      : [
          tr("Lecture limitée", "Limited read"),
          tr("Accès refusé", "Access denied"),
          tr("Accès refusé", "Access denied"),
          tr("Lecture bloquée", "Read blocked"),
        ][v];
    const labels = pay
      ? [
          tr("Commande 42", "Order 42"),
          tr("Réponse perdue", "Reply lost"),
          [
            tr("Reçu retrouvé", "Receipt found"),
            tr("Statut inconnu", "Unknown"),
            tr("Échec confirmé", "Failed"),
          ][v],
          result,
        ]
      : [
          tr("École Athènes", "Athens School"),
          v === 1
            ? tr("Dossier Sparte", "Sparta file")
            : tr("Dossier Athènes", "Athens file"),
          [
            tr("Droit valide", "Valid access"),
            tr("Autre école", "Other school"),
            tr("Droit retiré", "Revoked"),
            tr("Indisponible", "Unavailable"),
          ][v],
          result,
        ];
    const color = [
      sky,
      pay ? red : sky,
      v === 0 ? mint : gold,
      v === 0 ? mint : red,
    ];
    let s = "";
    const centers = [
      [105, 48],
      [315, 48],
      [315, 170],
      [105, 170],
    ];
    centers.forEach(([x, y], j) => {
      const c = color[j],
        a = centers[j - 1];
      if (j) s += group(j, line(a[0], a[1], x, y, c, 3));
    });
    centers.forEach(([x, y], j) => {
      const c = color[j];
      s += group(
        j,
        box(x - 88, y - 29, 176, 58, c, 10) +
          box(x - 86, y - 27, 172, 54, "#192f45", 9) +
          txt(x, y + 5, labels[j], c, 16),
        "rise",
      );
    });
    return [
      s,
      [
        [tr("Contexte", "Context"), sky],
        [tr("Accord", "Allowed"), mint],
        [tr("À vérifier", "Check"), gold],
        [tr("Arrêt ou incident", "Stopped or failed"), red],
      ],
      result,
      pay
        ? [
            tr(
              "Le reçu termine la demande. Aucun second versement.",
              "The receipt resolves the request. No second payment is issued.",
            ),
            tr(
              "Conserver la référence et vérifier à nouveau avant toute écriture.",
              "Keep the reference and check again before writing.",
            ),
            tr(
              "Aucun nouvel envoi sans vérifier les règles du prestataire.",
              "Check the provider’s retry policy before any new request.",
            ),
          ][v]
        : [
            tr(
              "Le service peut lire les seuls champs prévus.",
              "Only the specified fields may be read.",
            ),
            tr(
              "Le dossier relève d’une autre école.",
              "The record belongs to a different school.",
            ),
            tr(
              "L’ancien droit ne suffit plus.",
              "Previous access has been revoked.",
            ),
            tr(
              "La décision manque. La lecture reste bloquée.",
              "The decision is missing. Access remains blocked.",
            ),
          ][v],
    ];
  }
  function classification(v) {
    const { scores, positives } = M.tickets(),
      [tp, fp, fn, tn] = M.classify(v);
    let s = "",
      X = (x) => 32 + 3.56 * x;
    [0, 1].forEach((j) => {
      s +=
        txt(
          32,
          24 + j * 84,
          j ? tr("Ordinaires", "Routine") : tr("Urgences", "Urgent"),
          ivory,
          15,
          "start",
        ) + line(32, 57 + j * 84, 388, 57 + j * 84);
    });
    scores.forEach((score, j) => {
      const urgent = positives.has(j),
        emit = score >= v;
      s += group(
        0,
        dot(
          X(score),
          57 + (urgent ? 0 : 84) + (j % 2 ? 7 : -7),
          frame < 2 ? sky : emit === urgent ? mint : red,
          7,
        ),
        "rise",
      );
    });
    s +=
      group(
        1,
        line(X(v), 33, X(v), 170, gold, 3) + txt(X(v), 190, v + " %", gold, 14),
      ) + txt(210, 215, tr("Score du dossier", "Case score"), ivory, 14);
    return [
      s,
      [
        [tr("Seuil", "Threshold"), gold],
        [tr("Décision correcte", "Correct decision"), mint],
        [tr("Erreur", "Error"), red],
      ],
      fmt(fp * 4 + fn * 15) + tr(" € de coût simulé", " € simulated cost"),
      tp +
        tr(" urgences détectées sur 5. ", " of 5 urgent cases detected. ") +
        fp +
        tr(" fausses alertes × 4 € + ", " false alerts × €4 + ") +
        fn +
        tr(" urgences manquées × 15 €.", " missed cases × €15."),
    ];
  }
  function attention(v) {
    const scores = [0, v, 1],
      vals = [1, 4, 2],
      { w, out } = M.attention(scores, vals);
    let s =
      txt(69, 22, "Token") +
      txt(198, 22, tr("Poids", "Weight")) +
      txt(355, 22, tr("Valeur", "Value"));
    [tr("Le", "The"), "train", tr("arrive", "arrives")].forEach((name, j) => {
      const y = 59 + j * 61,
        c = [sky, gold, mint][j];
      s += group(
        0,
        box(14, y - 19, 104, 38, "#274562") + txt(66, y + 6, name, c, 18),
        "rise",
      );
      s += group(
        1,
        txt(135, y + 19, "score " + fmt(scores[j]), ivory, 14, "start"),
      );
      s += group(
        2,
        box(135, y - 13, 160, 11, dim) +
          box(135, y - 13, w[j] * 160, 11, c) +
          txt(298, y + 19, pct(w[j]), c, 14, "end"),
      );
      s += group(
        3,
        dot(356, y, c, 20) + txt(356, y + 6, vals[j], "#10263d", 18),
        "rise",
      );
    });
    return [
      s,
      [
        [tr("Le", "The"), sky],
        ["train", gold],
        [tr("arrive", "arrives"), mint],
      ],
      tr("Sortie pondérée ≈ ", "Weighted output ≈ ") + sum(out),
      tr(
        "On multiplie chaque poids par la valeur de sa ligne, puis on additionne. Les poids affichés sont arrondis.",
        "Multiply each weight by the value in its row, then add the products. Displayed weights are rounded.",
      ),
    ];
  }
  function adapter(v) {
    const r = 2 ** (v + 1),
      { base, add } = M.lora(4096, r, 1, 1),
      t = 8 + v * 7;
    let s =
      group(
        0,
        box(16, 54, 112, 112, sky) +
          txt(72, 34, "W", sky, 19) +
          txt(72, 196, "4 096 × 4 096"),
      ) +
      txt(153, 115, "+", ivory, 24) +
      group(
        1,
        box(292, 110 - t / 2, 112, t, gold) +
          txt(348, 34, "A", gold, 19) +
          txt(348, 196, r + tr(" × 4 096", " × 4,096")),
      ) +
      group(
        2,
        box(212 - t / 2, 54, t, 112, mint) +
          txt(212, 34, "B", mint, 19) +
          txt(212, 196, "4 096 × " + r),
      ) +
      group(3, txt(267, 115, "×", ivory, 23), "rise");
    return [
      s,
      [
        [tr("Base gelée", "Frozen base"), sky],
        [tr("Réduction", "Down projection"), gold],
        [tr("Expansion", "Up projection"), mint],
      ],
      fmt(add) + tr(" poids ajoutés", " extra weights"),
      "2 × 4 096 × " +
        r +
        " = " +
        fmt(add) +
        tr(", soit ", ", or ") +
        pct(add / base, 3) +
        tr(" des ", " of the ") +
        fmt(base) +
        tr(
          " poids de W. Échelle s = 1 sur le schéma.",
          " weights in W. The illustration uses a scale factor of 1.",
        ),
    ];
  }
  function memory(v) {
    const { weights, kv, total } = M.memory(8, 16, 4096, v, 3);
    const X = (n) => 27 + 12 * n,
      c = total > 24 ? red : mint;
    let s =
      txt(27, 30, tr("Mémoire cumulée", "Memory in use"), ivory, 16, "start") +
      box(27, 74, 360, 61, "#345069");
    let offset = 0;
    [
      [weights, sky],
      [3, gold],
      [kv, mint],
    ].forEach(([n, color], j) => {
      s += group(j, box(X(offset), 74, n * 12, 61, color, 1));
      offset += n;
    });
    for (let j = 1; j < v; j++)
      s += group(
        2,
        line(
          X(weights + 3 + j * 0.5),
          74,
          X(weights + 3 + j * 0.5),
          135,
          "#152c40",
          1,
        ),
      );
    s +=
      line(X(24), 57, X(24), 148, ivory, 3) +
      txt(X(24), 48, tr("24 Gio", "24 GiB"), ivory, 14);
    [0, 6, 12, 18, 24, 30].forEach((k) => (s += txt(X(k), 170, k)));
    s += group(
      3,
      txt(
        210,
        209,
        (total > 24
          ? tr("Dépassement de ", "Over by ")
          : tr("Marge de ", "Headroom of ")) +
          fmt(Math.abs(total - 24), 2) +
          tr(" Gio", " GiB"),
        c,
        17,
      ),
      "rise",
    );
    return [
      s,
      [
        [tr("Poids", "Weight"), sky],
        [tr("Réserve", "Reserve"), gold],
        [tr("Cache KV", "KV cache"), mint],
      ],
      fmt(total, 2) + tr(" Gio pour 24 Gio", " GiB out of 24 GiB"),
      fmt(weights, 2) +
        tr(
          " Gio de poids + 3 Gio de réserve + ",
          " GiB for weights + 3 GiB reserved + ",
        ) +
        fmt(kv) +
        tr(
          " Gio de cache. Chaque tranche verte représente une séquence.",
          " GiB of cache. Each green block represents one sequence.",
        ),
    ];
  }
  function waterfall(v) {
    const { start, end, cumulative } = M.trace(v),
      X = (n) => 20 + (380 * n) / 1100;
    let s = "";
    [
      [tr("Recherche", "Retrieval"), 0, v, sky],
      [tr("Catalogue", "Catalog"), 0, 300, mint],
      [tr("Génération", "Generation"), start, 400, gold],
    ].forEach(([name, a, n, c], j) => {
      const y = 30 + 52 * j;
      s += group(
        j === 2 ? 2 : 0,
        txt(20, y, name + " · " + n + tr(" ms", " ms"), ivory, 15, "start") +
          line(20, y + 16, 400, y + 16, dim, 1) +
          box(X(a), y + 9, X(n) - 20, 14, c),
      );
    });
    s +=
      group(1, line(X(start), 39, X(start), 158, ivory, 2, dash)) +
      group(
        3,
        line(20, 181, X(end), 181, red, 3) +
          dot(X(end), 181, red) +
          txt(20, 209, "0 ms", ivory, 14, "start") +
          txt(X(end), 209, end + tr(" ms", " ms"), red, 16, "end"),
      );
    return [
      s,
      [
        [tr("Recherche", "Retrieval"), sky],
        [tr("Catalogue", "Catalog"), mint],
        [tr("Génération", "Generation"), gold],
        [tr("Total", "Total"), red],
      ],
      end + tr(" ms écoulées", " ms elapsed"),
      tr("max(", "max(") +
        v +
        ", 300) + 400 = " +
        end +
        tr(
          " ms. Additionner les opérations donnerait ",
          " ms. Adding the operations would give ",
        ) +
        fmt(cumulative) +
        tr(" ms de travail cumulé.", " ms of cumulative work."),
    ];
  }
  const drawers = [
    geometry,
    claims,
    (v) => pathFlow(2, v),
    classification,
    attention,
    adapter,
    memory,
    (v) => pathFlow(7, v),
    waterfall,
  ];
  function controlHtml(c) {
    const [title, options, max, step, v, u] = c;
    const choices = Array.isArray(options);
    value = choices ? max : v;
    return `<div class="tune"><label for="tune">${title}<output id="amount"></output></label>${choices ? `<select id="tune">${options.map((t, i) => `<option value="${i}" ${i === value ? "selected" : ""}>${t}</option>`).join("")}</select>` : `<input type="range" id="tune" value="${v}" min="${options}" max="${max}" step="${step}">`}</div>`;
  }
  let lastFrame = -1;
  function draw(direct = false) {
    const scene = scenes[film],
      [svg, items, headline, sub] = drawers[film](value);
    if (!$("#screen")) return;
    const [name, copy] = scene.steps[frame];
    $("#screen").classList.toggle("direct", direct);
    $("#screen").innerHTML =
      `<svg role="img" aria-label="${e(headline)}. ${e(sub)}" viewBox="0 0 420 224">${svg}</svg><div class="swatches">${items.map(([t, c]) => `<span><i style="background:${c}"></i>${t}</span>`).join("")}</div>`;
    $("#finding").innerHTML = `<strong>${headline}</strong><p>${sub}</p>`;
    // A slider updates the graphic, without rebuilding the narration at every tick.
    const changed = lastFrame !== frame;
    if (changed) {
      lastFrame = frame;
      $("#caption").innerHTML =
        `<div class="over">${tr("Étape", "Step")} ${frame + 1} ${tr("sur 4", "of 4")}</div><h2>${name}</h2><p>${copy}</p>`;
    }
    if (!Array.isArray(scene.control[1])) {
      $("#amount").textContent = fmt(value) + scene.control[5];
      $("#tune").setAttribute("aria-valuetext", $("#amount").textContent);
    }
    if (direct && !changed) return;
    all("[data-frame]", (btn, j) => {
      btn.setAttribute("aria-pressed", j === frame);
      btn.classList.toggle("filled", j <= frame);
      btn.classList.toggle("timed", Boolean(clock) && frame === j);
      btn.style.setProperty("--pace", speed + "ms");
    });
    $("#prev").disabled = frame === 0;
    $("#next").disabled = frame === 3;
    playLabel();
  }
  function playLabel() {
    const playButton = $("#playFilm");
    const status = clock ? "pause" : frame === 3 ? "replay" : "play";
    if (playButton && playButton.dataset.mode !== status) {
      playButton.dataset.mode = status;
      playButton.innerHTML = clock
        ? "Pause"
        : I(frame === 3 ? "repeat" : "play", 16) +
          (frame === 3 ? tr("Rejouer", "Replay") : tr("Lecture", "Play"));
    }
  }
  let tween = 0;
  function predict(choice) {
    stop();
    const [from, to, , answers, correct, why] = predictions[film];
    const field = $("#tune");
    const result = $("#predictionResult");
    const label =
      choice === correct
        ? tr("Bonne réponse.", "Correct.")
        : tr("Réponse attendue", "Expected answer") +
          " · " +
          answers[correct] +
          ".";
    all("[data-prediction]", (b, j) =>
      b.setAttribute("aria-pressed", j === choice),
    );
    frame = 3;
    const show = (n) => {
      value = n;
      field.value = String(n);
      draw(true);
    };
    const finish = () => {
      tween = 0;
      show(to);
      $("#finding").setAttribute("aria-live", "polite");
      $("#caption").setAttribute("aria-live", "polite");
      result.innerHTML = `<p><b>${label}</b> ${why}</p>`;
    };
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const discrete = field.tagName === "SELECT";
    const start = performance.now();
    result.textContent = tr("Calcul en cours…", "Calculating…");
    $("#finding").setAttribute("aria-live", "off");
    $("#caption").setAttribute("aria-live", "off");
    show(from);
    function tick(now) {
      const p = Math.max(0, (now - start) / 1050);
      if (p >= 1) {
        finish();
        return;
      }
      const step = Number(field.step) || 1;
      const n = discrete
        ? from
        : from + Math.round(((to - from) * p) / step) * step;
      if (n !== value) show(n);
      tween = requestAnimationFrame(tick);
    }
    tween = requestAnimationFrame(tick);
  }
  function stop() {
    if (tween) {
      cancelAnimationFrame(tween);
      tween = 0;
      $("#finding")?.setAttribute("aria-live", "polite");
      $("#caption")?.setAttribute("aria-live", "polite");
    }
    const result = $("#predictionResult");
    if (result?.textContent) {
      result.textContent = "";
      all("[data-prediction]", (button) =>
        button.setAttribute("aria-pressed", "false"),
      );
    }
    $(".segments .timed")?.classList.remove("timed");
    clearInterval(clock);
    clock = null;
    playLabel();
  }
  function play() {
    if (clock) {
      stop();
      return;
    }
    stop();
    if (frame === 3) frame = 0;
    clock = setInterval(() => {
      if (!$("#screen") || document.hidden) {
        stop();
        return;
      }
      frame++;
      if (frame >= 3) stop();
      draw();
    }, speed);
    draw();
  }
  function view(i) {
    lastFrame = -1;
    film = i;
    frame = 0;
    const scene = scenes[i];
    main.innerHTML = `<div class="sceneNav"><a href="#schemas" class="link">${I("back", 18)}${tr("Tous les schémas", "All diagrams")}</a><label class="picker">${tr("Schéma", "Diagram")}<select aria-label="${tr("Choisir un schéma interactif", "Choose an interactive diagram")}" id="scenePicker">${scenes.map((s, j) => `<option value="${j}" ${i === j ? "selected" : ""}>${course[j].title}</option>`).join("")}</select></label></div>
 <div class="stageIntro"><img src="${art[i]}" alt=""><div><span class="over">${myth[i][0]} · ${diagrams[i][+EN]}</span><h1>${scene.title.replace(/ \?$/, "\u00a0?")}</h1><p>${scene.lead}</p></div></div>
 <div class="player"><div class="slate"><div id="screen"></div>
 <div class="controlbar"><div class="segments">${scene.steps.map(([name], j) => `<button data-frame="${j}" aria-label="${tr("Étape", "Step")} ${j + 1}, ${name}"></button>`).join("")}</div>
 <div class="playrow"><button id="playFilm" class="btn"></button><button id="prev" aria-label="${tr("Étape précédente", "Previous step")}">${I("back")}</button><button id="next" aria-label="${tr("Étape suivante", "Next step")}">${I("chev")}</button><select id="pace" aria-label="${tr("Vitesse de lecture", "Playback speed")}"><option value="10000">${tr("Lente", "Slow")}</option><option value="6500" selected>${tr("Normale", "Normal")}</option><option value="3800">${tr("Rapide", "Fast")}</option></select></div></div></div>
 <div class="script"><div id="caption" aria-live="polite"></div>${controlHtml(scene.control)}<div id="finding" aria-live="polite"></div></div></div>
 ${predictPanel(i)}<div class="stageFoot"><p><em>* <strong>${tr("Limites de la simulation.", "Simulation limits.")} </strong>${scene.limit}</em></p>${refs({ refs: [scene.ref] })}</div>
 <div class="act"><a href="#module/${i}" class="btn soft">${I("book", 18)}${course[i].title}</a><a href="#terrain/${i}" class="btn">${I("flow", 18)}${tr("Prendre une décision", "Make a decision")}</a><a href="#labos/${course[i].lab}" class="btn soft">${I("lab", 18)}${tr("Laboratoire", "Lab")}</a></div>
 <h2 class="gap">${tr("Tous les schémas interactifs", "All interactive diagrams")}</h2><div class="reels">${scenes.map((s, j) => `<a href="#schemas/${j}" ${i === j ? 'aria-current="page"' : ""}><img src="${art[j]}" alt=""><span><small>${course[j].title}</small>${s.title}</span></a>`).join("")}</div>`;
    speed = 6500;
    all("[data-prediction]", (b, j) => (b.onclick = () => predict(j)));
    $("#scenePicker").onchange = (ev) => go("schemas/" + ev.target.value);
    $("#playFilm").onclick = play;
    $("#pace").onchange = (ev) => {
      speed = +ev.target.value;
      const wasPlaying = Boolean(clock);
      stop();
      if (wasPlaying) play();
    };
    function seek(j) {
      stop();
      frame = j;
      draw();
    }
    $("#prev").onclick = () => seek(Math.max(0, frame - 1));
    $("#next").onclick = () => seek(Math.min(3, frame + 1));
    all("[data-frame]", (btn, j) => (btn.onclick = () => seek(j)));
    $("#screen").setAttribute("tabindex", "0");
    $("#screen").setAttribute("role", "group");
    $("#screen").setAttribute(
      "aria-label",
      tr(
        "Schéma. Utilise les flèches gauche et droite pour changer d’étape.",
        "Diagram. Use the left and right arrow keys to change steps.",
      ),
    );
    $("#screen").onkeydown = (ev) => {
      if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
        ev.preventDefault();
        seek(
          Math.max(0, Math.min(3, frame + (ev.key === "ArrowLeft" ? -1 : 1))),
        );
      }
    };
    const tune = $("#tune");
    tune.addEventListener("input", (ev) => {
      stop();
      value = +ev.target.value;
      frame = 3;
      draw(true);
    });
    draw();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  return { view, stop };
})();
