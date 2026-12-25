/**
 * The colour of a picture, for the tile behind it. Read on this device from a
 * small copy drawn on a canvas, once per picture and kept in memory only:
 * nothing is stored or sent.
 */
const SIDE = 24;
const seen = new Map<string, Promise<string>>();

/** The colour most opaque pixels of `rgba` share (to 4 bits a channel), as their mean; "" without any. */
export function dominantColour(rgba: Uint8ClampedArray): string {
  const shades = new Map<number, [number, number, number, number]>();
  for (let i = 0; i + 3 < rgba.length; i += 4) {
    const [r = 0, g = 0, b = 0, a = 0] = rgba.subarray(i, i + 4);
    if (a < 128) continue;
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const [n, R, G, B] = shades.get(key) ?? [0, 0, 0, 0];
    shades.set(key, [n + 1, R + r, G + g, B + b]);
  }
  const [n, r, g, b] = [...shades.values()].reduce((best, shade) => (shade[0] > best[0] ? shade : best), [0, 0, 0, 0]);
  return n ? `rgb(${Math.round(r / n)} ${Math.round(g / n)} ${Math.round(b / n)})` : "";
}

async function read(src: string): Promise<string> {
  try {
    const picture = new Image();
    picture.src = src;
    await picture.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIDE;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return "";
    context.drawImage(picture, 0, 0, SIDE, SIDE);
    return dominantColour(context.getImageData(0, 0, SIDE, SIDE).data);
  } catch {
    // Not a picture: the tile keeps its own colour.
    return "";
  }
}

/** The colour of the picture at `src`, read once; "" without a picture. */
export function toneOf(src: string): Promise<string> {
  if (!src) return Promise.resolve("");
  let tone = seen.get(src);
  if (!tone) seen.set(src, (tone = read(src)));
  return tone;
}
