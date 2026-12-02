import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.js';
import { CompanionView } from './components/CompanionView.js';
import { CompanionToolView } from './components/CompanionToolView.js';
import { CanvasWindowView } from './components/CanvasWindowView.js';
import { RemoteControlWindowView } from './components/RemoteControlWindowView.js';
import { ErrorBoundary } from './components/ErrorBoundary.js';
import { parseCompanionHash, parseCompanionToolHash } from '../shared/companion.js';
import { parseCanvasHash } from '../shared/canvas-window.js';
import { parseRemoteControlHash } from '../shared/remote-control-window.js';
import { I18nProvider } from './i18n/index.js';
import { createAssetFetch } from './asset-fetch.js';
import './theme/theme.css';
// The home dashboard renders `ChatHome` outside a `NexusChatApp`, so the chat
// stylesheet must be part of the shell bundle (the Home tab otherwise falls back
// to browser-native styles).
import '@nexus/chat-react/style.css';

// Register the main-process asset fetch for the character kit's avatar/VRM/
// picture cache. The renderer cannot fetch a cross-origin region URL directly
// (CORS), so main fetches it with the app's custom-CA trust. Dynamic import keeps
// the 3D kit out of the main bundle; it resolves the same module instance the
// avatar canvas later imports.
void import('@nexus/character-kit')
  .then(({ setAvatarAssetFetch }) => setAvatarAssetFetch(createAssetFetch()))
  .catch(() => undefined);

// Phase 7a: a companion window loads the same renderer with a `#companion?…`
// hash. Deliverable 3 adds `#companion-tool?…` for the detached context-menu
// tools (one BrowserWindow per agent). Any other hash (or none) is the app shell.
const companionTool = parseCompanionToolHash(window.location.hash);
const companion = companionTool ? null : parseCompanionHash(window.location.hash);
const canvasLaunch = companionTool || companion ? null : parseCanvasHash(window.location.hash);
const remoteControlLaunch =
  companionTool || companion || canvasLaunch ? null : parseRemoteControlHash(window.location.hash);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary label="Nexus">
      <I18nProvider>
        {canvasLaunch ? (
          <CanvasWindowView launch={canvasLaunch} />
        ) : remoteControlLaunch ? (
          <RemoteControlWindowView launch={remoteControlLaunch} />
        ) : companionTool ? (
          <CompanionToolView route={companionTool} />
        ) : companion ? (
          <CompanionView launch={companion} />
        ) : (
          <App />
        )}
      </I18nProvider>
    </ErrorBoundary>
  </StrictMode>,
);
