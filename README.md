# Real estate / construction landing page

Next.js 16 · React 19 · TypeScript · Tailwind v4 · Motion 15 · Embla · Lenis

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

`npm run build` for a production build. It currently builds fully static.

## The one file you edit first

**`src/data/site.ts`** holds every piece of client content — company name, phone,
RERA number, the five sectors, all projects, the process steps, testimonials.
Nothing is hard-coded inside the components. Change the name there and it updates
in the header, footer, metadata and copy at once.

## Images

See **`IMAGE-PROMPTS.md`** — **7 prompts**, down from 21, with exact filenames, ratios
and pixel sizes. The reduction came from changing which sections need photographs, not
from shrinking the design. Grey placeholders sit in `public/images/` so the build runs;
overwrite them as the real ones arrive.

## Section order and why

| # | Section | Job it does | Images |
|---|---------|-------------|--------|
| 1 | Hero | **Placeholder — you are redoing this.** Image slab, floating white facts card, dark stats bar overlapping the bottom. Four animated counters. | 1 |
| 2 | Certifications | RERA / CREDAI chips on a slow marquee. Settles "is this a real firm". | 0 |
| 3 | Sectors | Five verticals as a uniform icon grid beside one shared photo. | 1 |
| 4 | FeaturedProjects | **Slideshow 1.** Three photographed projects; the other two listed as text rows underneath. Drag, arrows, keyboard. No autoplay. | 3 |
| 5 | Legacy | The family story, once they already believe you. Mild parallax, pull-quote on the image. | 1 |
| 6 | Process | Six steps on a rail that fills as you scroll — horizontal on desktop, vertical on mobile. | 0 |
| 7 | WhyUs | Six reasons on cursor-tilt cards. | 0 |
| 8 | Ongoing | Live sites as rows of numbers and progress bars. No photographs at all. | 0 |
| 9 | Testimonials | **Slideshow 2.** Text only, monograms instead of portraits. Autoplay 7s, stops permanently on interaction. | 0 |
| 10 | Contact | Image slab with the form floating on it as a white card, office details underneath. | 1 |

Trust first, sell second.

## Design decisions worth keeping

**Palette** — the page is white `#FFFFFF`. Sections sit on it as rounded slabs in
off-white `#F7F6F2` or near-black `#14130F`, so white always shows at the edges. That
gutter is the whole trick. Exactly one accent, bronze gold `#9C7A35` (`#C7A75F` on
dark), and it only ever appears on the italic half of a headline, an eyebrow, an icon
or a hairline. Nothing else is coloured.

Tokens: `paper`, `shell`, `shell-deep`, `noir`, `noir-soft`, `ink` (`ink-soft` /
`ink-mute`), `on-dark` (`on-dark-mute`), `accent` (`accent-soft`), `line`.

**The signature move** is the two-tone headline: roman first half, italic accent
second half. `<Display lead="Five kinds of building." accent="One standard of work." />`
That one component does more for the page than colour would.

Helpers in `globals.css`: `.slab` (rounded section floating on white), `.eyebrow`
(dot + spaced uppercase), `.chip`, `.lift` / `.lift-strong`.

**Type** — Fraunces for display (warm, old-world, still crafted), Inter for everything
read at length. Base size is **17px**, not 16. Small type is the single most reported
barrier for the 45-65 group.

**Fonts are self-hosted** via `@fontsource-variable/*`, not `next/font/google`. This
site gets opened on patchy mobile data; a third-party font round-trip is the slowest
thing on an otherwise static page.

**Motion is deliberately restrained.** Reveals are a 22px rise over 0.7s. Lenis runs at
lerp 0.085, not the floaty 0.05 agencies use. Magnetic buttons cap at 7px so the target
never runs away from a shaky hand. Card tilt caps at 3.5°. Everything is disabled under
`prefers-reduced-motion`, including Lenis and the custom cursor.

**Nothing important hides behind hover.** Sectors open on click. Hover only ever adds
a tint or a preview, never reveals content that isn't otherwise reachable.

## Custom cursor

Brass dot plus a trailing ring. Any element can drive it:

```tsx
<a data-cursor="view">    // ring expands, shows "View"
<div data-cursor="drag">  // shows "Drag"
<button data-cursor="call">
<div data-cursor="hover"> // expands, no label
```

Only runs on fine pointers, never on touch, never under reduced motion. The native
cursor is hidden only while it's actually active.

## Two gotchas already solved — don't undo them

- **Embla gutter goes on the viewport, not the track.** In `FeaturedProjects.tsx` the
  `pl-6 lg:pl-10` sits on the `overflow-hidden` div that holds the ref. Move it to the
  inner `flex` track and Embla subtracts it from its scroll offset, clipping slide 1.
- **`new Date()` breaks the build.** Next 16 Cache Components rejects unstable values
  during prerender. The footer year goes through `src/components/ui/Year.tsx`
  (`useSyncExternalStore`) with `suppressHydrationWarning` on the parent.
- **Never use motion's `useReducedMotion()` here.** It returns `null` on the server and
  a boolean on the client, so anything branching on it renders two different trees and
  throws React error #418. Use `src/hooks/useMediaQuery.ts` instead — its
  `useSyncExternalStore` server snapshot keeps hydration matched.
- **Don't pass `hidden md:block` to `<MagneticButton>`.** Its base classes include
  `inline-flex`; both land in the same Tailwind layer, so which one wins is down to
  source order. Wrap the button in a div and hide the div.

## Before it goes live

- [ ] Wire the contact form — `onSubmit` in `src/components/sections/Contact.tsx` is a stub
- [ ] Replace `metadataBase` in `src/app/layout.tsx` with the real domain
- [ ] Swap `company.mapsEmbed` in `src/data/site.ts` for the real Google Maps embed URL
- [ ] Add a real favicon and an OG image
- [ ] Replace the 21 placeholder images
