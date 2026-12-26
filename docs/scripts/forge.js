// A local engineering workbench. Guest code is executed only by the existing
// bounded, host-import-free Python worker. No network or infrastructure action.
const Forge = (() => {
  const T = tr, items=ForgeData.items;
  const title=T("La Forge d’Héphaïstos","Hephaestus’ Forge");
  const key="atlas-forge-progress-v1";
  const sessions=new Map();
  let cancelActive=null;
  const byId=id=>items.find(m=>m.id===id);
  const href=id=>"#forge/"+id;
  const count=(m,indices)=>indices.reduce((sum,i)=>sum+m.groups[i].cases.length,0);
  const gateGroups=[0,1,2,3];
  // All literals are defined in our synthetic fixtures, never learner input.
  function literal(value){
    if(value===null)return "None";
    if(typeof value==="boolean")return value?"True":"False";
    if(typeof value==="string")return JSON.stringify(value);
    if(typeof value==="number"&&Number.isSafeInteger(value))return String(value);
    if(Array.isArray(value))return "["+value.map(literal).join(", ")+"]";
    throw new TypeError("Invalid fixture");
  }
  function program(m,source,index){
    const group=m.groups[index];
    if(!group||typeof source!=="string")throw new TypeError("Invalid suite");
    return source+"\n\n"+group.cases.map(c=>"print(repr("+m.fn+"("+c.args.map(literal).join(", ")+")))").join("\n")+"\n";
  }
  function expectedOutput(group){return group.cases.map(c=>literal(c.expected));}
  function evaluate(m,indices,results){
    if(!Array.isArray(results)||results.length!==indices.length)throw new TypeError("Invalid worker response");
    return indices.map((index,i)=>{
      const group=m.groups[index],result=results[i];
      const expected=expectedOutput(group);
      const actual=typeof result?.text==="string"?result.text.replace(/\r\n/g,"\n").trimEnd().split("\n"):[];
      // Unexpected output must not pass a suite. Each test expects exactly one repr.
      const shape=result?.status==="done"&&actual.length===expected.length;
      const cases=group.cases.map((c,n)=>({name:c.name,expected:expected[n],actual:actual[n]??"",pass:shape&&actual[n]===expected[n]}));
      return {index,name:group.name,status:result?.status||"error",raw:typeof result?.text==="string"?result.text:"",cases,pass:cases.every(c=>c.pass)};
    });
  }
  function passed(results,indices){
    return Array.isArray(results)&&results.length===indices.length&&results.every((r,i)=>r.index===indices[i]&&r.pass);
  }
  function progress(){
    try {
      const raw=JSON.parse(localStorage.getItem(key)||"{}");
      return Object.fromEntries(items.filter(m=>raw?.[m.id]===true).map(m=>[m.id,true]));
    } catch {return {};}
  }
  function record(m){
    try {localStorage.setItem(key,JSON.stringify({...progress(),[m.id]:true}));}catch{/* Completion is optional. */}
  }
  function session(m){
    if(!sessions.has(m.id))sessions.set(m.id,{draft:m.starter,baseline:null,validation:null,canary:null,released:false,last:null,notes:""});
    return sessions.get(m.id);
  }
  function search(){return items.map(m=>[m.title,title,"forge/"+m.id,[m.tag,m.brief,m.contract,m.file].join(" ")]);}
  function feature(){
    return `<section class="forgeFeature"><div class="forgeFeatureText"><span class="forgeEyebrow">${T("Construire · déboguer · livrer","Build · debug · ship")}</span><h2>${T("Ne réponds plus seulement aux questions. Répare le système.","Don’t just answer questions. Repair the system.")}</h2><p>${T("Six projets Python à corriger, avec des traces d’incident, un contrat d’interface, un véritable moteur d’exécution et une release simulée conditionnée par les tests.","Six Python repair projects with incident traces, an interface contract, real code execution and a simulated release gated by tests.")}</p><div class="forgeFeatureActions"><a class="forgePrimary" href="#forge">${I("code",19)} ${T("Entrer dans la Forge","Enter the Forge")}</a><a class="forgeFeatureLink" href="#operations">${T("Salle des opérations","Operations room")}</a></div></div><div class="forgeFeatureVisual" aria-hidden="true"><img src="./assets/illustrations/prometheus.webp" alt="" width="256" height="256" loading="lazy"></div></section>`;
  }
  function teaser(id){
    const m=byId(id);
    return m?`<aside class="forgeTeaser"><span>${I("code",19)}</span><div><strong>${T("Passe au correctif réel en Python","Move on to a real Python patch")}</strong><p>${e(m.title)}</p></div><a class="link" href="${href(id)}">${T("Ouvrir le projet","Open project")}</a></aside>`:"";
  }
  function catalogue(){
    const records=progress(),done=items.filter(m=>records[m.id]).length,total=items.reduce((n,m)=>n+count(m,[0,1,2,3,4]),0);
    main.innerHTML=`<section class="forgeCatalogue"><div class="forgeHero"><div><span class="forgeEyebrow">${T("Le laboratoire de développement","Development laboratory")}</span><h1>${title}</h1><p>${T("Une alerte, un dépôt à réparer, une responsabilité. Analyse les preuves, écris un correctif Python, exécute les tests et fais passer une release candidate dans un canary de validation.","An alert, a project to repair, a responsibility. Analyze the evidence, write a Python patch, execute tests and run your release candidate through a validation canary.")}</p><div class="forgeHeroFacts"><span>${I("code",17)} 6 ${T("projets","projects")}</span><span>${I("check",17)} ${total} ${T("cas de test","test cases")}</span><span>${I("lab",17)} ${T("Exécution locale réelle","Real local execution")}</span></div></div><img src="./assets/illustrations/prometheus.webp" alt="" width="250" height="250"></div>
      <section class="forgeProgress"><div><h2>${T("Tes projets validés","Your validated projects")}</h2><p>${T("Le correctif doit réussir tous les tests, puis un second jeu d’entrées distinct. Aucun QCM.","The patch must pass every test and then a distinct second input set. No multiple-choice questions.")}</p></div><div><strong>${done} / 6</strong><progress max="6" value="${done}" aria-label="${T("Projets validés","Validated projects")}"></progress><small>${T("Conservé sur cet appareil","Stored on this device")}</small></div></section>
      <div class="forgeCards">${items.map(m=>`<article class="forgeCard" data-domain="${AtlasPalette.map("forge/"+m.id)}"><div class="forgeCardTop"><div class="forgeIcon">${I(m.icon,24)}</div><span class="forgeLevel">${e(m.level)}</span></div><span class="forgeEyebrow">${e(m.tag)}</span><h2><a href="${href(m.id)}">${e(m.title)}</a></h2><p>${e(m.brief)}</p><div class="forgeCardFacts"><span>Python</span><span>${count(m,[0,1,2,3,4])} ${T("tests","tests")}</span><span>${records[m.id]?T("Validé","Validated"):T("À réparer","To repair")}</span></div><a class="forgeSecondary" href="${href(m.id)}">${T("Ouvrir le projet","Open project")}</a></article>`).join("")}</div>
      <div class="forgeBoundary"><strong>${I("lab",18)} ${T("Un vrai programme, une infrastructure fictive","Real programs, fictional infrastructure")}</strong><p>${T("Le code est réellement exécuté par MicroPython dans un Worker WebAssembly isolé. Les logs, les appels de services et la promotion sont des scénarios pédagogiques. Aucun compte Cloud, API ou accès à ton appareil n’est utilisé. Télécharge le script de test pour le reproduire avec Python 3 sur ton poste.","Code really executes in MicroPython inside an isolated WebAssembly worker. Logs, service calls and promotion are teaching scenarios. No cloud account, API, or device access is used. Download the test script to reproduce it with Python 3 on your machine.")}</p></div></section>`;
    return title;
  }
  function exportProgram(m,source){
    // CPython-compatible, runnable public regression suite with actual assertions.
    const lines=[source,"","def atlas_verify():","    failures = 0"];
    m.groups.forEach(group=>group.cases.forEach((c,i)=>{
      const call=m.fn+"("+c.args.map(literal).join(", ")+")";
      lines.push("    try:","        actual = "+call,"        expected = "+literal(c.expected),"        ok = actual == expected","        print("+literal(group.name+" / "+(i+1))+", 'PASS' if ok else 'FAIL', repr(actual), 'expected', repr(expected))","        failures += int(not ok)","    except Exception as exc:","        print('ERROR', repr(exc))","        failures += 1");
    }));
    lines.push("    return failures","","if __name__ == '__main__':","    raise SystemExit(1 if atlas_verify() else 0)","");
    return lines.join("\n");
  }
  function download(name,value,type){
    const url=URL.createObjectURL(new Blob([value],{type:type||"text/plain;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),3000);
  }
  function report(m,s){
    return ["# Atlas Forge · "+m.title,"",T("Exercice local sur données synthétiques. Aucune infrastructure réelle n’a été modifiée.","Local synthetic-data exercise. No real infrastructure was changed."),"",T("État de la candidate","Candidate state")+": "+(s.released?T("Canary validé, promotion simulée","Canary passed, simulated promotion"):T("Non promue","Not promoted")),"",
      ...[["Baseline",s.baseline], [T("Validation","Validation"),s.validation], ["Canary",s.canary]].flatMap(([label,rows])=>["## "+label,...(rows??[]).flatMap(r=>["### "+r.name,...r.cases.map(c=>"- "+(c.pass?"PASS":"FAIL")+" "+c.name+": "+c.actual+" | "+T("attendu","expected")+" "+c.expected)]),""]),
      "## "+T("Rétrospective personnelle","Personal retrospective"),s.notes||"","",T("Limite du modèle","Model limitation")+": "+m.caveat].join("\n");
  }
  function project(m){
    const s=session(m),operation=Operations.byId(m.id),total=count(m,gateGroups),canaryTotal=count(m,[4]);
    let busy=false,worker=null,timer=null,activeToken=0;
    main.innerHTML=`<article class="forgeProject"><nav class="forgeCrumb"><a class="link" href="#forge">${I("back",17)} ${title}</a><span>${e(m.tag)}</span></nav>
      <section class="forgeProjectHero"><div><span class="forgeEyebrow">${T("Projet de réparation","Repair project")} · ${e(m.level)}</span><h1>${e(m.title)}</h1><p>${e(m.brief)}</p></div><div class="forgeTicket"><strong>${I("lab",20)} ${T("Environnement local","Local environment")}</strong><span>MicroPython · WebAssembly</span><span>${T("Données synthétiques","Synthetic data")}</span></div></section>
      <ol class="forgePipeline" aria-label="${T("Étapes du projet","Project steps")}"><li id="forgeStep0"><b>1</b><span>${T("Investiguer","Investigate")}</span><small>${T("Reproduire","Reproduce")}</small></li><li id="forgeStep1"><b>2</b><span>${T("Corriger","Patch")}</span><small>${T("Modifier le code","Edit code")}</small></li><li id="forgeStep2"><b>3</b><span>${T("Valider","Validate")}</span><small>${total} ${T("tests publics","public tests")}</small></li><li id="forgeStep3"><b>4</b><span>Canary</span><small>${T("Promotion fictive","Simulated promotion")}</small></li></ol>
      <section class="forgeDesk" aria-label="${T("Espace de développement","Development workspace")}">
      <aside class="forgeExplorer"><div class="forgePaneTitle">${I("library",18)} ${T("Dossier du projet","Project files")}</div><nav aria-label="${T("Ouvrir un fichier","Open a file")}"><button type="button" data-forge-file="incident" aria-pressed="true">${I("msg",16)} incident.log</button><button type="button" data-forge-file="contract" aria-pressed="false">${I("book",16)} requirements.md</button><button type="button" data-forge-file="editor" aria-pressed="false">${I("code",16)} ${e(m.file)}</button><button type="button" data-forge-file="tests" aria-pressed="false">${I("check",16)} test_cases.py</button></nav><div class="forgeExplorerBody"><strong>${T("Objectif de livraison","Delivery objective")}</strong><p>${T("Proposer un correctif, conserver le comportement attendu et démontrer la non-régression.","Propose a patch, preserve expected behavior and demonstrate non-regression.")}</p><a class="link" href="#${m.lesson}">${T("Revoir la leçon","Review the lesson")}</a><a class="link" href="#operations/${m.id}">${T("Comprendre l’incident","Understand the incident")}</a></div></aside>
      <div class="forgeWork"><section class="forgePane" data-forge-pane="incident"><div class="forgePaneTitle"><span>incident.log</span><span class="forgeFileLabel">${T("Snapshot fictif","Fictional snapshot")}</span></div><div class="forgePaneBody"><h2>${T("Investigue le signal","Investigate the signal")}</h2><p>${e(m.metric)}</p><pre class="forgeTerminal" tabindex="0"><code>${e(m.symptom)}</code></pre><p>${T("Lance le test de reproduction sur le code initial. Le résultat sera calculé, pas prédéfini dans l’interface.","Run the reproduction test against the original code. The result is computed, not prerecorded in the interface.")}</p><button class="forgePrimary" id="forgeBaseline" type="button">${I("play",17)} ${T("Reproduire le bug","Reproduce the bug")}</button><button class="forgeSecondary" data-open-file="contract" type="button">${T("Lire le contrat","Read requirements")}</button></div></section>
      <section class="forgePane" data-forge-pane="contract" hidden><div class="forgePaneTitle">requirements.md</div><div class="forgePaneBody"><h2>${T("Contrat d’interface","Interface contract")}</h2><p class="forgeContract">${e(m.contract)}</p><h3>${T("Attention en production","Production caveat")}</h3><p><em>${e(m.caveat)}</em></p><button class="forgePrimary" data-open-file="editor" type="button">${I("code",17)} ${T("Modifier le fichier","Edit the file")}</button></div></section>
      <section class="forgePane workshop codeEditor" data-forge-pane="editor" hidden><div class="forgePaneTitle"><span>${e(m.file)}</span><span class="forgeFileLabel">Python</span></div><div class="forgePaneBody"><h2>${T("Écris le correctif","Write the patch")}</h2><p>${e(m.contract)}</p><div class="ide"><div class="pyBar"><b>${e(m.file)}</b><button type="button" id="forgeIndent">${T("Indenter","Indent")}</button></div><div class="pyScroll"><div class="pyLayer"><pre id="pyVisual" aria-hidden="true"><code id="pyTokens"></code></pre><textarea id="pyInput" aria-label="${T("Éditeur Python du projet","Project Python editor")}" spellcheck="false" wrap="off" autocapitalize="off" autocomplete="off" autocorrect="off" maxlength="10000"></textarea></div></div><div class="pyBar forgeEditorActions"><button id="forgeRun" type="button" aria-keyshortcuts="Control+Enter Meta+Enter">${T("Exécuter la reproduction","Run reproduction")}</button><button id="forgeVerify" type="button">${T("Tester le correctif","Test patch")} · ${total}</button><button type="button" id="forgeReset">${T("Réinitialiser","Reset")}</button></div></div>
      <details class="forgeHint"><summary>${T("Indice 1 · isoler le problème","Hint 1 · isolate the problem")}</summary><p>${e(m.hints[0])}</p></details><details class="forgeHint"><summary>${T("Indice 2 · construire le correctif","Hint 2 · build the patch")}</summary><p>${e(m.hints[1])}</p></details><details class="forgeHint forgeSolution"><summary>${T("Afficher la solution de référence","Show reference solution")}</summary><pre><code>${pythonTokens(m.solution)}</code></pre><p>${T("Cette solution est un exemple, pas la seule implémentation possible. Elle doit réussir les mêmes tests que ton code.","This is one example, not the only possible implementation. It must pass the same tests as your code.")}</p><button type="button" id="forgeUseSolution" class="forgeSecondary">${T("Charger la solution dans l’éditeur","Load solution into editor")}</button></details></div></section>
      <section class="forgePane" data-forge-pane="tests" hidden><div class="forgePaneTitle"><span>test_cases.py</span><span class="forgeFileLabel">${T("Lecture seule","Read-only")}</span></div><div class="forgePaneBody"><h2>${T("Inspecte les contrats de test","Inspect test contracts")}</h2><p>${T("Les cas sont publics, en deux ensembles distincts. Le gate exige toutes les assertions. Un retour attendu ne constitue pas une preuve tant que le test ne s’est pas exécuté.","Cases are public in two separate sets. The gate requires every assertion. An expected value is not evidence until the test has executed.")}</p>${m.groups.map((g,i)=>`<details class="forgeHint"><summary>${e(g.name)} · ${g.cases.length}</summary><p>${e(g.detail)}</p><ul class="forgeCaseList">${g.cases.map(c=>`<li><strong>${e(c.name)}</strong><pre><code>${e(m.fn+"("+c.args.map(literal).join(", ")+")")}\n# ${T("Attendu","Expected")}: ${e(literal(c.expected))}</code></pre></li>`).join("")}</ul></details>`).join("")}<button type="button" class="forgePrimary" data-open-file="editor">${T("Retour à l’éditeur","Back to editor")}</button></div></section>
      </div></section>
      <section class="forgeResults" aria-labelledby="forgeResultsTitle"><div class="forgeSectionHead"><div><span class="forgeEyebrow">${I("check",17)} ${T("Preuves d’exécution","Execution evidence")}</span><h2 id="forgeResultsTitle">${T("Résultats du moteur Python","Python engine results")}</h2></div><button class="forgeSecondary" type="button" id="forgeStop" disabled>${T("Arrêter l’exécution","Stop execution")}</button></div><div id="forgeRunStatus" tabindex="-1" role="status" aria-live="polite"></div><div id="forgeResultsBody"></div><div class="forgeResultsActions" hidden><button type="button" class="forgeSecondary" id="forgeResultsEdit">${T("Retour au code","Back to code")}</button><button type="button" class="forgePrimary" id="forgeResultsRelease" hidden>${T("Accéder au canary","Go to canary")}</button></div></section>
      <section class="forgeRelease"><div><span class="forgeEyebrow">${T("Contrôle de release","Release gate")}</span><h2>${T("Tester une release candidate","Test a release candidate")}</h2><p>${T("Le gate ne s’ouvre qu’après une exécution complète réussie de la version exacte de ton code. Le canary rejoue ensuite des entrées distinctes. La promotion et le rollback restent des simulations, sans action réseau.","The gate opens only after a full successful run of your exact code. The canary then replays distinct inputs. Promotion and rollback remain simulations with no network actions.")}</p></div><div class="forgeReleaseBox"><strong id="forgeGate"></strong><p id="forgeGateText"></p><button type="button" class="forgePrimary" id="forgeCanary" disabled>${T("Exécuter le canary","Run canary")} · ${canaryTotal}</button><button type="button" class="forgeSecondary" id="forgeRollback" disabled>${T("Rollback simulé","Simulated rollback")}</button></div></section>
      <section class="forgeDeliver"><div><h2>${T("Livre tes preuves","Deliver your evidence")}</h2><label for="forgeNotes">${T("Qu’est-ce qui a provoqué l’incident, et comment ton correctif le prévient-il ?","What caused the incident, and how does your patch prevent it?")}</label><textarea id="forgeNotes" rows="4" maxlength="4000" placeholder="${T("Cause racine, correction, preuve, limite…","Root cause, fix, evidence, limitation…")}"></textarea><p class="forgeSmall">${T("Brouillons gardés en mémoire jusqu’au rechargement. Seul l’état de complétion est mémorisé sur cet appareil. Ne saisis pas de secrets.","Drafts stay in memory until reload. Only completion status is saved on this device. Do not enter secrets.")}</p></div><div><h3>${T("Reproduire hors d’Atlas","Reproduce outside Atlas")}</h3><p>${T("Télécharge ton code actuel et les tests dans un seul script Python 3 autonome, puis exécute-le dans ton environnement de développement isolé.","Download your current code and tests in one self-contained Python 3 script, then execute it in your own isolated development environment.")}</p><pre><code>python3 atlas-${m.id}.py</code></pre><button type="button" class="forgeSecondary" id="forgeDownload">${I("code",17)} ${T("Télécharger projet Python","Download Python project")}</button><button type="button" class="forgeSecondary" id="forgeReport">${I("book",17)} ${T("Télécharger le débrief","Download debrief")}</button></div></section>
      <details class="forgeSources"><summary>${T("Limites et références techniques","Limitations and technical references")}</summary><p><em>${e(m.caveat)}</em></p><ul>${operation.sources.map(([label,url])=>`<li><a class="link" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a></li>`).join("")}</ul></details>
    </article>`;
    const editor=$("#pyInput"),status=$("#forgeRunStatus"),results=$("#forgeResultsBody");
    editor.value=s.draft;
    $("#forgeNotes").value=s.notes;
    $("#forgeNotes").oninput=ev=>{s.notes=ev.target.value;};
    function selectFile(file,focus=false){
      const wanted=main.querySelector('[data-forge-pane="'+file+'"]');
      if(!wanted)return;
      for(const p of main.querySelectorAll("[data-forge-pane]"))p.hidden=p!==wanted;
      for(const b of main.querySelectorAll("[data-forge-file]"))b.setAttribute("aria-pressed",String(b.dataset.forgeFile===file));
      if(focus)wanted.querySelector("h2")?.focus({preventScroll:true});
    }
    for(const b of main.querySelectorAll("[data-forge-file]"))b.onclick=()=>selectFile(b.dataset.forgeFile);
    for(const b of main.querySelectorAll("[data-open-file]"))b.onclick=()=>{selectFile(b.dataset.openFile);main.querySelector('[data-forge-pane="'+b.dataset.openFile+'"] h2')?.scrollIntoView({block:"nearest",behavior:"instant"});};
    function updatePipeline(){
      const valid=passed(s.validation,gateGroups);
      const flags=[!!s.baseline, s.draft!==m.starter,valid,s.released];
      for(let i=0;i<flags.length;i++){
        const step=$("#forgeStep"+i);step.dataset.done=String(flags[i]);
        step.querySelector("b").textContent=flags[i]?"✓":String(i+1);
      }
      $("#forgeGate").textContent=s.released?T("Promotion simulée validée","Simulated promotion validated"):valid?T("Candidate prête pour le canary","Candidate ready for canary"):T("Gate fermé","Gate closed");
      $("#forgeGate").dataset.state=s.released?"released":valid?"ready":"locked";
      $("#forgeGateText").textContent=s.released?T("Les tests et le canary ont réussi sur ce correctif.","Tests and canary passed for this patch."):valid?T("Tous les tests de recette ont réussi. Lance le second ensemble de données.","All acceptance tests passed. Run the distinct test set."):T("Exécute et réussis les tests du correctif. Une modification invalide les résultats précédents.","Run and pass the patch tests. An edit invalidates previous results.");
      $("#forgeCanary").disabled=busy||!valid||s.released;
      $("#forgeResultsRelease").hidden=!valid||s.released;
      $("#forgeRollback").disabled=busy||!s.released;
      for(const id of ["forgeBaseline","forgeRun","forgeVerify","forgeReset","forgeUseSolution","forgeIndent"])$("#"+id).disabled=busy;
      $("#forgeStop").disabled=!busy;editor.readOnly=busy;
    }
    function show(rows,name){
      const ok=rows.reduce((n,r)=>n+r.cases.filter(c=>c.pass).length,0),all=rows.reduce((n,r)=>n+r.cases.length,0);
      status.textContent=name+" · "+ok+" / "+all+" "+T("tests réussis","tests passed");
      status.dataset.state=ok===all?"passed":"failed";
      $(".forgeResultsActions").hidden=false;
      results.innerHTML=rows.map(r=>`<article class="forgeSuite" data-suite-state="${r.pass?"passed":"failed"}"><div><h3>${e(r.name)}</h3><span class="forgeTestState">${r.pass?"PASS":"FAIL"}</span></div><p>${e(m.groups[r.index].detail)}</p><ul>${r.cases.map(c=>`<li data-test-state="${c.pass?"passed":"failed"}"><strong><span>${c.pass?"✓":"✕"}</span> ${e(c.name)}</strong><div><span>${T("Attendu","Expected")}</span><code>${e(c.expected)}</code></div><div><span>${T("Obtenu","Actual")}</span><code>${e(c.actual||T("Aucune sortie","No output"))}</code></div></li>`).join("")}</ul>${r.status!=="done"||!r.pass?`<details><summary>${T("Sortie brute du moteur","Raw engine output")} · ${e(r.status)}</summary><pre>${e(r.raw||T("Aucune sortie","No output"))}</pre></details>`:""}</article>`).join("");
    }
    function invalidate(){
      s.draft=editor.value;s.validation=null;s.canary=null;s.released=false;s.last=null;
      $("#pyTokens").innerHTML=pythonTokens(editor.value)+"\n";
      status.textContent=T("Code modifié. Relance les tests.","Code changed. Run tests again.");status.dataset.state="idle";results.replaceChildren();$(".forgeResultsActions").hidden=true;
      updatePipeline();
    }
    editor.oninput=invalidate;
    $("#pyTokens").innerHTML=pythonTokens(editor.value)+"\n";
    if(s.last)show(s.last.rows,s.last.label);else {status.textContent=T("Aucune exécution pour ce code. Commence avec la reproduction.","No run for this code. Start with reproduction.");status.dataset.state="idle";}
    $("#forgeIndent").onclick=()=>{if(editor.readOnly||editor.value.length+4>editor.maxLength)return;editor.setRangeText("    ",editor.selectionStart,editor.selectionEnd,"end");invalidate();editor.focus();};
    $("#forgeReset").onclick=()=>{if(window.confirm(T("Remplacer le brouillon par le fichier initial ?","Replace the draft with the original file?"))){editor.value=m.starter;invalidate();editor.focus();}};
    $("#forgeUseSolution").onclick=()=>{if(editor.value!==m.starter&&editor.value!==m.solution&&!window.confirm(T("Remplacer ton brouillon ?","Replace your draft?")))return;editor.value=m.solution;invalidate();editor.focus();};
    function stop(silent=false){
      activeToken++;clearTimeout(timer);worker?.terminate();worker=null;busy=false;cancelActive=null;
      if(!silent){status.textContent=T("Exécution interrompue. Relance le test.","Run stopped. Run the test again.");status.dataset.state="failed";results.replaceChildren();updatePipeline();}
    }
    function launch(kind){
      if(busy)return;
      const indices=kind==="verify"?gateGroups:kind==="canary"?[4]:[0];
      if(kind==="canary"&&!passed(s.validation,gateGroups))return;
      const source=kind==="baseline"?m.starter:editor.value;
      const programs=indices.map(i=>program(m,source,i));
      if(!source.trim()||programs.some(p=>new TextEncoder().encode(p).length>16384)){
        status.textContent=T("Écris un programme plus court (16 Kio maximum, tests compris).","Write a shorter program (16 KiB maximum including tests).");status.dataset.state="failed";return;
      }
      if(kind==="verify"){s.validation=null;s.canary=null;s.released=false;}
      if(kind==="canary"){s.canary=null;s.released=false;}
      results.replaceChildren();$(".forgeResultsActions").hidden=true;busy=true;updatePipeline();status.textContent=T("Chargement de l’interpréteur local…","Loading local interpreter…");status.dataset.state="running";
      const token=++activeToken;
      const fail=message=>{if(token!==activeToken)return;stop(true);status.textContent=message;status.dataset.state="failed";updatePipeline();};
      cancelActive=()=>stop(true);
      try{
        worker=new Worker("./scripts/python-worker.js");
        worker.onerror=()=>fail(T("Interpréteur indisponible. Recharge en ligne.","Interpreter unavailable. Reload online."));
        worker.onmessage=({data})=>{
          if(token!==activeToken)return;
          if(data.status==="started"){clearTimeout(timer);timer=setTimeout(()=>fail(T("Limite de 3 secondes atteinte.","3-second time limit reached.")),3000);status.textContent=T("Python exécute les tests…","Python is running the tests…");return;}
          if(data.status!=="results")return fail(T("Exécution arrêtée : limite de ressources ou moteur indisponible.","Run stopped: resource limit or interpreter unavailable."));
          let rows;try{rows=evaluate(m,indices,data.results);}catch{return fail(T("Réponse du moteur invalide.","Invalid interpreter response."));}
          const label=kind==="baseline"?T("Code initial","Original code"):kind==="verify"?T("Validation complète","Full validation"):kind==="canary"?"Canary":T("Reproduction sur ton code","Reproduction on your patch");
          stop(true);
          if(kind==="baseline")s.baseline=rows;
          if(kind==="verify")s.validation=rows;
          if(kind==="canary"){s.canary=rows;s.released=passed(rows,[4])&&passed(s.validation,gateGroups);if(s.released)record(m);}
          s.last={rows,label};show(rows,label);updatePipeline();status.focus({preventScroll:true});status.scrollIntoView({block:"center",behavior:"instant"});
        };
        timer=setTimeout(()=>fail(T("Chargement trop long. Réessaie en ligne.","Loading timed out. Try online.")),15000);
        worker.postMessage({lang:"python",programs});
      }catch{fail(T("Impossible de lancer le moteur local.","Unable to start local interpreter."));}
    }
    $("#forgeResultsEdit").onclick=()=>{selectFile("editor");editor.focus({preventScroll:true});editor.scrollIntoView({block:"center",behavior:"instant"});};
    $("#forgeResultsRelease").onclick=()=>{$("#forgeCanary").focus({preventScroll:true});$(".forgeRelease").scrollIntoView({block:"center",behavior:"instant"});};
    $("#forgeBaseline").onclick=()=>launch("baseline");
    $("#forgeRun").onclick=()=>launch("run");
    $("#forgeVerify").onclick=()=>launch("verify");
    $("#forgeCanary").onclick=()=>launch("canary");
    $("#forgeStop").onclick=()=>stop(false);
    $("#forgeRollback").onclick=()=>{s.released=false;s.canary=null;status.textContent=T("Rollback de la promotion simulé. Le correctif et les tests restent disponibles.","Simulated promotion rollback. Patch and tests remain available.");status.dataset.state="idle";updatePipeline();};
    editor.onkeydown=ev=>{if((ev.ctrlKey||ev.metaKey)&&ev.key==="Enter"){ev.preventDefault();launch("verify");}};
    $("#forgeDownload").onclick=()=>download("atlas-"+m.id+".py",exportProgram(m,editor.value));
    $("#forgeReport").onclick=()=>download("atlas-"+m.id+"-debrief.md",report(m,s),"text/markdown;charset=utf-8");
    updatePipeline();
    return m.title;
  }
  function stop(){cancelActive?.();cancelActive=null;}
  function view(id){const m=byId(id);return m?project(m):catalogue();}
  return {items,byId,href,view,feature,teaser,search,stop,literal,program,evaluate,passed,exportProgram,count};
})();
