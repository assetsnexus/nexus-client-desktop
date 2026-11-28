/**
 * Renderer hook: the connected region's short display name.
 *
 * Wraps the public `authRegionInfo` bridge call (`anx.region.node.info`). The
 * header shows the human region name (e.g. "Europe West") or slug (e.g.
 * "eu-west") with the full URL on the tooltip, instead of the long host.
 *
 * Best-effort and non-blocking: while loading, or when the region cannot be
 * read, the value is null and the header falls back to the host.
 */

import { useEffect, useState } from 'react';
import type { NexusBridge, RegionNodeInfo } from '../../shared/ipc.js';

function getBridge(): NexusBridge | undefined {
  return typeof window === 'undefined' ? undefined : window.nexus;
}

export function useRegionInfo(): RegionNodeInfo | null {
  const [info, setInfo] = useState<RegionNodeInfo | null>(null);

  useEffect(() => {
    const bridge = getBridge();
    if (typeof bridge?.authRegionInfo !== 'function') return;
    let cancelled = false;
    void bridge
      .authRegionInfo()
      .then((next) => {
        if (!cancelled) setInfo(next);
      })
      .catch(() => {
        /* unknown -> header falls back to the host */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return info;
}
