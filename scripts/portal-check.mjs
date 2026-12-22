import { chromium } from "@playwright/test";
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1280,height:850}});
const errors=[];
page.on("pageerror",e=>errors.push(e.message));
const sections=["","appointments","clinicians","messages","care-plan","records","results","prescriptions","documents","billing","insurance","locations","notifications","profile","settings"];
for(const section of sections){
 const r=await page.goto("http://localhost:3011/portal"+(section?"/"+section:""),{waitUntil:"domcontentloaded",timeout:60000});
 await page.locator(".pw-heading h1").waitFor({timeout:30000});
 console.log(section||"overview",r?.status(),await page.locator(".pw-heading h1").innerText());
}
await page.goto("http://localhost:3011/portal");
await page.getByRole("heading",{name:"Welcome, Alex."}).waitFor();
await page.getByText("Upcoming visit",{exact:true}).waitFor();
await page.screenshot({path:"../../work/portal-desktop.png"});
await page.goto("http://localhost:3011/portal/appointments");
await page.getByRole("button",{name:"New request"}).first().click();
await page.getByLabel("Preferred date").fill("2099-05-12");
await page.getByRole("button",{name:"Save request"}).click();
await page.getByText("Requested",{exact:true}).first().waitFor();
await page.getByRole("navigation",{name:"Portal sections"}).getByRole("link",{name:"Appointments",exact:true}).click();
await page.getByRole("button",{name:"Change request"}).first().click();
await page.getByRole("button",{name:"Close dialog"}).click();
await page.getByRole("button",{name:"Cancel request"}).first().click();
await page.getByRole("button",{name:"Confirm cancellation"}).click();
await page.getByRole("navigation",{name:"Portal sections"}).getByRole("link",{name:"Care messages",exact:true}).click();
await page.getByLabel("Compose a message").fill("Sample follow-up question");
await page.getByRole("button",{name:"Add message"}).click();
await page.getByText("Sample follow-up question",{exact:true}).waitFor();
await page.getByRole("navigation",{name:"Portal sections"}).getByRole("link",{name:"Care plan",exact:true}).click();
await page.getByRole("checkbox").first().check();
await page.getByRole("navigation",{name:"Portal sections"}).getByRole("link",{name:"Documents",exact:true}).click();
await page.getByRole("button",{name:"Add document"}).click();
await page.getByLabel("Document title").fill("Sample test note");
await page.getByRole("dialog").getByLabel("File",{exact:true}).setInputFiles({name:"sample.txt",mimeType:"text/plain",buffer:Buffer.from("Fictional sample note")});
await page.getByRole("button",{name:"Add document",exact:true}).last().click();
await page.getByRole("heading",{name:"Sample test note"}).waitFor();
await page.goto("http://localhost:3011/portal/messages");
await page.getByText("Sample follow-up question",{exact:true}).waitFor();
await page.setViewportSize({width:390,height:844});
await page.goto("http://localhost:3011/portal");
await page.getByText("Upcoming visit",{exact:true}).waitFor();
await page.screenshot({path:"../../work/portal-mobile.png"});
await page.getByRole("button",{name:"Toggle portal navigation"}).click();
await page.getByRole("dialog").getByRole("link",{name:"Profile",exact:true}).click();
await page.getByRole("heading",{name:"Profile",exact:true}).waitFor();
console.log("mobile profile",await page.locator(".pw-heading h1").innerText());
console.log("page errors",errors);
await browser.close();





