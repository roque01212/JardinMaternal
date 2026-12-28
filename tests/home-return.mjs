import assert from "node:assert/strict";

// Usar una página de Playwright con baseURL del servidor local.
export async function checkHomeReturn(page, route) {
  await page.goto(route);
  const toggle = page.locator(".menu-toggle");
  if (await toggle.isVisible()) await toggle.click();
  await page.locator("#site-nav").getByText("Inicio", { exact: true }).click();
  await page.locator("#nosotros").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.wheel(0, 850);
  await page.waitForFunction(() => window.scrollY > 0);
  const outlined = await page.locator("#inicio, .about, #nosotros").evaluateAll(elements =>
    elements.filter(element => {
      const style = getComputedStyle(element);
      return style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
    }).map(element => element.id || element.className)
  );
  assert.deepEqual(outlined, [], "No debe aparecer un marco al volver a Inicio y desplazarse");
}
