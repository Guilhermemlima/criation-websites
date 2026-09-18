import type { Branding } from '@/site/types';
import { hexToRgb, mix, readableTextOn, rgbToHex, shade } from '@/site/theme/color';

/**
 * Extrai as cores predominantes de uma imagem no próprio navegador.
 * Sem dependencia externa: desenha em canvas reduzido e quantiza.
 */
export async function extractColors(source: File | string): Promise<string[]> {
  const url = typeof source === 'string' ? source : URL.createObjectURL(source);
  try {
    const image = await loadImage(url);
    const size = 96;
    const canvas = document.createElement('canvas');
    const ratio = Math.min(size / image.width, size / image.height, 1);
    canvas.width = Math.max(1, Math.round(image.width * ratio));
    canvas.height = Math.max(1, Math.round(image.height * ratio));

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return [];
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const buckets = new Map<string, { count: number; r: number; g: number; b: number }>();

    for (let i = 0; i < data.length; i += 4) {
      const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
      if (a < 200) continue;
      // Descarta fundo branco e preto puro: quase nunca são a cor da marca.
      if (r > 242 && g > 242 && b > 242) continue;
      if (r < 16 && g < 16 && b < 16) continue;

      const key = `${r >> 4}-${g >> 4}-${b >> 4}`;
      const bucket = buckets.get(key);
      if (bucket) {
        bucket.count += 1;
        bucket.r += r;
        bucket.g += g;
        bucket.b += b;
      } else {
        buckets.set(key, { count: 1, r, g, b });
      }
    }

    const sorted = [...buckets.values()]
      .sort((a, b) => b.count - a.count)
      .slice(0, 24)
      .map((bucket) =>
        rgbToHex({
          r: bucket.r / bucket.count,
          g: bucket.g / bucket.count,
          b: bucket.b / bucket.count,
        }),
      );

    return dedupe(sorted).slice(0, 6);
  } catch {
    return [];
  } finally {
    if (typeof source !== 'string') URL.revokeObjectURL(url);
  }
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Falha ao carregar a imagem.'));
    image.src = url;
  });
}

/** Remove cores visualmente proximas entre si. */
function dedupe(colors: string[], threshold = 48): string[] {
  const kept: string[] = [];
  for (const color of colors) {
    const a = hexToRgb(color);
    const tooClose = kept.some((other) => {
      const b = hexToRgb(other);
      const distance = Math.sqrt(
        (a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2,
      );
      return distance < threshold;
    });
    if (!tooClose) kept.push(color);
  }
  return kept;
}

function saturation(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

/**
 * Sugere uma paleta completa a partir das cores extraidas.
 * Mantem a base do preset para o que a logo não informa.
 */
export function paletteFromColors(
  colors: string[],
  base: Omit<Branding, 'preset'>,
): Omit<Branding, 'preset'> {
  if (!colors.length) return base;

  const ranked = [...colors].sort((a, b) => saturation(b) - saturation(a));
  const primary = ranked[0];
  const accent =
    ranked.find((color) => {
      const a = hexToRgb(color);
      const p = hexToRgb(primary);
      const distance = Math.sqrt((a.r - p.r) ** 2 + (a.g - p.g) ** 2 + (a.b - p.b) ** 2);
      return distance > 90;
    }) ?? shade(primary, 0.35);

  const backgroundIsDark = readableTextOn(base.background) === '#ffffff';

  return {
    primary,
    secondary: backgroundIsDark
      ? mix(base.background, primary, 0.18)
      : mix('#ffffff', primary, 0.08),
    accent,
    background: base.background,
    foreground: base.foreground,
    muted: base.muted,
  };
}
