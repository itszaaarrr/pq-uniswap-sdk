/** @type {import('jest').Config} */
module.exports = {
  projects: [
    {
      displayName: 'sdk-core',
      rootDir: './sdk-core',
      testEnvironment: 'node',
      transform: {
        '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.json' }],
        '^.+\\.jsx?$': ['babel-jest', { presets: [['@babel/preset-env', { targets: { node: 'current' } }]] }],
      },
      transformIgnorePatterns: [
        'node_modules/(?!(@noble|@armchain-ethersv6)/)',
      ],
    },
    {
      displayName: 'v2-sdk',
      rootDir: './v2-sdk',
      testEnvironment: 'node',
      transform: {
        '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.json' }],
        '^.+\\.jsx?$': ['babel-jest', { presets: [['@babel/preset-env', { targets: { node: 'current' } }]] }],
      },
      transformIgnorePatterns: [
        'node_modules/(?!(@noble|@armchain-ethersv6)/)',
      ],
    },
  ],
}
