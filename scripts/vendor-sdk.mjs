/**
 * Copy an `@nexus/*` package from the sibling `anx-npm-modules` repo into
 * `vendor/@nexus/<name>`.
 *
 * Two modes:
 *
 *  - **Prebuilt** (default): copy the built `dist` and write a runtime-only
 *    `package.json`. This is the established pattern for the older SDK
 *    packages: the desktop app ships their `dist`, it does not build them.
 *
 *  - **Source** (`--source`): copy `src` + a self-contained `tsconfig.json` and
 *    write a `package.json` with a `prepare` script, so `npm install` builds the
 *    package like the desktop app's own `packages/*`. Use this for packages
 *    that are still moving and should not drift from the SDK source.
 *
 *   node scripts/vendor-sdk.mjs payments-core --source
 *   node scripts/vendor-sdk.mjs chat-core
 *
 * After a prebuilt copy, run `node scripts/strip-vendor-maps.mjs`.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const sourceMode = args.includes('--source');
const name = args.find((arg) => !arg.startsWith('--'));
if (!name) {
  console.error('usage: node scripts/vendor-sdk.mjs <package-name> [--source]');
  process.exit(1);
}

const src = resolve(root, '..', 'anx-npm-modules', 'packages', name);
if (!existsSync(join(src, 'package.json'))) {
  console.error(`No package at ${src}`);
  process.exit(1);
}
if (!sourceMode && !existsSync(join(src, 'dist', 'index.d.ts'))) {
  console.error(`No built dist at ${src}/dist — run the package build first.`);
  process.exit(1);
}

const dest = join(root, 'vendor', '@nexus', name);
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });

const pkg = JSON.parse(readFileSync(join(src, 'package.json'), 'utf8'));

if (sourceMode) {
  if (!existsSync(join(src, 'src'))) {
    console.error(`No source at ${src}/src — cannot vendor in source mode.`);
    process.exit(1);
  }
  cpSync(join(src, 'src'), join(dest, 'src'), { recursive: true });
  for (const file of ['README.md', 'CHANGELOG.md']) {
    if (existsSync(join(src, file))) cpSync(join(src, file), join(dest, file));
  }
  // Inline the monorepo base config: the vendored copy must not reach outside
  // the desktop repo.
  writeFileSync(
    join(dest, 'tsconfig.json'),
    `${JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2020',
          module: 'ESNext',
          moduleResolution: 'bundler',
          lib: ['ES2020', 'DOM'],
          strict: true,
          esModuleInterop: true,
          skipLibCheck: true,
          declaration: true,
          sourceMap: true,
          forceConsistentCasingInFileNames: true,
          noUnusedLocals: true,
          noUnusedParameters: true,
          noFallthroughCasesInSwitch: true,
          resolveJsonModule: true,
          isolatedModules: true,
          outDir: 'dist',
          rootDir: 'src',
        },
        include: ['src/**/*'],
      },
      null,
      2,
    )}\n`,
  );
  const manifest = {
    name: pkg.name,
    version: pkg.version,
    description: pkg.description,
    license: pkg.license,
    publishConfig: pkg.publishConfig,
    sideEffects: pkg.sideEffects,
    type: pkg.type,
    main: pkg.main,
    module: pkg.module,
    types: pkg.types,
    exports: pkg.exports,
    files: pkg.files,
    peerDependencies: pkg.peerDependencies,
    scripts: {
      build: 'tsup src/index.ts --format esm,cjs --dts --clean',
      prepare: 'npm run build',
    },
    devDependencies: {
      tsup: '^8.3.5',
      typescript: '^5.6.3',
    },
  };
  writeFileSync(join(dest, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`vendored ${pkg.name}@${pkg.version} (source) -> ${dest}`);
} else {
  cpSync(join(src, 'dist'), join(dest, 'dist'), { recursive: true });
  for (const file of ['README.md', 'CHANGELOG.md']) {
    if (existsSync(join(src, file))) cpSync(join(src, file), join(dest, file));
  }
  const runtime = {
    name: pkg.name,
    version: pkg.version,
    description: pkg.description,
    license: pkg.license,
    publishConfig: pkg.publishConfig,
    sideEffects: pkg.sideEffects,
    type: pkg.type,
    main: pkg.main,
    module: pkg.module,
    types: pkg.types,
    exports: pkg.exports,
    files: pkg.files,
    peerDependencies: pkg.peerDependencies,
  };
  writeFileSync(join(dest, 'package.json'), `${JSON.stringify(runtime, null, 2)}\n`);
  console.log(`vendored ${pkg.name}@${pkg.version} -> ${dest}`);
}
