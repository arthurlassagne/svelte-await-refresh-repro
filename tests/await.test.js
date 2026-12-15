import { expect, test } from "@playwright/test";

test("{#await query} updates after a remote form submission", async ({ page }) => {
    await page.goto("/1");
    await expect(page.getByTestId("await")).toHaveText(/\d+/);
    const start = Number(await page.getByTestId("await").textContent());

    for (let i = 1; i <= 3; i++) {
        await page.getByTestId("increment").click();
        await expect(page.getByTestId("current")).toHaveText(String(start + i));
        await expect(page.getByTestId("double")).toHaveText(String((start + i) * 2));
        await expect(page.getByTestId("await")).toHaveText(String(start + i));
    }
});
