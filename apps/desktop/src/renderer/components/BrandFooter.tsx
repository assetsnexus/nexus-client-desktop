/**
 * Brand footer shared by the login/register screen and Settings.
 *
 * Implements the final branding: Xchange Nexus (whole ANX side), the OmniBot.OS
 * subbrand (inference / agents), and the company/organisation credits:
 *   © 2026 Xchange GmbH · © 2026 Blue Axion Labs LLC · AssetsNexus.org by BAL
 *   (assetsnexus.org + GitHub) · omnibot.ai
 *
 * Links open in the system browser through the preload bridge (a plain `<a>`
 * would navigate the Electron window).
 */

import type { CSSProperties } from 'react';
import { bridge } from '../bridge.js';

type LinkSpec = { label: string; url: string };

const LINKS: LinkSpec[] = [
  { label: '© 2026 Xchange GmbH', url: 'https://xchange.eco/' },
  { label: '© 2026 Blue Axion Labs LLC', url: 'https://blueaxionlabs.com/' },
  { label: 'AssetsNexus.org by BAL', url: 'https://assetsnexus.org' },
  { label: 'GitHub', url: 'https://github.com/assetsnexus' },
  { label: 'omnibot.ai', url: 'https://omnibot.ai' },
];

const wrap: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px 4px',
  padding: '12px 16px',
  fontSize: 11,
  color: 'var(--nx-text-muted, #6b7784)',
};

const link: CSSProperties = {
  color: 'var(--nx-text-muted, #6b7784)',
  background: 'transparent',
  border: 0,
  padding: '0 4px',
  cursor: 'pointer',
  font: 'inherit',
  textDecoration: 'none',
};

const dot: CSSProperties = { opacity: 0.45 };

export function BrandFooter({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <footer
      aria-label="Xchange Nexus credits"
      className={className}
      style={{ ...wrap, ...style }}
    >
      {LINKS.map((item, index) => (
        <span key={item.url} style={{ display: 'inline-flex', alignItems: 'center' }}>
          {index > 0 ? (
            <span aria-hidden style={dot}>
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
    </footer>
  );
}
