
const { test, expect } = require("@applitools/eyes-playwright/fixture");

test("Login com dados corretos", async ({ page, eyes }) => {
    await page.goto("/");
    await eyes.check("Tela inicial de login");

    await page.getByTestId("campo-email")
        .fill("aluno@teste.com");

    await page.getByTestId("campo-senha")
        .fill("123456");

    await page.getByTestId("botao-login").click();

    await expect(page.getByTestId("mensagem"))
        .toHaveText("Login realizado com sucesso!");
        await eyes.check("Mensagem de login com sucesso");
});

test("Login com senha incorreta", async ({ page, eyes }) => {
    await page.goto("/");

    await page.getByTestId("campo-email")
        .fill("aluno@teste.com");

    await page.getByTestId("campo-senha")
        .fill("999999");

    await page.getByTestId("botao-login").click();

    await expect(page.getByTestId("mensagem"))
        .toHaveText("E-mail ou senha incorretos!");
        await eyes.check("Mensagem de erro senha incorreta");
});

test("Login com campos vazios", async ({ page, eyes }) => {
    await page.goto("/");

    await page.getByTestId("botao-login").click();

    await expect(page.getByTestId("mensagem"))
        .toHaveText("Preencha todos os campos!");
        await eyes.check("Mensagem de alerta campos vazios");
});
