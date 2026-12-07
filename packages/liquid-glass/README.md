# @chronochrome/liquid-glass

Map a Chronochrome snapshot to Liquid Glass UI's documented scope variable.
The adapter has no browser, React, or WebGL runtime dependency. Install the
upstream Liquid Glass UI components in the consuming app.

```ts
import { sampleLightHue } from "chronochrome";
import { liquidGlassVars } from "@chronochrome/liquid-glass";

const snapshot = sampleLightHue({ timeZone: "Europe/Moscow", latitude: 55.75 });
const style = liquidGlassVars(snapshot);
```

Apply `style` to the host surface. If a component exposes a `tint` prop,
pass `style["--glass-tint"]` directly for that component. Recompute when
the Chronochrome snapshot changes. Use a scoped surface to leave the colors of
images, charts, and status indicators independent of the accent.

Build the offline HTML showcase from the monorepo root with
`pnpm build && pnpm --filter @chronochrome/liquid-glass-showcase build`.
Open `apps/liquid-glass-showcase/dist/index.html` in a browser.
