import { type StatusMotionMap } from './agent-status-gestures.js';
export type StatusMotionsConfigProps = {
    motions: StatusMotionMap;
    onChange: (next: StatusMotionMap) => void;
};
/**
 * Status-motions editor: which clips rotate while the agent is thinking /
 * writing / etc. Ported from the reference `StatusMotionsConfig`.
 */
export declare function StatusMotionsConfig({ motions, onChange }: StatusMotionsConfigProps): import("react").JSX.Element;
//# sourceMappingURL=StatusMotionsConfig.d.ts.map