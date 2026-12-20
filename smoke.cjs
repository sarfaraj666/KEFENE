const { chromium } = require("playwright"),
  assert = require("assert");
(async () => {
  const b = await chromium.launch({ channel: "msedge", headless: true }),
    p = await b.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 0.55,
    });
  try {
    p.setDefaultTimeout(6000);
    p.on("pageerror", console.error).on("console", (m) => {
      if (["error", "warning"].includes(m.type()))
        console.log(m.text().slice(0, 180));
    });
    const go = async (path) => {
      await p.goto("http://127.0.0.1:5180" + path, { timeout: 30000 });
      await p.waitForSelector("main");
      await p.waitForTimeout(240);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path,
      );
      console.log(path);
    };
    const shot = async (n) => {
        await p.waitForTimeout(1500);
        await p.screenshot({ path: n + ".jpg" });
      },
      click = (s) => p.locator(s).first().click(),
      btn = (x) =>
        p.getByRole("button", { name: x, exact: true }).first().click();
    await go("/");
    await shot("home");
    await p.waitForSelector('.hero-actions a[href="/shop"]');
    await btn("Dismiss announcement");
    await click('nav a[href="/women"]');
    await p.waitForSelector("article");
    assert.equal(await p.locator("article").count(), 4);
    await btn("Filters");
    await p.selectOption("[name=Category]", "Dresses");
    await btn("Apply filters");
    await p.waitForTimeout(350);
    assert.equal(await p.locator("article").count(), 1);
    await btn("Search");
    await p.fill("dialog input", "Polo");
    await btn("See results");
    await p.waitForTimeout(400);
    assert.equal(await p.locator("article").count(), 1);
    await btn("Save to wishlist");
    await click("article a");
    await btn("Size guide");
    await p.keyboard.press("Escape");
    await p.waitForTimeout(400);
    await btn("Add to bag");
    await p.waitForSelector("[role=alert]");
    await btn("M");
    await btn("Add to bag");
    await click("dialog [aria-label=Increase]");
    await p.reload();
    await btn("Bag");
    await p.waitForSelector("dialog strong");
    assert((await p.innerText("dialog")).includes("9,800"));
    await click('dialog a[href="/checkout"]');
    await btn("Place demo order");
    assert(await p.locator("main input:invalid").count());
    for (let [i, v] of [
      "Demo",
      "demo@example.com",
      "9999999999",
      "Test street",
      "City",
      "State",
      "123456",
    ].entries())
      await p.locator("main input").nth(i).fill(v);
    await btn("Place demo order");
    await p.waitForSelector("text=Demo order confirmed");
    await p.setViewportSize({ width: 390, height: 844 });
    await go("/");
    await shot("phone");
    await btn("Menu");
    await click('dialog a[href="/men"]');
    await p.waitForSelector("article");
    await shot("men");
    await click(".quick");
    await click("dialog .size");
    await click("dialog .btn");
    await click('dialog a[href="/cart"]');
    await btn("Remove");
    await p.waitForSelector("text=Your bag is empty.");
    await p.emulateMedia({ reducedMotion: "reduce" });
    for (let path of [
      "/",
      "/shop",
      "/men",
      "/women",
      "/wishlist",
      "/product/0",
      "/cart",
      "/checkout",
      "/about",
      "/contact",
      "/404",
    ]) {
      await go(path);
      await p.evaluate(async () => {
        for (let img of document.images) img.loading = "eager";
        await Promise.all(Array.from(document.images, (i) => i.decode()));
      });
    }
    await go("/wishlist");
    assert.equal(await p.locator("article").count(), 1);
    await btn("Remove from wishlist");
    await p.waitForSelector("text=Your wishlist is empty.");
    await go("/men");
    await btn("Filters");
    await p.selectOption("[name=Gender]", "");
    await btn("Apply filters");
    await p.waitForTimeout(300);
    assert.equal(await p.locator("article").count(), 20);
    await p.selectOption("main select", "Low");
    await p.waitForTimeout(250);
    assert((await p.locator("article").first().innerText()).includes("Heavy Cotton"));
    await p.fill("footer input", "demo@example.com");
    await click("footer button");
    await p.waitForSelector("footer [role=status]");
    await go("/contact");
    await p.fill("main input[type=email]", "demo@example.com");
    await p.fill('main input[placeholder="Your name"]', "Demo");
    await p.fill("textarea", "Sample message");
    await click("main form button");
    await p.waitForSelector("main [role=status]");
    console.log("PASS");
  } finally {
    await b.close();
  }
})();
