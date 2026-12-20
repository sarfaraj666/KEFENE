const { chromium } = require("playwright"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  try {
    await Promise.all(
      [
        [1440, 900],
        [395, 734],
      ].map(async ([width, height]) => {
        const p = await b.newPage({
          viewport: { width, height },
          deviceScaleFactor: width > 700 ? 0.55 : 1,
        });
        p.setDefaultTimeout(5000);
        p.on("pageerror", console.error);
        await p.goto("http://127.0.0.1:5180/runway");
        await p.waitForSelector(".rw-stage");
        await p.waitForTimeout(1100);
        await p.screenshot({ path: "rw" + width + ".jpg" });
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await p.click('[aria-label="Next look"]');
        await p.waitForTimeout(900);
        await p.click(".pin1");
        await p.click("dialog .size");
        await p.click("dialog .btn");
        await p.waitForSelector("dialog .line");
        assert((await p.innerText("dialog")).includes("Pale Wide Jeans"));
        await p.keyboard.press("Escape");
        await p.waitForTimeout(450);
        await p.click('[aria-label="Look 5"]');
        await p.click(".rw-item button");
        await p.click(".rw-shop>.btn");
        await p.waitForSelector("article");
        assert.equal(await p.locator("article").count(), 12);
        await p.waitForTimeout(600);
        await p.screenshot({ path: "shop" + width + ".jpg" });
        await p.goto("http://127.0.0.1:5180/");
        await p.click(".hero-scroll");
        await p.waitForTimeout(1500);
        const box = await p.locator(".rw-stage").boundingBox();
        await p.mouse.move(box.width * 0.65, box.y + box.height * 0.47);
        await p.mouse.down();
        await p.mouse.move(box.width * 0.25, box.y + box.height * 0.47, {
          steps: 14,
        });
        await p.mouse.up();
        await p.waitForTimeout(1000);
        assert.equal(await p.innerText(".rw-list h3"), "Soft Focus");
        console.log(width, "passed");
      }),
    );
  } finally {
    await b.close();
  }
})();
