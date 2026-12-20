import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
});
try {
  const baseURL = process.env.BASE_URL || "http://localhost:3000";
  const page = await browser.newPage({ baseURL });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const goto = async (url) => {
    assert.equal((await page.goto(url)).status(), 200);
    await page.evaluate(() => document.fonts.ready);
  };
  await goto("/catalogo");
  await page.waitForSelector("article");
  const paths = await page
    .locator("article .more")
    .evaluateAll((a) => a.map((x) => x.pathname));
  assert.equal(new Set(paths).size, 7);
  const targets = new Set();
  for (const path of [
    "/",
    "/catalogo",
    "/entregas",
    "/contato",
    "/sobre",
    ...paths,
  ]) {
    await goto(path);
    if (path === "/catalogo") await page.waitForSelector("article");
    assert.match(
      await page.locator("meta[name=robots]").getAttribute("content"),
      /noindex, nofollow/,
    );
    assert.equal(await page.locator("h1").count(), 1);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((a) => a.map((x) => x.getAttribute("href"))))
      targets.add(href);
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 820 });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path + " overflow " + width,
      );
    }
    if (path.startsWith("/produto/")) {
      const url = new URL(
        await page.locator(".detail .btn").getAttribute("data-href"),
      );
      assert.equal(url.pathname, "/5551997219014");
      assert(
        url.searchParams
          .get("text")
          .includes(await page.locator("h1").innerText()),
      );
    }
    console.log(path, "OK");
  }
  for (const href of targets)
    assert.equal((await page.request.get(href)).status(), 200, href);
  console.log(targets.size, "links internos OK");
  assert.match(
    await (await page.request.get("/robots.txt")).text(),
    /Disallow: \//,
  );
  await page.setViewportSize({ width: 320, height: 650 });
  await goto("/");
  await page.locator(".toggle").click();
  await page.keyboard.press("Escape");
  assert(!(await page.locator("#nav").isVisible()));
  await page.locator(".toggle").click();
  await page.locator('#nav a[href="/catalogo"]').click();
  await page.waitForSelector("article");
  await page.locator("input").fill("buque");
  await page.waitForFunction(
    () => document.querySelectorAll("article").length === 4,
  );
  await page.locator("select").first().selectOption("Buquês");
  await page.waitForFunction(
    () => document.querySelectorAll("article").length === 3,
  );
  await page.locator("select").last().selectOption("Dia dos Namorados");
  await page.waitForFunction(
    () => document.querySelectorAll("article").length === 1,
  );
  await page.locator("input").fill("zzz");
  await page.getByText(/Nenhum produto/).waitFor();
  await page.getByText("Limpar filtros").click();
  await page.waitForFunction(() => document.querySelectorAll("article").length === 7);
  assert.equal(await page.locator("article").count(), 7);
  await page.locator("article .more").first().click();
  await page.waitForSelector(".detail");
  let confirmed = false;
  page.once("dialog", async (d) => {
    confirmed = d.type() === "confirm";
    await d.dismiss();
  });
  await page.locator(".detail .btn").click();
  assert(confirmed);
  await goto("/");
  await page.locator(".cats a").last().click();
  await page.getByText(/Ainda não há plantas/).waitFor();
  await goto("/entregas");
  await page.locator("summary").first().click();
  assert(await page.locator("details p").first().isVisible());
  assert.deepEqual(errors, []);
  console.log("Interações OK");
} finally {
  await browser.close();
}
