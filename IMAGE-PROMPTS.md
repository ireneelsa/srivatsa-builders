# Image pack — 7 images

Down from 21. Not by shrinking the design — by changing which sections need
photographs at all. The sector grid, the live-sites block and the testimonials
now carry icons, numbers and monograms instead.

Generate in ChatGPT / Gemini / Nano Banana, rename exactly as listed, drop into
`public/images/`. The code already points at these names — nothing to wire up.

| File | Ratio | Pixels | Used in |
|---|---|---|---|
| `hero.jpg` | 16:9 | 2400 × 1350 | Hero slab |
| `what-we-build.jpg` | 3:4 | 1200 × 1600 | "Five kinds of building" |
| `about.jpg` | 4:5 | 1400 × 1750 | "One family, three generations" |
| `project-01.jpg` | 5:4 | 1600 × 1280 | Slideshow — hospital |
| `project-02.jpg` | 5:4 | 1600 × 1280 | Slideshow — office tower |
| `project-03.jpg` | 5:4 | 1600 × 1280 | Slideshow — apartments |
| `cta.jpg` | 16:9 | 2400 × 1350 | Closing "Book a visit" slab |

---

## STEP 1 — paste this ONCE at the start of your image session

> You are my photo art director for a South Indian construction company's
> website. The site is white, minimal and understated, with near-black bands
> and a single bronze-gold accent. Every image must sit quietly inside that.
>
> **Look:** photorealistic architectural photography, full-frame camera,
> 24–35mm tilt-shift lens. Verticals perfectly straight, no barrel distortion,
> no fisheye.
>
> **Light:** warm late-afternoon Indian sunlight, roughly 4pm. Soft long
> shadows, slight golden haze. Never flat midday light, never blue-hour,
> never night.
>
> **Colour:** restrained and warm-neutral. Cream limestone, black granite,
> warm grey, teak, aged brass, sand. Low saturation throughout. NO green cast
> anywhere — no sage, no olive, no teal. No neon, no teal-and-orange grade,
> no HDR crunch.
>
> **Composition:** calm and uncluttered, with real negative space. Dark text
> and white cards get laid over several of these, so leave quiet areas. Never
> fill the frame edge to edge with detail.
>
> **Mood:** established, dignified, quietly prosperous. Quiet luxury, not
> flash. NOT futuristic, NOT glassy Dubai-style, NOT a glossy render.
>
> **Realism:** real built environment in Tamil Nadu — coconut palms, neem
> trees, dusty roads, local vehicles, overhead cables where natural. A real
> photograph of a real place, not a 3D visualisation.
>
> **Never include:** readable text, signage with words, company logos,
> watermarks, brand names, or any real identifiable person.
>
> Confirm you understand, then wait for my individual image requests.

---

## 1 · `hero.jpg` — 16:9, 2400 × 1350

> A completed mid-rise building in Coimbatore, Tamil Nadu, photographed from
> the opposite pavement looking slightly up. Cream limestone and polished black
> granite facade, deep recessed balconies throwing hard shadows, slim brass-toned
> window frames. A mature rain tree frames the right edge. Clean swept forecourt,
> low granite boundary wall. Late afternoon sun on the upper floors, base in
> shade. Nobody in frame.
>
> Important: keep the LEFT HALF of the frame relatively plain — sky, a flat
> stretch of facade or open forecourt. Large white headline text sits there, and
> a white card sits over the right third.

## 2 · `what-we-build.jpg` — 3:4 portrait, 1200 × 1600

> A reinforced concrete building under construction in Tamil Nadu, shot from
> ground level looking up along its corner. Four floors of clean grey frame with
> steel props and shuttering between levels, part of the facade already rendered
> in cream plaster. Warm hazy afternoon light raking across it. Tall narrow
> composition. Keep the bottom third simple and darker — a number and caption
> sit over it.

## 3 · `about.jpg` — 4:5 portrait, 1400 × 1750

> Two Indian site engineers in their 40s on an active construction site, white
> hard hats and plain shirts, looking down at a rolled drawing spread over a
> makeshift plywood table. Shot from behind and to one side, so faces are not
> the subject. Behind them a grey concrete frame four floors high with steel
> scaffolding. Stacked cement bags and reinforcement bars mid-ground. Warm dusty
> afternoon light. Documentary and candid, not posed. Leave the lower third
> uncluttered — a pull-quote sits there.

## 4 · `project-01.jpg` — 5:4, 1600 × 1280 — hospital

> The main entrance of a six-floor multi-speciality hospital in India. Wide
> covered porch with tall square columns, ambulance bay to one side, broad ramp
> and steps. Cream stone and black granite facade with horizontal bronze-glazed
> window bands. Shot straight on from across the driveway. Soft warm evening
> light, interior lobby glowing faintly through the glass.

## 5 · `project-02.jpg` — 5:4, 1600 × 1280 — office tower

> A nine-floor Grade-A office tower on a main road in an Indian city. Honed
> black granite base with a double-height glazed lobby, upper floors in
> bronze-tinted glass and warm cream stone, slim brass-coloured shading fins.
> Shot from the opposite footpath with slight motion blur from passing traffic
> in the foreground. Late afternoon, strong directional light.

## 6 · `project-03.jpg` — 5:4, 1600 × 1280 — apartments

> A completed residential apartment tower at dusk, eight floors, warm light in
> some windows. Cream facade with warm stone accent panels and glass balcony
> railings. Shot from the landscaped garden below at an upward angle, with
> silhouetted palm fronds at the frame edge. Deep grey-blue sky just after
> sunset, warm artificial light from the building.

## 7 · `cta.jpg` — 16:9, 2400 × 1350

> Wide aerial view of a construction site at the end of the working day in
> Tamil Nadu. A partially completed concrete structure in the centre, tower
> crane to one side, red earth and tyre tracks around it, coconut palms and low
> tiled-roof houses in the distance. Long shadows, hazy warm light. Shot from
> about 60 metres up. Muted and simple — a heavy dark overlay goes on top of
> this one and a white form card sits over the right side, so avoid fine detail.

---

## STEP 2 — before you drop them in

1. Resize to the pixel sizes in the table. Anything bigger is wasted bytes on
   Indian mobile data.
2. Compress to JPEG quality ~78 (Squoosh, or `sharp`). Target under 250 KB
   each; under 450 KB for `hero.jpg` and `cta.jpg`.
3. Keep the **exact filenames** and put them flat in `public/images/`.
   The paths live in `src/data/site.ts` and the section components.
4. Overwrite the grey placeholders already sitting there.

## Sections that deliberately need no image

- **What we build** — five icons in a uniform grid, one shared photo
- **Under construction now** — percentages, stages and handover dates only
- **In their words** — monograms instead of portraits (AI faces on a
  testimonial are the fastest way to lose a sceptical buyer)
- **Also delivered** — the two unphotographed projects, as text rows
