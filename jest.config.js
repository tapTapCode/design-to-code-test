const nextJest = require("next/jest");

const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
  // Ignore macOS AppleDouble copies (._*.js). Do not use "/._" alone — in a regex `.` matches any char and excludes __tests__.
  testPathIgnorePatterns: ["/node_modules/", "/.next/", "[/\\\\]\\.\\_[^/]+\\.js$"],
  collectCoverageFrom: ["lib/**/*.js", "data/**/*.js", "components/**/*.js", "!**/__tests__/**"],
};

module.exports = createJestConfig(customJestConfig);
