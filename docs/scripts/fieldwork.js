// Interactive, local work samples. Existing lesson credits and quiz IDs stay intact.
const Fieldwork = (() => {
  const T = tr;
  const { items } = FieldworkData;
  const routes = Object.keys(items);
  const groups = [
    ["debutant", T("Débuter", "Start here"), T("Apprendre les mécanismes essentiels", "Learn the essential mechanisms")],
    ["module", T("AI Engineering", "AI Engineering"), T("Concevoir et diagnostiquer un système", "Design and diagnose a system")],
    ["expert", T("Expert & production", "Expert & production"), T("Mesurer, dimensionner, fiabiliser", "Measure, size and improve reliability")],
    ["cloud", "Cloud", T("Déployer des services avec des limites explicites", "Deploy services with explicit boundaries")],
    ["project", T("Projets de synthèse", "Capstone projects"), T("Livrer des preuves et argumenter une décision", "Deliver evidence and justify decisions")],
  ];
  const label = T("Ateliers d’ingénierie", "Engineering workshops");
  const slug = (route) => route.replace("/", "-");
  const routeOf = (id) => routes.find((route) => slug(route) === id);
  const href = (route) => "#ateliers/" + slug(route);
  const titleOf = (route) => Learn.title(Learn.keyOf(route));
  function search() {
    return routes.map((route) => {
      const d = items[route];
      return [d.title, label, "ateliers/" + slug(route), [titleOf(route),d.context,d.inputs,d.gate,...d.steps.flat()].join(" ")];
    });
  }
  function teaser(route) {
    if (!Object.hasOwn(items, route)) return "";
    const d = items[route];
    return `<a class="fieldworkTeaser" href="${href(route)}">
      <span class="fwIcon">${I("lab",22)}</span><span><small>${T("Atelier d’ingénierie · simulation facultative","Engineering workshop · optional simulation")}</small><strong>${e(d.title)}</strong></span><span class="fwTeaserAction">${T("Explorer","Explore")} ${I("arrow",18)}</span></a>`;
  }
  function feature() {
    const picks = [
      ["debutant/0","book",T("Premiers pas","First steps")],
      ["module/0","flow","RAG"],
      ["expert/1","chart","GPU"],
    ];
    return `<section class="fwFeature" aria-labelledby="fwFeaturedTitle"><div class="fwFeatureHead"><div><div class="over">${T("Apprendre en faisant","Learn by doing")}</div><h2 id="fwFeaturedTitle">${T("Du concept à la décision","From concept to decision")}</h2><p>${T("Manipule les données, confronte les résultats et explore les limites d’un système IA à travers 32 ateliers.", "Work with data, compare outcomes and explore system limitations in 32 workshops.")}</p></div><a class="link" href="#ateliers">${T("Tous les ateliers","All workshops")} ${I("arrow",18)}</a></div><div class="fwFeatureGrid">${picks.map(([r,icon,tag])=>`<a href="${href(r)}" class="fwFeatureCard"><span class="fwFeatureBadge">${I(icon,21)} ${tag}</span><strong>${e(items[r].title)}</strong><span>${T("Simuler et analyser","Simulate and analyze")} ${I("arrow",16)}</span></a>`).join("")}</div></section>`;
  }
  function catalogue() {
    main.innerHTML = `<section class="fwCatalogue"><a class="link fwBack" href="#modules">${I("back",18)} ${T("Parcours de formation","Learning paths")}</a><div class="fwHero"><div><div class="over">${T("Apprentissage appliqué","Applied learning")}</div><h1>${label}</h1><p>${T("Manipule un jeu de données, observe un résultat, puis décide comme en équipe d’ingénierie. Chaque atelier complète sa leçon avec des hypothèses explicites et un plan de validation.", "Work with a dataset, observe a result and make decisions as an engineering team would. Every workshop extends its lesson with explicit assumptions and a validation plan.")}</p></div><div class="fwCatalogueCount"><strong>${routes.length}</strong><span>${T("ateliers locaux","local workshops")}</span><small>${T("FR / EN · Aucun compte Cloud","FR / EN · No cloud account")}</small></div></div>
    ${Forge.feature()}<div class="fwFilter"><label for="fwQuery">${T("Trouver un atelier","Find a workshop")}</label><input id="fwQuery" type="search" placeholder="${T("Ex. RAG, GPU, Azure","e.g. RAG, GPU, Azure")}" autocomplete="off"><div class="fwFilters" aria-label="${T("Niveau","Level")}" role="group">${[["all",T("Tous","All")],...groups.map(g=>g.slice(0,2))].map(([id,name])=>`<button type="button" data-fw-group="${id}" aria-pressed="${id==="all"}">${name}</button>`).join("")}</div><p id="fwCount" role="status"></p></div>
    <div class="fwGroups">${groups.map(([id,name,desc])=>`<section class="fwGroup" data-fw-section="${id}"><h2>${name}</h2><p>${desc}</p><div class="fwCards">${routes.filter(r=>r.startsWith(id+"/")).map(r=>`<article class="fwCard" data-fw-route="${r}"><span class="over">${e(titleOf(r))}</span><h3><a href="${href(r)}">${e(items[r].title)}</a></h3><p>${e(items[r].inputs)}</p><a class="link" href="${href(r)}">${T("Ouvrir l’atelier","Open workshop")} ${I("arrow",16)}</a></article>`).join("")}</div></section>`).join("")}</div>
    <p class="fwNote"><em>* ${T("Les données sont entièrement fictives. Les résultats proviennent des hypothèses affichées ; ils ne représentent pas des mesures d’un fournisseur ou des données client.", "All data is fictional. Results follow the stated assumptions; they are neither vendor measurements nor customer data.")}</em></p></section>`;
    let group = "all";
    function apply() {
      const query = fold($("#fwQuery").value);
      let total=0;
      all("[data-fw-route]", node=>{
        const r=node.dataset.fwRoute, d=items[r];
        const show=(group==="all"||r.startsWith(group+"/")) && (!query || fold([titleOf(r),d.title,d.context,d.inputs,d.gate].join(" ")).includes(query));
        node.hidden=!show;
        if(show) total++;
      });
      all("[data-fw-section]", node=>{node.hidden=!node.querySelector("[data-fw-route]:not([hidden])");});
      $("#fwCount").textContent=total+" "+T(total===1?"atelier":"ateliers",total===1?"workshop":"workshops");
    }
    $("#fwQuery").addEventListener("input",apply);
    all("[data-fw-group]", b=>b.addEventListener("click",()=>{
      group=b.dataset.fwGroup;
      all("[data-fw-group]", a=>a.setAttribute("aria-pressed",String(a===b)));
      apply();
    }));
    apply();
    return label;
  }
  function results(d,index) {
    return d.run(d.options[index][1]);
  }
  function compare(d) {
    const sets=d.options.map((_,i)=>results(d,i));
    return `<div class="fwCompare" tabindex="0" role="region" aria-label="${T("Tableau comparatif des résultats","Result comparison table")}"><table><caption>${T("Comparaison des trois hypothèses","Comparison of all three assumptions")}</caption><thead><tr><th scope="col">${T("Indicateur","Indicator")}</th>${d.options.map(([name])=>`<th scope="col">${e(name)}</th>`).join("")}</tr></thead><tbody>${sets[0].map(([name],i)=>`<tr><th scope="row">${e(name)}</th>${sets.map(s=>`<td>${e(s[i][1])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  // A common-scale chart only when numerical values share a unit, vary, and
  // are nonnegative. Mixed values and categorical verdicts remain in the table.
  function chartData(d) {
    const sets=d.options.map((_,i)=>results(d,i));
    for(let i=0;i<sets[0].length;i++){
      const values=sets.map(s=>s[i][2]);
      if(values.some(v=>!v||!Number.isFinite(v.raw)||v.raw<0||v.suffix!==values[0]?.suffix))continue;
      const numbers=values.map(v=>v.raw), max=Math.max(...numbers), min=Math.min(...numbers);
      if(max===min)continue;
      return {name:sets[0][i][0],max:values[0].suffix==="%"?Math.max(100,max):max,rows:sets.map((s,j)=>({label:d.options[j][0],value:s[i][1],raw:numbers[j]}))};
    }
    return null;
  }
  function chart(d,selected) {
    const data=chartData(d);
    if(!data)return "";
    return `<figure class="fwChart"><figcaption>${e(data.name)} <small>${T("Comparaison des hypothèses · échelle commune","Compare assumptions · common scale")}</small></figcaption>
      ${data.rows.map((r,i)=>`<div class="fwBarRow" data-active="${i===selected}"><span>${e(r.label)}${i===selected?` <span class="fwSelected">${T("(sélectionnée)","(selected)")}</span>`:""}</span><b>${e(r.value)}</b><span class="fwBarTrack" aria-hidden="true"><span style="--fill:${Math.min(100,100*r.raw/data.max)}%"></span></span></div>`).join("")}
      </figure>`;
  }
  function workshop(route) {
    const d=items[route], index=routes.indexOf(route), group=groups.find(([id])=>route.startsWith(id+"/"));
    const mission=Studio.tasks.findIndex(t=>t.lesson===route);
    const emblem=route.startsWith("module/")?art[Number(route.split("/")[1])]:
      Academy.get(route)?art[Academy.get(route).art]:"./assets/illustrations/atlas.webp";
    main.innerHTML=`<article class="fwWorkshop"><nav class="fwCrumbs" aria-label="${T("Fil d’Ariane","Breadcrumb")}"><a class="link" href="#ateliers">${I("back",16)} ${label}</a><span>/</span><a class="link" href="#${route}">${e(titleOf(route))}</a></nav>
      <div class="fwLessonHero"><div><div class="over">${e(group[1])} · ${T("Cas simulé","Simulated case")}</div><h1>${e(d.title)}</h1><p>${e(d.context)}</p></div><div class="fwHeroVisual" aria-hidden="true"><img src="${e(emblem)}" alt="" width="236" height="236"></div></div>
      <nav class="fwSections" aria-label="${T("Dans cet atelier","In this workshop")}"><button type="button" data-fw-jump="fwBench">${I("lab",18)} ${T("Expérience","Experiment")}</button><button type="button" data-fw-jump="fwInvestigation">${I("book",18)} Deep dive</button><button type="button" data-fw-jump="fwValidation">${I("check",18)} ${T("Validation","Validation")}</button></nav>
      <section id="fwBench" class="fwBench" aria-labelledby="fwBenchTitle"><div class="fwSectionHeading"><div><div class="over">${T("Laboratoire local","Local laboratory")}</div><h2 tabindex="-1" id="fwBenchTitle">${T("Teste les hypothèses","Test the assumptions")}</h2></div><span class="fwLocal">${I("check",14)} ${T("Sans connexion à un service IA","No AI service connection")}</span></div>
      <div class="fwBenchGrid"><div class="fwInputs"><h3>${T("Données et modèle","Data and model")}</h3><p>${e(d.inputs)}</p><fieldset><legend>${T("Choisis une hypothèse","Choose an assumption")}</legend>${d.options.map(([name],i)=>`<label class="fwOption"><input type="radio" name="fwScenario" value="${i}" ${i===0?"checked":""}><span>${e(name)}</span></label>`).join("")}</fieldset></div>
      <div class="fwOutput"><div class="fwOutputHead"><span>${I("chart",18)} ${T("Résultat calculé","Calculated result")}</span><span class="fwSignal" aria-hidden="true"></span></div><div id="fwMetrics" aria-live="polite" aria-atomic="true"></div><div class="fwInterpretation" id="fwReason" role="status"></div></div></div>
      <div id="fwChart"></div>
      <details class="fwComparison"><summary>${I("layers",18)} ${T("Comparer toutes les hypothèses","Compare all assumptions")} ${I("down",16)}</summary>${compare(d)}</details><p class="fwNote"><em>* ${T("La simulation utilise les hypothèses fournies, avec des formules simplifiées ou des résultats de test synthétiques. Le résultat réel dépend des données et de la configuration.", "This simulation uses the supplied assumptions, simplified formulas or synthetic test outcomes. Real outcomes depend on data and configuration.")}</em></p></section>
      <section class="fwInvestigation" id="fwInvestigation" aria-labelledby="fwInvestigationTitle"><div class="fwSectionHeading"><div><div class="over">${T("Comprendre puis approfondir","Understand, then go deeper")}</div><h2 tabindex="-1" id="fwInvestigationTitle">${T("Comment l’ingénieur raisonne","How an engineer reasons")}</h2></div></div><div class="fwSteps">${d.steps.map(([name,detail],i)=>`<section class="fwStep"><span class="fwStepNo" aria-hidden="true">${String(i+1).padStart(2,"0")}</span><div><h3>${e(name)}</h3><p>${e(detail)}</p></div></section>`).join("")}</div></section>
      <section id="fwValidation" class="fwValidation" aria-labelledby="fwValidationTitle"><div><div class="over">${T("Critères de recette","Acceptance criteria")}</div><h2 id="fwValidationTitle" tabindex="-1">${T("Quelle preuve livrer ?","What evidence should you deliver?")}</h2><p>${e(d.gate)}</p><a class="source" href="${e(d.source[1])}" rel="noopener noreferrer" target="_blank">${e(d.source[0])} ${I("external",15)}</a></div><div class="fwDraft"><label for="fwDraft">${T("Justifie ta décision ou note un test supplémentaire.","Justify your decision or note an additional test.")}</label><textarea id="fwDraft" rows="4" autocomplete="off" spellcheck="false" maxlength="4000" placeholder="${T("Hypothèse · observation · décision…","Assumption · observation · decision…")}"></textarea><small>${T("Brouillon local temporaire. Ne saisis aucune donnée confidentielle. Effacé à la sortie de l’atelier.","Temporary local draft. Do not enter confidential data. Cleared when leaving this workshop.")}</small></div></section>
      ${Object.hasOwn(FieldworkCode,route)?`<section class="fwReproduce" aria-labelledby="fwCodeTitle"><div><div class="over">Python</div><h2 id="fwCodeTitle">${T("Reproduis ce résultat","Reproduce this result")}</h2><p>${e(FieldworkCode[route].instruction)}</p><pre tabindex="0"><code>${pythonTokens(FieldworkCode[route].code)}</code></pre><details><summary>${T("Afficher le résultat attendu","Show expected output")}</summary><pre>${e(FieldworkCode[route].expected)}</pre></details><a class="btn" href="#studio/python-atelier-${slug(route)}">${I("code",18)} ${T("Modifier et exécuter ce code","Edit and run this code")}</a></div></section>`:""}
      <section class="fwNext"><div><h2>${T("Poursuis avec le code","Continue with code")}</h2><p>${T("Le programme de la leçon permet de modifier les entrées et de reproduire les concepts en Python.","The lesson’s program lets you change inputs and reproduce the concepts in Python.")}</p></div><div class="fwNextButtons">${mission>=0?`<a class="btn" href="#studio/python-${mission}">${I("lab",18)} ${T("Résoudre la mission avec tests","Solve the tested mission")}</a>`:""}<a class="btn" href="#studio/python-${slug(route)}">${I("code",18)} ${T("Ouvrir le Studio Python","Open Python Studio")}</a><a class="link" href="#${route}">${T("Revenir à la leçon","Return to lesson")} ${I("arrow",17)}</a></div></section>
      <nav class="fwPager" aria-label="${T("Navigation entre les ateliers","Workshop navigation")}">${index>0?`<a href="${href(routes[index-1])}">${I("back",18)} <span><small>${T("Précédent","Previous")}</small>${e(items[routes[index-1]].title)}</span></a>`:"<span></span>"}${index+1<routes.length?`<a href="${href(routes[index+1])}"><span><small>${T("Suivant","Next")}</small>${e(items[routes[index+1]].title)}</span> ${I("arrow",18)}</a>`:`<a href="#ateliers">${T("Tous les ateliers","All workshops")} ${I("arrow",18)}</a>`}</nav>
      </article>`;
    function update(i) {
      const rows=results(d,i);
      $("#fwMetrics").innerHTML=rows.map(([name,value])=>`<div class="fwMetric"><span>${e(name)}</span><strong>${e(value)}</strong></div>`).join("");
      $("#fwChart").innerHTML=chart(d,i);
      $("#fwReason").innerHTML=`<b>${T("Interprétation","Interpretation")}</b><p>${e(d.reasoning[i])}</p>`;
      if (!reduced() && $("#fwMetrics").animate) $("#fwMetrics").animate([{opacity:.55,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:180,easing:"ease-out"});
    }
    all('input[name="fwScenario"]',node=>node.addEventListener("change",()=>{if(node.checked)update(+node.value);}));
    all("[data-fw-jump]",node=>node.addEventListener("click",()=>{const target=document.getElementById(node.dataset.fwJump);target.querySelector("h2").focus({preventScroll:true});moveTo(target);}));
    update(0);
    return d.title;
  }
  function resources() {
    const links = [
      ["tools","layers",T("Guide des outils","Tool guide"),T("Comparer les outils, leurs responsabilités et leurs limites.","Compare tools, responsibilities and limits.")],
      ["systems","flow",T("Architectures","Architectures"),T("Suivre les échanges entre composants d’un système.","Trace handoffs between system components.")],
      ["modeles","diagram",T("Guide des modèles","Model guide"),T("Choisir un modèle selon la tâche et les contraintes.","Choose a model for a task and its constraints.")],
      ["entretiens","msg",T("Entretiens techniques","Technical interviews"),T("S’entraîner avec des questions et des explications.","Practice with questions and explanations.")],
      ["lexique","library",T("Lexique","Glossary"),T("Retrouver le sens d’un terme et les notions associées.","Find a term’s meaning and related concepts.")],
      ["films","play",T("Films pédagogiques","Learning films"),T("Revoir les mécanismes avec des animations commentées.","Revisit mechanisms with narrated animations.")],
      ["forge","code",T("La Forge d’Héphaïstos","Hephaestus’ Forge"),T("Réparer un véritable programme Python, exécuter les tests et valider une release simulée.","Repair a real Python program, run tests and validate a simulated release.")],
      ["operations","diagram",T("Salle des opérations","Operations room"),T("Diagnostiquer des incidents simulés et défendre une décision.","Diagnose simulated incidents and defend a decision.")],
      ["labos","lab",T("Laboratoires guidés","Guided labs"),T("Exécuter les expériences déjà préparées.","Run prepared experiments.")],
      ["terrain","book",T("Cas d’entreprise","Business cases"),T("Analyser une situation et distinguer preuves et hypothèses.","Analyze situations and distinguish evidence from assumptions.")],
      ["journal","repeat",T("Journal de bord","Changelog"),T("Retrouver les évolutions de la plateforme.","Review changes to the platform.")],
    ];
    const heading=T("Bibliothèque Atlas","Atlas library");
    main.innerHTML=`<div class="fwCatalogue"><div class="fwHero"><div><div class="over">${T("Ressources","Resources")}</div><h1>${heading}</h1><p>${T("Retrouve les supports utiles à chaque étape de ton apprentissage.","Find the resources for each stage of your learning.")}</p></div><div class="fwHeroVisual" aria-hidden="true"><img src="./assets/illustrations/athena.webp" alt="" width="236" height="236"></div></div><div class="fwCards">${links.map(([r,g,l,d])=>`<a class="fwFeatureCard" href="#${r}"><span class="fwIcon">${I(g,21)}</span><strong>${l}</strong><span class="atlasResourceDesc">${d}</span><span>${T("Consulter","Explore")} ${I("arrow",16)}</span></a>`).join("")}</div></div>`;
    return heading;
  }
  function view(n) {
    const r=routeOf(n);
    return r?workshop(r):catalogue();
  }
  return {routes,groups,label,routeOf,href,view,teaser,feature,search,results,compare,chartData,chart,resources};
})();
