import {chromium} from "@playwright/test";
const browser=await chromium.launch();
const page=await browser.newPage();
const base=process.env.PREVIEW_URL||"http://localhost:3011";
const errors=[];page.on("pageerror",e=>errors.push(e.message));
for(const width of [320,360,390,768,1024,1280,1920]){
 await page.setViewportSize({width,height:850});
 for(const path of ["/","/services","/contact","/locations","/portal","/portal/results","/portal/appointments"]){
  const response=await page.goto(base+path,{waitUntil:"domcontentloaded"});
  if(!response?.ok())throw Error("Page did not load "+path);
  await page.waitForTimeout(350);
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  if(overflow)throw Error("Horizontal overflow at "+width+" "+path);
 }
 console.log(width,"px passed");
}
await page.setViewportSize({width:320,height:850});
await page.goto(base+"/contact");
await page.getByLabel("Full name").fill("Test Visitor");
await page.getByLabel("Email or phone number").fill("test@example.com");
await page.getByLabel("Message",{exact:true}).fill("Question about visit planning.");
await page.getByRole("checkbox").check();
await page.getByRole("button",{name:"Create enquiry summary"}).click();
await page.getByRole("heading",{name:"Enquiry summary"}).waitFor();
await page.getByText("Develop By:").waitFor();
await page.emulateMedia({reducedMotion:"reduce"});
const motion=await page.locator(".developer-credit-text strong").evaluate(e=>getComputedStyle(e).animationName);
if(motion!=="none")throw Error("Credit animation ignores reduced motion");
console.log("Enquiry summary, credit and reduced motion passed. Page errors:",errors);
await browser.close();

