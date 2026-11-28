/**
 * Tray icon badge compositing (renderer).
 *
 * Linux/Windows tray icons cannot render text natively, so the main process
 * sends the base icon + count to the renderer, which draws a numbered badge on a
 * canvas and hands the PNG back. macOS uses `tray.setTitle` instead (handled in
 * main), so this is a no-op there in practice but harmless.
 */

/** Draw `count` onto the base icon; resolves to a PNG data URL. */
export function compositeTrayBadge(baseIconDataUrl: string, count: number): Promise<string> {
  return new Promise((resolve, reject) => {
    if (typeof Image === 'undefined' || typeof document === 'undefined') {
      resolve(baseIconDataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      try {
        const size = Math.max(img.naturalWidth || 0, img.naturalHeight || 0, 16);
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(baseIconDataUrl);
          return;
        }
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0, size, size);
        if (count > 0) {
          const label = count > 9 ? '9+' : String(count);
          const r = Math.max(5, Math.round(size * 0.34));
          const cx = size - r;
          const cy = size - r;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = '#e5484d';
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = `bold ${Math.round(r * 1.05)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(label, cx, cy + 1);
        }
        resolve(canvas.toDataURL('image/png'));
      } catch (err) {
        reject(err instanceof Error ? err : new Error('tray badge render failed'));
      }
    };
    img.onerror = () => reject(new Error('tray icon load failed'));
    img.src = baseIconDataUrl;
  });
}
