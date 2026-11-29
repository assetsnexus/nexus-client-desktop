/**
 * Cross-window live-surface contract (main ↔ windows).
 *
 * A canvas window owns a live draft and registers it here. The main window's
 * chat exposes the mirrored commands as page tools; invoking them is forwarded
 * to the owning canvas window, which applies the change live and answers.
 */
export type SurfaceToolSchema = {
  name: string;
  description?: string;
  parameters?: {
    type?: string;
    properties?: Record<string, unknown>;
    required?: string[];
  };
};

export type SurfaceDescriptor = {
  key: string;
  kind: string;
  label: string;
  tools: SurfaceToolSchema[];
  context?: Record<string, unknown>;
};

export type SurfaceRequest = {
  op: 'apply' | 'save' | 'discard' | 'reload';
  name?: string;
  args?: Record<string, unknown>;
  revisionNo?: number;
};

export type SurfaceRequestEnvelope = SurfaceRequest & { requestId: string };

export type SurfaceResult = {
  ok: boolean;
  data?: unknown;
  error?: string;
};
