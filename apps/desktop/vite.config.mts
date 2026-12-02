import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** `import.meta.dirname` (Node 20.11+) with a Node 18 fallback. */
const here = import.meta.dirname ?? resolve(fileURLToPath(new URL('.', import.meta.url)));

const repoRoot = resolve(here, '..', '..', '..');
/** The desktop repo root (`anx-desktop-app`), where `vendor/@nexus/*` lives. */
const desktopRoot = resolve(here, '..', '..');
const characterReact = resolve(
  repoRoot,
  'anx-libs/nexus-collaboration-vr/packages/character-react/src/index.ts',
);
const characterKit = resolve(
  repoRoot,
  'anx-libs/nexus-collaboration-vr/packages/character-kit/src/index.ts',
);
const characterKitAssetCache = resolve(
  repoRoot,
  'anx-libs/nexus-collaboration-vr/packages/character-kit/src/asset-cache.ts',
);
const characterKitPresenceMoods = resolve(
  repoRoot,
  'anx-libs/nexus-collaboration-vr/packages/character-kit/src/presence-moods.ts',
);
const clusterSceneReact = resolve(
  repoRoot,
  'anx-libs/nexus-collaboration-vr/packages/cluster-scene-react/src/index.ts',
);
const sceneClient = resolve(repoRoot, 'anx-npm-modules/packages/scene-client/src/index.ts');
/**
 * Headless notification routing shared with the portal and the nexus app. It is
 * consumed from source (like the scene client) so a change to the route catalog
 * does not need a republish to reach the desktop renderer.
 */
const notificationsCore = resolve(
  repoRoot,
  'anx-npm-modules/packages/notifications-core/src/index.ts',
);
/**
 * `@nexus/theme` is the canonical palette. Resolve the sibling SDK source when
 * present (local multi-repo dev), else the vendored build committed under
 * `vendor/@nexus/theme` (a clean clone).
 */
const themeSource = resolve(repoRoot, 'anx-npm-modules/packages/theme/src/index.ts');
// `vendor/@nexus/*` is a workspace of the desktop repo, not of `apps/desktop`.
// Resolving from `__dirname` pointed at `apps/desktop/vendor/...`, which does not
// exist in a clean clone (no sibling `anx-npm-modules`), so the renderer build
// failed with UNLOADABLE_DEPENDENCY.
const themeVendored = resolve(desktopRoot, 'vendor/@nexus/theme/dist/index.js');

/**
 * Renderer build. Mirrors `chat-react/vite.webview.config.ts` aliasing so the
 * VRM / cluster chunks resolve from source instead of published dist.
 *
 * The aliases are only applied when the sibling SDK checkouts exist (local SDK
 * development). A clean clone has no siblings, so it falls back to the vendored
 * `vendor/@nexus/*` dist through normal node_modules resolution.
 */
const alias: Record<string, string> = {};
const addAlias = (key: string, path: string) => {
  if (existsSync(path)) alias[key] = path;
};
addAlias('@nexus/character-react', characterReact);
addAlias('@nexus/character-kit/asset-cache', characterKitAssetCache);
addAlias('@nexus/character-kit/presence-moods', characterKitPresenceMoods);
addAlias('@nexus/character-kit', characterKit);
addAlias('@nexus/cluster-scene-react', clusterSceneReact);
addAlias('@nexus/scene-client', sceneClient);
addAlias('@nexus/notifications-core', notificationsCore);
// Always resolve the theme package (source when the sibling exists, else the
// vendored build) so neither a local multi-repo nor a clean clone needs a
// declared workspace dependency for it.
alias['@nexus/theme'] = existsSync(themeSource) ? themeSource : themeVendored;

export default defineConfig({
  plugins: [react()],
  root: resolve(here, 'src/renderer'),
  base: './',
  resolve: {
    alias,
    dedupe: ['three', 'react', 'react-dom'],
  },
  build: {
    target: 'esnext',
    outDir: resolve(here, 'dist/renderer'),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // React must own a dedicated chunk. Without this Rollup folds the
          // single React copy into whichever manual chunk happens to reference
          // it first (here `cluster-scene`), and because `cluster-scene-react`
          // in turn imports `@nexus/character-react`, the two manual chunks
          // form a cycle: character-voice -> cluster-scene -> character-voice.
          // In the emitted cycle one chunk evaluates while the other is still
          // initialising, so `character-voice` reads React's namespace (its
          // `createContext`) before React is initialised -> undefined -> black
          // screen on boot of the built renderer.
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
          if (id.includes('character-kit') && id.includes('asset-cache')) {
            return 'avatar-asset-cache';
          }
          if (
            id.includes('character-react') ||
            id.includes('character-kit') ||
            id.includes('node_modules/three') ||
            id.includes('@pixiv/three-vrm') ||
            id.includes('three-vrm-lip-sync')
          ) {
            return 'character-voice';
          }
          if (id.includes('cluster-scene-react') || id.includes('scene-client')) {
            return 'cluster-scene';
          }
        },
      },
    },
  },
  server: {
    port: 5280,
    strictPort: true,
  },
});
