# Publishing

## Build

```bash
npm run build
```

This builds `sdk-core` first, then `v2-sdk` (which depends on sdk-core).

## Publish to Armchain GitLab Registry

Ensure `NPM_TOKEN` is set:

```bash
export NPM_TOKEN="<YOUR_NPM_TOKEN>"
```

Publish in dependency order:

```bash
cd sdk-core
npm publish
cd ../v2-sdk
npm publish
```

## Install in ARMswap

In the ARMswap project, add to `.npmrc`:

```
@armchain-ethersv6:registry=http:@armchain:registry=http:```

Then install:

```bash
npm install @armchain/sdk-core @armchain/v2-sdk
```

## Version Bumping

When updating the SDK:

1. Bump version in `sdk-core/package.json` if sdk-core changed
2. Bump version in `v2-sdk/package.json` if v2-sdk changed
3. If sdk-core version changed, update the `@armchain/sdk-core` dependency version in `v2-sdk/package.json` to match
4. Rebuild and republish
