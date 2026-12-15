
const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
    testDir: "./tests",

    use: {
        baseURL: "http://127.0.0.1:4173",
        headless: true,
        eyesConfig: {
            appName: "TestAI - Login",
        },
    },

    projects: [
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
        },
    ],

    reporter: [["list"], ["@applitools/eyes-playwright/reporter"]],

    webServer: {
        command: "npx http-server ./site -p 4173",
        url: "http://127.0.0.1:4173",
        reuseExistingServer: !process.env.CI
    }
});
