/**
 * A minimal React error boundary.
 *
 * Without one, a single throwing child (e.g. a settings panel calling a bridge
 * method an older preload does not expose) unmounts the *entire* tree and the
 * window goes blank. Mount one around each shell view and feature region so a
 * failure stays local: the rest of the app survives and the user sees what broke
 * instead of an empty window.
 */

import { Component, type CSSProperties, type ErrorInfo, type ReactNode } from 'react';

type Props = {
  /** Short label for the region that failed, shown in the fallback. */
  label?: string;
  /** `panel` fills a normal view; `inline` is the compact widget/applet card. */
  variant?: 'panel' | 'inline';
  children: ReactNode;
};

type State = { error: Error | null };

const baseWrap: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: 12,
  background: 'color-mix(in srgb, var(--nx-error, #b91c1c) 8%, var(--nx-surface, #151b22))',
  border: '1px solid color-mix(in srgb, var(--nx-error, #b91c1c) 35%, var(--nx-border, #2a333d))',
  color: 'var(--nx-text, #e8eef4)',
};

const panelWrap: CSSProperties = {
  ...baseWrap,
  gap: 8,
  padding: 18,
  margin: 24,
  fontSize: 13,
  maxWidth: 760,
};

const inlineWrap: CSSProperties = {
  ...baseWrap,
  gap: 6,
  padding: 12,
  fontSize: 12,
  borderRadius: 10,
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Keep the full component stack in the console for debugging; the UI stays terse.
    console.error('[nexus] render failed', this.props.label ?? '', error, info.componentStack);
  }

  render(): ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;
    const inline = this.props.variant === 'inline';
    return (
      <div style={inline ? inlineWrap : panelWrap} role="alert">
        <strong style={{ color: 'var(--nx-error, #b91c1c)' }}>
          {this.props.label ? `${this.props.label} failed to load` : 'This view failed to load'}
        </strong>
        <span style={{ color: 'var(--nx-text-soft, #cbd5e1)' }}>{error.message}</span>
        {inline ? null : (
          <span style={{ color: 'var(--nx-text-muted, #64748b)', fontSize: 12 }}>
            The rest of the app still works. If this appeared after an update, restart the app so the
            main process picks up the new bundle.
          </span>
        )}
        <button
          type="button"
          onClick={() => this.setState({ error: null })}
          style={{
            alignSelf: 'flex-start',
            marginTop: inline ? 0 : 4,
            padding: inline ? '3px 10px' : '6px 12px',
            borderRadius: 8,
            border: '1px solid var(--nx-accent-border, #3f6cb0)',
            background: 'var(--nx-accent, #2f5c9e)',
            color: 'var(--nx-on-accent, #fff)',
            cursor: 'pointer',
            fontSize: inline ? 11 : 12,
            fontWeight: 600,
          }}
        >
          Try again
        </button>
      </div>
    );
  }
}
