import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 const page=await browser.newPage({viewport,isMobile:viewport.width<500,hasTouch:viewport.width<500});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:5173',{waitUntil:'networkidle'});
 console.log('viewport',viewport.width,'landing',await page.locator('.hero__title').textContent(),'canvas',await page.locator('.three-scene canvas').count());
 await page.getByRole('button',{name:/Explore the live demo/i}).click(); await page.waitForTimeout(1400);
 console.log('app',await page.locator('.app-shell').count(),'overflow',await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
 if(viewport.width<500){
  await page.locator('.mobile-menu').click(); await page.waitForTimeout(200); console.log('mobile channel drawer',await page.locator('.channel-sidebar.is-open').count());
  await page.locator('.channel-sidebar__mobile-head button').click();
  await page.locator('.right-toggle').click(); await page.waitForTimeout(200); console.log('mobile right drawer',await page.locator('.right-sidebar.is-open').count());
 } else {
  await page.locator('.composer input').fill('Final test message'); await page.locator('.composer__send').click();
  console.log('message send',await page.locator('.message__body > p').filter({hasText:'Final test message'}).count());
  await page.locator('.app-nav button',{hasText:'Friends'}).click(); console.log('friends page',await page.locator('.friends-view').count());
  await page.locator('.app-nav button',{hasText:'Discover'}).click(); console.log('discover cards',await page.locator('.world-card').count());
 }
 await page.close();
}
console.log('page errors',errors); await browser.close();
