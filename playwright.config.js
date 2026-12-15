export default {
    webServer: { command: process.env.DEV ? "npm run dev -- --port 4173" : "npm run build && npm run preview -- --port 4173", port: 4173, reuseExistingServer: false },
    use: {
        baseURL: "http://localhost:4173",
        launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}
    },
    testDir: "tests"
};
