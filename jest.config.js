import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files
  dir: "./",
});

// Add any custom config to be passed to Jest
/** @type {import('jest').Config} */
const config = {
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",

    // Specific mappings (your existing ones)
    "^@/components/(.*)$": "<rootDir>/components/$1",
    "^@/data/(.*)$": "<rootDir>/data/$1",
    "^@/store/(.*)$": "<rootDir>/store/$1",

    // ✅ Add this for app/ hooks
    "^@/app/(.*)$": "<rootDir>/app/$1",
  },

  // Test matching for your __test__ folder
  testMatch: [
    "<rootDir>/__tests__/**/*.(test|spec).(ts|tsx|js|jsx)",
    "<rootDir>/__test__/**/*.(test|spec).(ts|tsx|js|jsx)",
  ],
};

export default createJestConfig(config);
