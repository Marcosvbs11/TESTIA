
const { test, expect } = require("@playwright/test");

test("Login com dados corretos", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("campo-email")
        .fill("aluno@teste.com");

    await page.getByTestId("campo-senha")
        .fill("123456");

    await page.getByTestId("botao-login").click();

    await expect(page.getByTestId("mensagem"))
        .toHaveText("Login realizado com sucesso!");
});

test("Login com senha incorreta", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("campo-email")
        .fill("aluno@teste.com");

    await page.getByTestId("campo-senha")
        .fill("999999");

    await page.getByTestId("botao-login").click();

    await expect(page.getByTestId("mensagem"))
        .toHaveText("E-mail ou senha incorretos!");
});

test("Login com campos vazios", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("botao-login").click();

    await expect(page.getByTestId("mensagem"))
        .toHaveText("Preencha todos os campos!");
});
