/**
 * Thin shell footer: product links on the left, company credit on the right.
 *
 * One 20px muted row so it reads as chrome rather than content. Brand names are
 * proper nouns and are not translated; links open in the system browser.
 */

import type { CSSProperties } from 'react';
import { bridge } from '../bridge.js';

const bar: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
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
};

const left: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 2,
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

const right: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 2,
  flexShrink: 0,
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

const sep: CSSProperties = { opacity: 0.5, padding: '0 1px' };

const LEFT_LINKS: Array<{ label: string; url: string }> = [
  { label: 'Xchange', url: 'https://nexus.xchange.eco' },
  { label: 'OmniBot.ai', url: 'https://omnibot.ai' },
];

const CREDIT_LINKS: Array<{ label: string; url: string }> = [
  { label: 'Blue Axion Labs', url: 'https://blueaxionlabs.com/' },
  { label: 'AssetsNexus.org', url: 'https://assetsnexus.org' },
];

export function ShellFooter() {
  return (
    <footer aria-label="Nexus credits" style={bar}>
      <span style={left}>
        {LEFT_LINKS.map((item, index) => (
          <span key={item.url} style={{ display: 'inline-flex', alignItems: 'center' }}>
            {index > 0 ? (
              <span aria-hidden style={sep}>
                ·
              </span>
            ) : null}
            <button
              type="button"
              style={link}
              title={item.url}
              onClick={() => void bridge.openExternal(item.url)}
            >
              {item.label}
            </button>
          </span>
        ))}
      </span>
      <span style={right}>
        <span>© 2026</span>
        {CREDIT_LINKS.map((item, index) => (
          <span key={item.url} style={{ display: 'inline-flex', alignItems: 'center' }}>
            <span aria-hidden style={sep}>
              {index === 0 ? ', ' : ' · '}
            </span>
            <button
              type="button"
              style={link}
              title={item.url}
              onClick={() => void bridge.openExternal(item.url)}
            >
              {item.label}
            </button>
          </span>
        ))}
      </span>
    </footer>
  );
}
