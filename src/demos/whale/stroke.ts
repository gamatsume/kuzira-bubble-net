import type { WhaleParams } from "./whaleModel";
// Tail propulsion leads speed. Individual timing is independent of frame rate.
export function stroke(p: WhaleParams, seconds: number, i: number) {
  const cycle = seconds * (0.48 - i * 0.035) + i * 2.18;
  const envelope = (t: number) =>
    0.5 +
    0.5 * Math.tanh(2.35 * (Math.sin(t) + 0.24 + 0.14 * Math.sin(t * 0.39)));
  const effort = envelope(cycle);
  p.tailAmp = 0.055 + 0.355 * effort;
  p.speed *= 0.73 + 0.46 * envelope(cycle - 0.57);
}
