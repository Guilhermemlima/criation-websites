import type { Branding } from '../types';
import { getPreset, type VisualPreset } from './presets';
import { isDark, mix, normalizeHex, readableTextOn, shade, withAlpha } from './color';

/**
 * Converte branding + preset em CSS custom properties.
 *
 * Nenhum componente de seção pode conter cor literal: tudo sai daqui.
 * O prefixo `--k-` evita colisao com os tokens do painel.
 */
export function buildThemeVars(branding: Branding): Record<string, string> {
  const preset: VisualPreset = getPreset(branding.preset);

  const bg = normalizeHex(branding.background);
  const fg = normalizeHex(branding.foreground);
  const primary = normalizeHex(branding.primary);
  const secondary = normalizeHex(branding.secondary);
  const accent = normalizeHex(branding.accent);
  const muted = normalizeHex(branding.muted);

  const dark = isDark(bg);

  return {
    '--k-primary': primary,
    '--k-primary-fg': readableTextOn(primary),
    '--k-primary-soft': mix(bg, primary, dark ? 0.18 : 0.1),
    '--k-primary-hover': dark ? shade(primary, 0.12) : shade(primary, -0.12),

    '--k-secondary': secondary,
    '--k-secondary-fg': readableTextOn(secondary),

    '--k-accent': accent,
    '--k-accent-fg': readableTextOn(accent),
    '--k-accent-soft': mix(bg, accent, dark ? 0.18 : 0.12),

    '--k-bg': bg,
    '--k-fg': fg,
    '--k-surface': mix(bg, fg, preset.surfaceMix),
    '--k-surface-2': mix(bg, fg, preset.surfaceMix * 2),
    '--k-border': mix(bg, fg, preset.borderMix),
    '--k-muted': muted,
    '--k-overlay': withAlpha(dark ? '#000000' : '#0b0b0b', dark ? 0.62 : 0.48),
    '--k-ring': withAlpha(primary, 0.4),

    '--k-radius': preset.radius,
    '--k-radius-lg': preset.radiusLg,
    '--k-radius-btn': preset.radiusBtn,
    '--k-shadow': preset.shadow,
    '--k-shadow-lg': preset.shadowLg,

    '--k-font-heading': preset.fontHeading,
    '--k-font-body': preset.fontBody,
    '--k-heading-weight': preset.headingWeight,
    '--k-heading-tracking': preset.headingTracking,
    '--k-heading-transform': preset.headingTransform,
    '--k-eyebrow-tracking': preset.eyebrowTracking,

    '--k-section-y': preset.sectionY,
    '--k-btn-py': preset.btnPaddingY,
    '--k-btn-px': preset.btnPaddingX,
    '--k-btn-weight': preset.btnWeight,
    '--k-btn-transform': preset.btnTransform,
  };
}

/** Serializa os tokens para uma regra CSS (usada no export). */
export function themeVarsToCss(branding: Branding, selector = ':root'): string {
  const vars = buildThemeVars(branding);
  const body = Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  return `${selector} {\n${body}\n}`;
}

/** Link de Google Fonts correspondente ao preset. */
export function googleFontsHref(branding: Branding): string {
  const preset = getPreset(branding.preset);
  const families = preset.googleFonts.map((f) => `family=${f}`).join('&');
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}
