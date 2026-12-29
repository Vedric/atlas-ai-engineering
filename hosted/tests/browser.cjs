/* Run against a temporary localhost fixture server. Never points at AWS. */
const {chromium}=require("playwright");
const assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:["--no-sandbox"]});
 try {
  for(const [w,h] of [[320,720],[390,844],[768,1024],[1440,900]]){
   const context=await browser.newContext({viewport:{width:w,height:h},colorScheme:w===390?"dark":"light",reducedMotion:"reduce"});
   const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(String(e)));
   await page.goto(process.env.ATLAS_TEST_ORIGIN);
   await page.getByText("Accès sur invitation").waitFor();
   await page.locator("#invite").fill(process.env["INVITE_"+w]);
   await page.locator("#loginForm button").click();
   await page.locator("#lab").waitFor();
   assert.equal(await page.locator("#tabs button").count(),4);
   await page.getByRole("tab",{name:"main.py"}).click();
   await page.locator("#code").fill("print('synthetic')");
   if(w===320){page.once("dialog",d=>d.accept());await page.locator("#test").click();await page.getByText("Exit code: 0",{exact:false}).waitFor();assert.equal(await page.locator("#output script").count(),0);}
   await page.locator("#lang").click();
   await page.getByText("Your mission").waitFor();
   await page.locator("#theme").click();
   await page.locator("#tutorModel").selectOption("claude");
   await page.locator("#tutorTopic").selectOption("ranking");
   assert.equal(await page.locator("#tutorAsk").isDisabled(),true);
   await page.locator("#tutorConsent").check();
   await page.locator("#tutorAsk").click();
   await page.getByText("claude / ranking / en", {exact:false}).waitFor();
   assert.equal(await page.locator("#tutorOutput script").count(),0);
   assert.equal(await page.locator("#tutorAsk").isDisabled(),true);
   await page.locator("#tutorClear").click();
   assert.equal(await page.locator("#tutorOutput").textContent(),"");
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   assert.equal(overflow,false,"overflow at "+w);
   assert.deepEqual(errors,[]);
   if(w===1440)await page.screenshot({path:process.env.ATLAS_SCREENSHOT,fullPage:true});
   await page.locator("#logout").click();await page.getByText("Invite-only access").waitFor();
   await context.close();
   console.log(w+"px: FR/EN, theme, tabs, editing, authentication, layout OK");
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
