// Local, deterministic decision exercises. No production/API action is executed.
const Operations = (() => {
  const T = tr, {items} = OperationsData;
  const label = T('Salle des opérations', 'Operations room');
  const key = 'atlas-operations-progress-v1';
  const sessions = new Map();
  const byId = id => items.find(m => m.id === id);
  const href = id => '#operations/' + id;
  const outcome = grade => [T('Risquée','Risky'), T('Incomplète','Incomplete'), T('Défendable','Defensible')][grade];
  const titleOf = route => Learn.title(Learn.keyOf(route));
  function assess(m, answers) {
    if (!m || !Array.isArray(answers) || answers.length > m.stages.length || Array.from(answers).some((v,i)=>!Number.isInteger(v)||!m.stages[i].choices[v])) throw new TypeError('Invalid drill answers');
    const decisions = answers.map((v,i) => ({stage:m.stages[i],choice:m.stages[i].choices[v]}));
    const score = decisions.reduce((sum,{choice})=>sum+choice.grade,0);
    const criticalMisses = decisions.filter(({stage,choice})=>stage.critical&&choice.grade!==2).length;
    const complete = decisions.length === m.stages.length;
    const accepted = complete && criticalMisses===0 && decisions.every(({choice})=>choice.grade>=1) && score>=2*m.stages.length-1;
    return {decisions,score,maximum:2*m.stages.length,criticalMisses,complete,accepted};
  }
  function readProgress() {
    try {
      const raw=JSON.parse(localStorage.getItem(key)||'{}');
      return Object.fromEntries(items.filter(m=>raw?.[m.id]===1||raw?.[m.id]===2).map(m=>[m.id,raw[m.id]]));
    } catch {return {};}
  }
  function record(m,result) {
    if(!result.complete)return;
    try {
      const records=readProgress();
      records[m.id]=Math.max(records[m.id]||0,result.accepted?2:1);
      localStorage.setItem(key,JSON.stringify(records));
    } catch { /* Progress is optional; exercise remains functional. */ }
  }
  function search() {
    return items.map(m=>[m.title,label,'operations/'+m.id,[m.tag,m.brief,m.goal,...m.stages.map(s=>s.title)].join(' ')]);
  }
  function feature() {
    return `<section class="opsFeature" aria-labelledby="opsFeatureTitle"><div class="opsFeatureCopy"><span class="opsEditorial">${T('Mises en situation professionnelles','Professional simulations')}</span><h2 id="opsFeatureTitle">${T('À toi de prendre la décision.','The decision is yours.')}</h2><p>${T('Fuites de données, modèles défaillants, timeouts et saturation GPU. Entre dans la salle des opérations, interprète les preuves et justifie les mesures de production.', 'Data leaks, failing models, timeouts and saturated GPUs. Enter the operations room, interpret the evidence and justify production decisions.')}</p><a class="opsLightButton" href="#operations">${T('Entrer dans la salle des opérations','Enter the operations room')} ${I('arrow',18)}</a></div><div class="opsFeatureVisual" aria-hidden="true"><img src="./assets/illustrations/argos.webp" alt="" width="280" height="280" loading="lazy"></div></section>`;
  }
  function teaser(route) {
    const matching=items.filter(m=>m.links.includes(route));
    if(!matching.length)return '';
    return `<aside class="opsLesson"><div><small>${T('Entraînement à la production','Production practice')}</small><strong>${T('Décide comme en astreinte','Make an on-call decision')}</strong></div><div>${matching.map(m=>`<a href="${href(m.id)}">${e(m.title)} ${I('arrow',17)}</a>`).join('')}</div></aside>`;
  }
  function progressText(v) {return v===2?T('Critères satisfaits','Criteria met'):v===1?T('À consolider','Needs review'):T('À découvrir','Not started');}
  function catalogue() {
    const records=readProgress(), passed=items.filter(m=>records[m.id]===2).length, finished=items.filter(m=>records[m.id]).length;
    main.innerHTML=`<div class="opsPage"><a class="link opsBack" href="#ateliers">${I('back',18)} ${T('Ateliers d’ingénierie','Engineering workshops')}</a><section class="opsHero"><div><span class="opsEditorial">ATLAS · ${T('L’ingénierie en production','Engineering in production')}</span><h1>${label}</h1><p>${T('Le savoir technique devient une décision quand la production est sous pression. Incarne un ingénieur, lis les signaux, fais des arbitrages et défends un plan de reprise.', 'Technical knowledge becomes a decision when production is under pressure. Act as an engineer, read the signals, make trade-offs and defend a recovery plan.')}</p><div class="opsHeroFacts"><span>${I('book',17)} ${items.length} ${T('missions','missions')}</span><span>${I('check',17)} ${items.reduce((a,m)=>a+m.stages.length,0)} ${T('décisions','decisions')}</span><span>${I('lab',17)} ${T('Simulation locale','Local simulation')}</span></div></div><div class="opsFeatureVisual" aria-hidden="true"><img src="./assets/illustrations/argos.webp" alt="" width="280" height="280"></div></section>
    <section class="opsProgress" aria-labelledby="opsProgressTitle"><div><h2 id="opsProgressTitle">${T('Ton entraînement','Your training')}</h2><p>${T('Les critères critiques doivent tous être satisfaits. Tu peux reprendre une mission autant de fois que nécessaire.','Every critical criterion must be met. Replay missions as often as needed.')}</p></div><div><div class="opsProgressInfo"><strong>${passed}/${items.length} ${T('validées','criteria met')}</strong><span>${finished}/${items.length} ${T('terminées','completed')}</span></div><progress value="${passed}" max="${items.length}" aria-label="${T('Missions dont les critères sont satisfaits','Missions meeting criteria')}">${passed}/${items.length}</progress><small>${T('Progression locale sur cet appareil','Local progress on this device')}</small></div></section>
    <div class="forgeTeaser"><span>${I("code",19)}</span><div><strong>${T("Répare maintenant les programmes Python","Now repair the Python programs")}</strong><p>${T("Six projets associés aux incidents.","Six projects related to these incidents.")}</p></div><a class="link" href="#forge">${T("Ouvrir la Forge","Open the Forge")}</a></div><section aria-labelledby="opsMissionTitle"><div class="opsSectionTitle"><h2 id="opsMissionTitle">${T('Les missions','The missions')}</h2><span>${T('Accessibles sans compte Cloud','No cloud account required')}</span></div><div class="opsCards">${items.map(m=>`<article class="opsCard"><div class="opsCardTop"><span class="opsTileIcon">${I(m.icon,23)}</span><span class="opsStatus" data-status="${records[m.id]||0}">${e(progressText(records[m.id]))}</span></div><div class="opsEditorial">${e(m.tag)}</div><h3><a href="${href(m.id)}">${e(m.title)}</a></h3><p>${e(m.goal)}</p><a class="opsCardAction" href="${href(m.id)}">${records[m.id]?T('Revoir la mission','Review mission'):T('Ouvrir la mission','Open mission')} ${I('arrow',18)}</a></article>`).join('')}</div></section><p class="opsDisclaimer"><em>* ${T('Toutes les entreprises, traces et mesures de ces missions sont fictives. Les étapes apportent des preuves fixes et les décisions produisent une appréciation pédagogique, pas une prédiction d’incident. Aucune action réelle ni appel Cloud.','All companies, traces and measures in these missions are fictional. Each stage supplies fixed evidence and choices produce educational feedback, not incident predictions. No real actions or cloud calls.')}</em></p></div>`;
    return label;
  }
  function diagram(m) {
    return `<figure class="opsFlow"><figcaption>${T('Architecture simplifiée · flux logique','Simplified architecture · logical flow')}</figcaption><ol>${m.flow.map((n,i)=>`<li><button type="button" data-ops-node="${i}" aria-pressed="${i===0}" aria-controls="opsFlowNote">${e(n)}</button>${i<m.flow.length-1?`<span class="opsConnector" aria-hidden="true">${I('arrow',17)}</span>`:''}</li>`).join('')}</ol><div id="opsFlowNote" class="opsFlowNote" role="status"><strong>${e(m.flow[0])}</strong><p>${e(m.flowNotes[0])}</p></div><p>${T('Le flux sert à situer les responsabilités. Il ne représente ni une topologie réseau ni les contrôles exhaustifs.','The flow locates responsibilities; it is not a network topology or an exhaustive control map.')}</p></figure>`;
  }
  function report(m,result) {
    if(!result.complete)throw new TypeError('Complete the drill before generating the report');
    return [ '# Atlas · '+m.title, '', T('Simulation fictive, pas un incident réel ni une certification.','Fictional simulation, not a real incident or certification.'), '', `${T('Appréciation','Assessment')}: ${result.score}/${result.maximum} · ${result.accepted?T('Critères satisfaits','Criteria met'):T('À consolider','Needs review')}`, `${T('Contrôles critiques non satisfaits','Unmet critical checks')}: ${result.criticalMisses}`, '', ...result.decisions.flatMap(({stage,choice},i)=>[`## ${i+1}. ${stage.title}`, '', `${T('Décision choisie','Selected decision')}: ${choice.label}`, `${T('Appréciation','Assessment')}: ${outcome(choice.grade)}`, choice.feedback, '', `${T('Décision de référence','Reference decision')}: ${stage.choices.find(c=>c.grade===2).label}`, '', ...stage.evidence.map(([k,v])=>`- ${k}: ${v}`),'']), `## ${T('Actions de suivi proposées','Suggested follow-up actions')}`, ...m.followup.map(p=>'- '+p), '',`## ${T('Sources officielles','Official sources')}`, ...m.sources.map(([name,url])=>`- ${name}: ${url}`),''].join('\n');
  }
  function download(m,result) {
    const url=URL.createObjectURL(new Blob([report(m,result)],{type:'text/markdown;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=`atlas-operations-${m.id}-${EN?'en':'fr'}.md`;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function drill(m) {
    let session=sessions.get(m.id);
    if(!session){session={answers:[],index:0};sessions.set(m.id,session);}
    const reference = `<details class="opsTechnical"><summary>${I('book',18)} ${T('Rappels et sources techniques','Technical notes and sources')} ${I('down',16)}</summary><div><h3>${T('Hypothèses et formules','Assumptions and formulas')}</h3><ul>${m.math.map(p=>`<li>${e(p)}</li>`).join('')}</ul><h3>${T('Reprendre les notions du cours','Revisit course concepts')}</h3><div class="opsRelated">${m.links.map(r=>`<a class="link" href="#${r}">${e(titleOf(r))} ${I('arrow',16)}</a><a class="link" href="${Fieldwork.href(r)}">${T('Atelier associé','Related workshop')} ${I('arrow',16)}</a>`).join('')}</div><h3>${T('Références originales','Original references')}</h3><ul>${m.sources.map(([n,url])=>`<li><a class="source" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(n)} ${I('external',14)}</a></li>`).join('')}</ul></div></details>`;
    main.innerHTML=`<article class="opsPage opsDrill"><nav class="opsBreadcrumb" aria-label="${T('Fil d’Ariane','Breadcrumb')}"><a class="link" href="#operations">${I('back',17)} ${label}</a><span>${e(m.tag)}</span></nav><section class="opsDrillHeader"><div><span class="opsEditorial">${T('Dossier d’exercice fictif','Fictional exercise case')}</span><h1>${e(m.title)}</h1><p>${e(m.brief)}</p><p class="opsGoal"><strong>${T('Objectif','Objective')}</strong> ${e(m.goal)}</p><button type="button" id="opsJump" class="btn soft">${T('Accéder à la décision','Go to the decision')} ${I('down',17)}</button></div><img src="./assets/illustrations/${m.art}.webp" alt="" width="186" height="186"></section>${diagram(m)}${Forge.teaser(m.id)}<div class="opsDesk" id="opsDesk"></div>${reference}<p class="opsDisclaimer"><em>* ${T('Entraînement local. Les conséquences sont des appréciations qualitatives, les chiffres des fixtures fixes. Une bonne décision ne certifie pas la sécurité ou la compétence professionnelle. Les choix en cours restent en mémoire de page ; seul le meilleur état de complétion est enregistré localement.','Local training. Consequences are qualitative assessments; numerical values are fixed fixtures. A good decision does not certify safety or professional capability. Current choices remain in page memory; only best completion status is saved locally.')}</em></p></article>`;
    all('[data-ops-node]',node=>node.addEventListener('click',()=>{const i=Number(node.dataset.opsNode);all('[data-ops-node]',b=>b.setAttribute('aria-pressed',String(b===node)));$('#opsFlowNote').innerHTML=`<strong>${e(m.flow[i])}</strong><p>${e(m.flowNotes[i])}</p>`;}));
    $('#opsJump').addEventListener('click',()=>{ $('#opsStepTitle').focus({preventScroll:true});$('#opsDesk').scrollIntoView({block:'start',behavior:'instant'}); });
    function draw(focus=false) {
      const result=assess(m,session.answers), desk=$('#opsDesk'), at=session.index;
      const stepper=`<ol class="opsStepper" aria-label="${T('Étapes de la mission','Mission stages')}">${m.stages.map((s,i)=>{const answered=i<session.answers.length,active=i===at;return `<li ${active?'aria-current="step"':''} data-complete="${answered}"><span class="opsStepDot">${answered?I('check',16):i+1}</span><span>${e(s.title)}<small>${s.critical?T('Contrôle critique','Critical check'):T('Analyse','Analysis')}</small></span></li>`;}).join('')}</ol>`;
      if(at===m.stages.length) {
        record(m,result);
        desk.innerHTML=`${stepper}<section class="opsReview" aria-labelledby="opsStepTitle"><div class="opsReviewHeader" data-passed="${result.accepted}"><span class="opsEditorial">${T('Debrief · bilan pédagogique','Debrief · educational assessment')}</span><h2 id="opsStepTitle" tabindex="-1">${result.accepted?T('Critères de la simulation satisfaits','Simulation criteria met'):T('Mission à consolider','Mission needs review')}</h2><div class="opsReviewStats"><div><span>${T('Rubrique pédagogique','Educational rubric')}</span><strong>${result.score} / ${result.maximum}</strong></div><div><span>${T('Contrôles critiques non satisfaits','Unmet critical checks')}</span><strong>${result.criticalMisses}</strong></div></div><p>${T('Chaque décision vaut 0, 1 ou 2 selon la qualité de la réponse. Réussite : tous les contrôles critiques défendables, aucune décision risquée et au moins 5/6.','Each decision earns 0, 1 or 2 based on answer quality. Success requires all critical checks to be defensible, no risky choices and at least 5/6.')}</p></div><div class="opsReviewList">${result.decisions.map(({stage,choice},i)=>`<section class="opsReviewRow"><div><span class="opsEditorial">${T('Décision','Decision')} ${i+1} · ${stage.critical?T('Critique','Critical'):T('Analyse','Analysis')}</span><h3>${e(stage.title)}</h3><span class="opsGrade" data-grade="${choice.grade}">${e(outcome(choice.grade))}</span></div><div><p><strong>${T('Ton choix','Your choice')}</strong> ${e(choice.label)}</p><p>${e(choice.feedback)}</p><p><strong>${T('Décision de référence','Reference decision')}</strong> ${e(stage.choices.find(c=>c.grade===2).label)}</p></div></section>`).join('')}</div><section class="opsFollowup"><h3>${T('Plan de suivi à défendre en équipe','Follow-up plan to defend with the team')}</h3><ul>${m.followup.map(p=>`<li>${e(p)}</li>`).join('')}</ul></section><div class="opsActions"><button class="btn" id="opsDownload">${I('result',18)} ${T('Télécharger le debrief (.md)','Download debrief (.md)')}</button><button class="btn soft" id="opsRestart">${I('repeat',18)} ${T('Rejouer','Replay')}</button><a class="link" href="#operations">${T('Toutes les missions','All missions')} ${I('arrow',17)}</a></div></section>`;
        $('#opsDownload').addEventListener('click',()=>download(m,result));
        $('#opsRestart').addEventListener('click',()=>{session.answers=[];session.index=0;draw(true);});
      } else {
        const st=m.stages[at],selected=session.answers[at],locked=Number.isInteger(selected);
        desk.innerHTML=`${stepper}<section class="opsStage" aria-labelledby="opsStepTitle"><div class="opsStageTitle"><span class="opsEditorial">${T('Étape','Stage')} ${at+1} / ${m.stages.length}</span><h2 id="opsStepTitle" tabindex="-1">${e(st.title)}</h2><p>${e(st.brief)}</p></div><div class="opsStageGrid"><section class="opsEvidence" aria-labelledby="opsEvidenceTitle"><div class="opsEvidenceHead"><h3 id="opsEvidenceTitle">${I('chart',18)} ${T('Dossier de preuves','Evidence dossier')}</h3><span>${T('Fixtures','Fixtures')}</span></div><dl>${st.evidence.map(([k,v])=>`<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl><p>${T('Observations fixes de cette étape, indépendantes de tes choix antérieurs.','Fixed observations for this stage, independent of earlier choices.')}</p></section><div class="opsDecision"><form id="opsForm"><fieldset ${locked?'disabled':''}><legend>${e(st.question)}</legend>${st.choices.map((choice,i)=>`<label class="opsChoice"><input type="radio" name="opsChoice" value="${i}" ${selected===i?'checked':''} ${i===0?'required':''}><span><span class="opsChoiceLetter" aria-hidden="true">${String.fromCharCode(65+i)}</span>${e(choice.label)}</span></label>`).join('')}</fieldset>${locked?'':`<button type="submit" class="btn opsCommit" id="opsCommit" disabled>${T('Valider ma décision','Submit my decision')} ${I('arrow',17)}</button>`}</form>${locked?`<div class="opsFeedback" data-grade="${st.choices[selected].grade}" role="status"><strong>${e(outcome(st.choices[selected].grade))}${st.critical&&st.choices[selected].grade!==2?' · '+T('Contrôle critique non satisfait','Critical check unmet'):''}</strong><p>${e(st.choices[selected].feedback)}</p>${st.choices[selected].grade!==2?`<p><strong>${T('Décision de référence','Reference decision')}</strong> ${e(st.choices.find(c=>c.grade===2).label)}</p>`:''}</div><button class="btn opsNext" id="opsNext">${at+1===m.stages.length?T('Voir le debrief','View debrief'):T('Étape suivante','Next stage')} ${I('arrow',17)}</button>`:''}</div></div></section>`;
        if(locked) $('#opsNext').addEventListener('click',()=>{session.index++;draw(true);});
        else {
          const form=$('#opsForm');
          form.addEventListener('change',()=>{$('#opsCommit').disabled=!form.querySelector('input:checked');});
          form.addEventListener('submit',ev=>{ev.preventDefault();if(session.answers.length!==at)return;const checked=form.querySelector('input:checked');if(!checked)return;const answer=Number(checked.value);if(!st.choices[answer])return;session.answers.push(answer);draw();$('#opsNext').focus();});
        }
      }
      if(focus){$('#opsStepTitle').focus({preventScroll:true});$('#opsDesk').scrollIntoView({block:'start',behavior:'instant'});}
      if(!reduced() && desk.animate)desk.animate([{opacity:.72},{opacity:1}],{duration:170,easing:'ease-out'});
    }
    draw();
    return m.title;
  }
  function view(id){const m=byId(id);return m?drill(m):catalogue();}
  return {items,label,href,byId,assess,report,search,feature,teaser,view};
})();
