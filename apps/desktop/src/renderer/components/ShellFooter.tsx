/**
 * Thin shell footer: the company/organisation credit line for the main window.
 *
 * Kept visually quieter than the login/settings `BrandFooter` (single row, 10px,
 * muted, no wrapping) so it reads as chrome rather than content. Brand names are
 * proper nouns and are not translated; links open in the system browser.
 */

import type { CSSProperties } from 'react';
import { bridge } from '../bridge.js';

const bar: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 2,
  minHeight: 20,
  padding: '2px 12px',
  borderTop: '1px solid var(--nx-border-soft, #222b34)',
  background: 'var(--nx-surface-alt, #12171c)',
  color: 'var(--nx-text-muted, #6b7784)',
  fontSize: 10,
  lineHeight: 1.4,
  flexShrink: 0,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
};

const link: CSSProperties = {
  color: 'inherit',
  background: 'transparent',
  border: 0,
  padding: '0 2px',
  margin: 0,
  font: 'inherit',
  cursor: 'pointer',
  textDecoration: 'none',
};

const sep: CSSProperties = { opacity: 0.5 };

export function ShellFooter() {
  return (
    <footer aria-label="Nexus credits" style={bar}>
      <span>© 2026</span>
      <button
        type="button"
        style={link}
        title="https://blueaxionlabs.com/"
        onClick={() => void bridge.openExternal('https://blueaxionlabs.com/')}
      >
        Blue Axion Labs
      </button>
      <span aria-hidden style={sep}>
        ,
      </span>
      <button
        type="button"
        style={link}
        title="https://assetsnexus.org"
        onClick={() => void bridge.openExternal('https://assetsnexus.org')}
      >
        AssetsNexus.org
      </button>
    </footer>
  );
}
