import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test.beforeEach(async({page})=>{
  // No live external services or personal data during verification.
  await page.route('https://**/*',route=>route.abort());
  await page.goto('/index.html');
  await expect(page.locator('#setupDialog')).toBeVisible();
});
test('onboarding persists and dashboard starts empty',async({page})=>{
  await page.locator('#setupName').fill('Example');
  await page.locator('#setupMinutes').fill('90');
  await page.locator('#setupEnd').fill('20:00');
  await page.getByRole('button',{name:'Save preferences'}).click();
  await expect(page.locator('#greeting')).toContainText('Example');
  await expect(page.locator('#totalTasksStat')).toHaveText('0');
  await page.reload();
  await expect(page.locator('#dailyMinutes')).toHaveValue('90');
  await expect(page.locator('#setupDialog')).not.toBeVisible();
});
test('capture, review, save and complete a task',async({page})=>{
  await page.locator('#setupSkip').click();
  await page.locator('#inboxText').fill('Read a chapter\nWrite notes');
  await page.locator('#inboxForm button[type=submit]').click();
  await page.getByRole('button',{name:'Review actions'}).click();
  await page.getByRole('button',{name:'Save selected actions'}).click();
  await expect(page.locator('#totalTasksStat')).toHaveText('2');
  await page.getByRole('button',{name:'Planner',exact:true}).click();
  await page.locator('#allActions').getByRole('button',{name:'Complete',exact:true}).first().click();
  await page.getByRole('button',{name:'Today',exact:true}).click();
  await expect(page.locator('#completedTasksStat')).toHaveText('1');
});
test('accessibility audit of Today and Settings',async({page})=>{
  await page.locator('#setupSkip').click();
  for(const name of ['Today','Settings']){
    await page.getByRole('button',{name,exact:true}).click();
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
  }
});
test('offline reload retains locally stored data',async({page,context})=>{
  await page.locator('#setupSkip').click();
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
  await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#greeting')).toBeVisible();
  await expect(page.locator('#setupDialog')).not.toBeVisible();
  await context.setOffline(false);
});
