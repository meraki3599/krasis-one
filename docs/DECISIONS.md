# Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-18 | Build in `krasis-one/` subfolder (pending Q1: may move to its own repo) | Repo root is the live krasis.in GitHub Pages site; a Next.js app at root would break it. |
| 2026-12-18 | Supplied wordmark is the logo; only the orb mark is designed | Founder supplied artwork; studio rule is never redraw/retype a logo. Supersedes brief §3.6 wordmark idea. |
| 2026-12-18 | visx over Recharts | Finer control over glass styling, smaller bundles. |
| 2026-12-18 | Radix primitives directly, not shadcn styles | Everything is restyled to glass anyway; avoids template look. |
| 2026-12-18 | next-intl without locale routing | Language is a user setting in the store; instant switch, no URL changes, static build. |
| 2026-12-18 | Demo login "Arrth" for all tenants | Founder demos every tenant; matches brief §7.3. |
| 2026-12-18 | Seeds anchor to the Monday of the current week; deterministic PRNG per tenant | Prototype always looks current; stable screenshots/tests. |
| 2026-12-18 | Headline figures (₹1,42,800 week, ₹38,400 weekend) calibrated in the generator, everything downstream derived | Guarantees identical numbers across Home, Reports, Campaigns, demo. |
| 2026-12-18 | Text tertiary (0.40) restricted to ≥15px non-essential text | 0.40 white on #05060A-class glass fails AA at small sizes. |
| 2026-12-18 | `corner-shape: squircle` with border-radius fallback, not SVG masks | Masks break backdrop-filter; corner-shape degrades cleanly. |
| 2026-12-18 | Product first, no showcase page: `/` → `/app/home`; `/design` deferred | Founder feedback: "has to be an interactive platform like the actual product, not descriptive". The style guide comes back later as a real route only once screens exist. |
| 2026-12-18 | No orb anywhere; agent avatar is the supplied "K one" icon | Founder: "remove that gold ball". Brief v2 also forbids glowing orbs. |
| 2026-12-18 | **Design system → "Gallery OS"** (brief v2 from the Prototype Kit) | Founder supplied the kit + new brief: smoked dark glass windows over public-domain paintings, terracotta accent, dense pro-tool UI, no glows. Supersedes "Dark Liquid Glass" ambient blobs + ember. |
| 2026-12-18 | Wallpapers from The Met Open Access (CC0), 12 paintings, WebP 2560/1440/828 + inline LQIP | Met marks each object `isPublicDomain` with CC0 images: verifiable licence. AVIF skipped (local ImageMagick can't encode it); WebP is within budget (~5 MB for all sizes). Credits in `public/wallpapers/CREDITS.md`. Default: Church, *The Parthenon* (golden, marble temple). |
| 2026-12-18 | Token rename `ember` → `accent` (Krasis Terracotta #F2683C); `accent-text` #F7916C for terracotta text on glass; `accent-ink` for text on solid terracotta | One neutral token name survives future palette changes; terracotta fill fails AA with white text, so primary buttons use dark ink. |
| 2026-12-18 | Desktop = window manager (main window + side windows: activity log, agent graph, new booking); drag, resize, snap to halves/full, minimise to toolbar dock, z-order, persisted | Brief v2 §3.3. Main window fills the work area with CSS until moved, so it server-renders and becomes the full-screen glass screen on phones with the same DOM. |
| 2026-12-18 | Edge refraction is opt-in (`data-refract`), off by default | Brief v2: "subtle — the painting should bend slightly at window edges, nothing more"; full-window displacement costs too much. |
| 2026-12-18 | Glass inside animated wrappers must not use CSS `filter` on the wrapper | A `filter` on an ancestor makes it a backdrop root; the glass inside stops blurring the page. |
| 2026-12-18 | Tailwind default palette removed, but `white`/`black` re-added | `--color-*: initial` also removed white, so `border-white/x` silently fell back to currentColor (bright lines). |
| 2026-12-18 | Unbuilt sections route to an honest placeholder ("arrives in phase N") with a one-tap agent prompt | Every sidebar row navigates; nothing is a dead control. |
