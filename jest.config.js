const config = {
  globals: {
      // work around: https://github.com/kulshekhar/ts-jest/issues/748#issuecomment-423528659
      'ts-jest': {
          diagnostics: {
          },
          tsconfig: './tsconfig.jest.json'
      }
  },
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: ['/node_modules/', 'dist'],
  modulePathIgnorePatterns: ['/node_modules/', 'dist'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  transformIgnorePatterns: [],
  transform: {
      '\\.m?(j|t)s$': '@sucrase/jest-plugin'
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json', 'mjs'],
  // roots: ['<rootDir>/test'],
  collectCoverage: true,
  collectCoverageFrom: [
    'assets/comm/scripts/comm/GTCommTools.{js,ts}',
    '!assets/**/*.spec.{js,ts}', // 排除測試檔案
  ]
};

module.exports=config;

