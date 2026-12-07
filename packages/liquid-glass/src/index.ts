import type { LightHueSnapshot } from "chronochrome";

export type LiquidGlassVars = Readonly<Record<"--glass-tint", string>>;

/** Pass to a surface's style to tint Liquid Glass within that surface. */
export function liquidGlassVars(snapshot: Pick<LightHueSnapshot, "accent">): LiquidGlassVars {
  return { "--glass-tint": snapshot.accent.hex };
}
