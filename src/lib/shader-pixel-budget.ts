// Reduce the buffer after sustained frame delays; retain the CSS size and effect.
export function createShaderPixelBudget(maxPixels: number, resize: (pixels: number) => void) {
  let previous = 0, elapsed = 0, samples = 0, slow = 0, scale = 1;
  return (now: number) => {
    const delta = previous ? now - previous : 0;
    previous = now;
    if (!delta || delta > 500) {
      elapsed = samples = slow = 0;
      return;
    }
    elapsed += delta;
    samples++;
    if (delta > 50) slow++;
    if (elapsed < 1500 || samples < 8) return;
    if (slow / samples > 0.5 && scale > 0.25) {
      scale = Math.max(0.25, scale * 0.5);
      resize(Math.round(maxPixels * scale));
    }
    elapsed = samples = slow = 0;
  };
}
