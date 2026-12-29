"use strict";
const $ = id => document.getElementById(id);
const fr = Object.fromEntries([...document.querySelectorAll("[data-t]")].map(el => [el.dataset.t, el.textContent]));
const en = {
 private:"PRIVATE LAB · ARIADNE",title:"Debug a multi-tenant RAG pipeline.",intro:"Edit a multi-file Python project and, when enabled, run it in a dedicated managed sandbox.",
 login:"Invite-only access",loginHelp:"Enter your single-use code. Your session expires after one hour.",invite:"Invitation code",connect:"Sign in",logout:"Sign out",
 scenario:"SYNTHETIC INCIDENT",mission:"Your mission",problem:"A document from another customer appears in the results. Ranking also changes when a word is repeated.",
 s1:"Filter documents by tenant and permission.",s2:"Calculate a score using unique terms.",s3:"Handle a zero or negative limit.",hint:"A hint",hintText:"Check permissions before ranking. Set intersection prevents double counting.",
 files:"Python files",run:"Run main.py",test:"Run all 24 checks",reset:"Restore file",consent:"Each click sends all four files to AWS only if cloud execution is enabled. Use synthetic data only, with no secrets. Each attempt consumes quota.",
 console:"Console",check:"Check status",clear:"Clear console",notCert:"Checks are learning exercises, not independent certification. Output is never interpreted as HTML.",privateFooter:"Private pilot · synthetic data only",
 assess:"Server assessment",tutorTitle:"AI Tutor",tutorIntro:"Choose a topic for a targeted explanation without sending your code.",
 tutorDisabled:"No model connected. The lab hints are still available.",tutorModel:"Approved model",tutorTopic:"What would you like to understand?",
 tutorConsent:"I agree to send only the synthetic topic and language to the selected model. One request consumes quota.",
 tutorAsk:"Ask for a hint",tutorClear:"Clear",tutorNote:"Generated explanations can be inaccurate. Check them against tests and documentation. No access to your code, files or terminal."
};
let english = false, starter = {}, files = {}, current = "", enabled = false, daily = 0, pending = null, busy = false, uncertain = false;
let statusKey = null, tutorModels = [], tutorDaily = 0, tutorBusy = false, tutorNotice = "", assessment = null;
const topicNames = {access:["Tenant et permissions","Tenant and permissions"],ranking:["Ranking et doublons","Ranking and duplicates"],limit:["Limites et slicing","Limits and slicing"],tests:["Tests et cas limites","Tests and edge cases"]};
const tutorMessages = {waiting:["Demande en cours…","Request in progress…"],failed:["Demande non aboutie. Vérifie le quota ou contacte l’opérateur. Aucune relance automatique.","Request failed. Check quota or contact the operator. No automatic retry."],quota:["Quota atteint, ou une demande est déjà en cours.","Quota reached, or a request is already in progress."]};
const skillNames = {isolation:["Isolation","Isolation"],ranking:["Ranking","Ranking"],limit:["Limite","Limit"],revoke:["Révocation","Revocation"],empty:["Requête vide","Empty query"],priority:["Priorité","Priority"]};
function showAssessment(){
 if(!assessment)return;
 const title=message("Évaluation serveur (pédagogique)","Server assessment (learning only)");
 if(!assessment.valid){$("output").textContent=title+"\n"+message("Sortie invalide. Vérifie ton programme.","Invalid output. Check your program.");return;}
 $("output").textContent=title+"\n"+assessment.passed+"/"+assessment.total+"\n"+Object.entries(assessment.skills).map(([k,v])=>(skillNames[k]||[k,k])[english?1:0]+": "+v.passed+"/"+v.total).join("\n");
}
function refreshTutor(){
 $("tutorForm").hidden=!tutorModels.length;
 $("tutorDisabled").hidden=Boolean(tutorModels.length);
 $("tutorState").textContent=tutorModels.length?message("Quota / jour : ","Daily maximum: ")+tutorDaily:message("Non configuré","Not configured");
 $("tutorAsk").disabled=tutorBusy||!$("tutorConsent").checked;
 $("tutorClear").disabled=tutorBusy;
 for(const el of $("tutorTopic").options) el.textContent=topicNames[el.value][english?1:0];
 if(tutorNotice) $("tutorOutput").textContent=tutorMessages[tutorNotice][english?1:0];
}
function mountTutor(data){
 tutorModels=data.tutor_models||[]; tutorDaily=data.tutor_daily_limit||0;
 $("tutorModel").replaceChildren();
 for(const model of tutorModels){const opt=document.createElement("option");opt.value=model.id;opt.textContent=model.label;$("tutorModel").append(opt);}
 $("tutorConsent").checked=false;tutorNotice="";$("tutorOutput").textContent="";
}

const message = (a,b) => english ? b : a;
const notices = {
 disabled:["Cloud désactivé · édition uniquement","Cloud disabled · editing only"],
 enabled:["Cloud activé · AWS AgentCore","Cloud enabled · AWS AgentCore"],
 idle:["Aucun résultat. Modifie le code puis lance une exécution.","No results. Edit the code, then run it."],
 completed:["Exécution terminée.","Execution finished."],
 failed:["Exécution interrompue. Vérifie le code ou contacte l’opérateur.","Execution failed. Review the code or contact the operator."],
 cleanup_required:["Sessions bloquées. L’opérateur doit vérifier la fermeture du sandbox.","New sessions blocked. Operator must verify sandbox closure."],
 quota:["Quota journalier atteint (UTC).","Daily quota reached (UTC)."],
 busy:["Une autre session est active ou en attente de vérification.","Another session is active or awaiting review."],
 running:["Session en cours.","Session running."],
 reserved:["Tentative enregistrée.","Attempt reserved."],
 reconciled:["Session réconciliée par l’opérateur.","Session reconciled by the operator."],
 network:["Connexion interrompue. Vérifie le statut sans relancer.","Connection interrupted. Check status without rerunning."],
 missing:["Tentative introuvable. Aucune relance automatique.","Attempt not found. No automatic retry."],
 loginError:["Code invalide, expiré ou limite de tentatives atteinte.","Invalid or expired code, or attempt limit reached."]
};
const notice = key => (notices[key] || notices.failed)[english?1:0];
function refresh(){
 $("logout").disabled=busy||tutorBusy;
  document.documentElement.lang=english?"en":"fr";
  $("lang").textContent=english?"FR":"EN";
  document.querySelectorAll("[data-t]").forEach(el => {el.textContent=(english?en:fr)[el.dataset.t];});
  $("cloudStatus").textContent=notice(enabled?"enabled":"disabled");
  $("quota").textContent=message("Maximum / jour : ","Daily maximum: ")+daily;
  $("run").disabled=$("test").disabled=$("assess").disabled=!enabled||busy||uncertain;
  $("check").disabled=!pending||busy;
  if(statusKey && !$("output").dataset.raw) $("output").textContent=notice(statusKey);
  showAssessment();refreshTutor();
}
function display(key, result){
  assessment=result?.assessment||null; statusKey=key; $("resultTag").textContent=key.toUpperCase();
  delete $("output").dataset.raw;
  if(result && typeof result.output==="string"){
    $("output").dataset.raw="1";
    $("output").textContent=result.output+"\n\nExit code: "+result.exit_code;
  } else $("output").textContent=notice(key);
  showAssessment();
}
async function request(path, data){
 const opts=data===undefined?{}:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)};
 const response=await fetch(path,{...opts,cache:"no-store",credentials:"same-origin"});
 if(!response.ok) throw Object.assign(new Error("request"),{status:response.status});
 return response.json();
}
function select(name){
 if(current) files[current]=$("code").value;
 current=name;
 $("code").value=files[name]; $("editorLabel").textContent=name;
 for(const el of $("tabs").children) el.setAttribute("aria-selected",String(el.textContent===name));
}
function mount(data){
 mountTutor(data);starter=data.files; files={...starter}; current=""; enabled=data.enabled; daily=data.daily_limit;
 pending=sessionStorage.getItem("atlas-run-id"); uncertain=Boolean(pending);
 $("tabs").replaceChildren();
 for(const name of Object.keys(files)){
   const tab=document.createElement("button"); tab.type="button";tab.setAttribute("role","tab");tab.textContent=name;tab.onclick=()=>select(name);$("tabs").append(tab);
 }
 select(Object.keys(files)[0]); $("login").hidden=true; $("lab").hidden=false;
 display(pending?"network":"idle"); refresh();
}
function lock(){mountTutor({});display("idle");enabled=false; pending=null;uncertain=false;sessionStorage.removeItem("atlas-run-id");files={};starter={};current="";$("code").value=""; $("lab").hidden=true;$("login").hidden=false;refresh();}
async function restoreSession(){try{mount(await request("/api/session"));}catch{lock();}}
$("loginForm").onsubmit=async ev=>{
 ev.preventDefault(); const input=$("invite");const code=input.value;input.value="";
 try{await request("/api/login",{code});$("loginStatus").textContent="";await restoreSession();}
 catch{$("loginStatus").textContent=notice("loginError");}
};
$("logout").onclick=async()=>{if(busy||tutorBusy)return;try{await request("/api/logout",{});}catch{return;}lock();};
function presentResult(result){
 display(result.status,result);
 uncertain=["reserved","running","cleanup_required"].includes(result.status);
 if(!uncertain) sessionStorage.removeItem("atlas-run-id");
}
async function launch(mode){
 if(busy||!enabled||uncertain)return;
 files[current]=$("code").value;
 if(!confirm(message("Envoyer ces quatre fichiers synthétiques à AWS et consommer une tentative ?","Send these four synthetic files to AWS and consume one attempt?")))return;
 pending=crypto.randomUUID();sessionStorage.setItem("atlas-run-id",pending);uncertain=true;busy=true;display("reserved");refresh();
 try{const result=await request("/api/runs",{id:pending,files:{...files},mode});presentResult(result);}
 catch(e){if(e.status===401){lock();return;}display("network");}
 finally{busy=false;refresh();}
}
$("run").onclick=()=>launch("run"); $("test").onclick=()=>launch("test"); $("assess").onclick=()=>launch("assess");
$("check").onclick=async()=>{
 if(!pending||busy)return;
 busy=true;refresh();
 try{const result=await request("/api/runs/"+pending);presentResult(result);}
 catch(e){if(e.status===401){lock();return;}if(e.status===404){uncertain=false;sessionStorage.removeItem("atlas-run-id");}display(e.status===404?"missing":"network");}
 finally{busy=false;refresh();}
};
$("reset").onclick=()=>{if(current&&confirm(message("Restaurer le fichier actif ?","Restore the active file?"))){files[current]=starter[current];$("code").value=files[current];}};
$("clear").onclick=()=>display("idle");
$("lang").onclick=()=>{english=!english;refresh();};
$("theme").onclick=()=>{const dark=document.documentElement.dataset.theme==="dark";document.documentElement.dataset.theme=dark?"light":"dark";$("theme").textContent=dark?"☾":"☀";};
$("code").onkeydown=e=>{if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();e.target.setRangeText("    ",e.target.selectionStart,e.target.selectionEnd,"end");}};
if(matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.dataset.theme="dark";$("theme").textContent="☀";}
$("tutorConsent").onchange=refreshTutor;
$("tutorClear").onclick=()=>{tutorNotice="";$("tutorOutput").textContent="";};
$("tutorForm").onsubmit=async ev=>{
 ev.preventDefault();if(tutorBusy||!$("tutorConsent").checked||!tutorModels.length)return;
 tutorBusy=true;tutorNotice="waiting";refresh();
 try{
  const result=await request("/api/tutor",{id:crypto.randomUUID(),model:$("tutorModel").value,topic:$("tutorTopic").value,language:english?"en":"fr",consent:true});
  tutorNotice="";$("tutorOutput").textContent=result.answer;
 }catch(e){if(e.status===401){lock();return;}tutorNotice=e.status===429?"quota":"failed";}
 finally{tutorBusy=false;$("tutorConsent").checked=false;refresh();}
};
restoreSession();
