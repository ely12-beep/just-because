# Tactile "Just Because" Letter Experience

An intimate, keepsake digital letter that opens from a tactile wax-sealed linen envelope into a multi-page heartfelt message for a partner, unfolding smoothly with layered depth as you scroll—complete with a built-in letter studio for personalizing and sharing via link.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> All four product and aesthetic preferences from our clarification step are locked in below and shape every visual and interactive decision in this plan.

- **Recipient & Emotional Tone (Confirmed)**: Written as a warm, affectionate "just because" letter for a partner, with a heartfelt default multi-page message ready out of the box.
- **Stationery Aesthetic (Confirmed)**: Tactile archival linen paper paired with a deep carmine wax seal, warm parchment tones, deckled-inspired hairlines, and classic editorial serif typography.
- **Page Animation Style (Confirmed)**: Scroll-driven unfolding pages with subtle 3D perspective depth (`perspective`, `rotateX`, `translateY`, and layered paper shadow progression) powered by scroll progress.
- **Customization & Sharing (Confirmed)**: Built-in letter editor drawer/modal with live preview and instant shareable URL generation—opening a shared link drops the recipient directly into the sealed envelope state.

---

## 1. Overview & Core Concept

- **What It Does**: Presents a quiet writing-desk stage holding a sealed linen envelope addressed to a partner. Clicking the wax seal breaks the seal, opens the envelope flap, and rises the letter sheets onto a scrollable reading canvas where each page unfolds and settles into focus as the reader scrolls down. A clean editor toggle lets the sender customize the recipient name, date, salutation, multi-page body paragraphs, pull quote, wax seal monogram/color, and sign-off, then copy a self-contained share link.
- **Target Audience & Context**: Designed for partners sending an unprompted, thoughtful note—opened on either desktop or mobile as a calm, distraction-free keepsake moment rather than a noisy greeting card.
- **Key Value**: Transforms plain text affection into a physical-feeling ritual (breaking the seal, reading page by page, keeping a quiet memory) with zero accounts or login friction for the recipient.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Arrival & Sealed Envelope Stage**:
   - The reader arrives on a calm archival linen desk surface showing a single centered focal anchor: a textured cotton-linen envelope addressed in serif type with a stamped wax seal in the center.
   - Subtle unboxed caption beneath invites the reader to click or press Enter on the seal (`Click the wax seal to open`).
2. **Envelope Opening Choreography**:
   - Clicking the wax seal triggers a crisp, tactile sequence (~900ms total): the wax seal gently fractures/fades, the top triangular envelope flap folds open upward in 3D space, and the folded letter sheets glide up out of the pocket before expanding seamlessly into the scrollable multi-page reading view.
   - A clean, quiet top utility bar fades in with three single-line zones: letter title/monogram on the left, subtle page progress indicator (`Page 1 of 4` / thin reading progress line) in the center, and compact actions (`Re-seal` · `Edit Letter` · `Share`) on the right.
3. **Scroll-Driven Unfolding Pages**:
   - As the reader scrolls down, 4 distinct letter sheets (or however many pages the author creates) transition smoothly using scroll-linked transforms (`useScroll` + `useTransform` on each page sheet).
   - Each sheet begins slightly angled along a horizontal crease (`rotateX`, subtle upward fold shadow, gentle scale/opacity ramp) and unfolds flat into crisp reading posture as it enters the center reading zone, creating genuine stacked-paper depth without blocking readability.
   - Pages include thoughtful editorial touches: an opening drop cap on Page 1, a centered serif pull-quote memory/reflection sheet, an intimate closing page with handwritten-style signature block and P.S. note, and quiet archival page numbering (`01 / 04`).
4. **Built-In Letter Editor & Shareable Link**:
   - Clicking `Edit Letter` opens a slide-over Letter Studio panel alongside a live preview (or full overlay on mobile).
   - Authors can customize: Recipient Name, Sender Name, Date/Occasion Kicker, Wax Seal Initial & Wax Shade (Carmine, Forest, Midnight Ink, Antique Gold), Page Contents (add, reorder, or edit pages and pull quotes), and P.S. Note.
   - Clicking `Copy Share Link` encodes the customized letter into a self-contained URL hash and copies it to the clipboard with an inline confirmation state. Authors can also reset to the original sample letter or preview the sealed envelope as the recipient will see it.

### Visual Identity & Theme

- **Aesthetic Direction**: Archival stationery & heirloom editorial—warm, unhurried, and tactile, avoiding neon glow, cartoon hearts, or generic SaaS cards.
- **Color Palette & Mood (60-30-10)**:
  - **60% Neutral Desk & Paper Canvas**: Warm alabaster desk (`#F3EFE6`) and soft cotton-linen sheet (`#FBF9F5`) with subtle organic grain texture.
  - **30% Structural Surfaces**: Warm limestone envelope body (`#EBE4D6`), inner envelope liner (`#E2D9C8`), subtle hairline rules (`#D8D0C1`), and deep charcoal ink (`#1C1917`) / muted stone captions (`#6B6257`).
  - **10% Focal Accent**: Deep Carmine Wax Seal (`#8B2626` with `#6E1B1B` embossed rim) for the seal and primary call-to-action accents, with optional author-selectable wax tints (Forest `#1F4733`, Midnight `#1E2B48`, Bronze `#855A2B`).
- **Typography & Hierarchy**:
  - **Display & Salutations**: `Cormorant Garamond` (Regular 400, Italic, SemiBold 600) for the envelope address, drop caps, page headings, pull quotes, and signature.
  - **Letter Prose & UI Controls**: `Lora` (Regular 400, Italic, Medium 500) at `16px–17px` (`leading-relaxed` 1.8, `max-w-prose` ~65ch measure) for warm, effortless long-form reading, with crisp `12px–13px` unboxed metadata separated by typographic middots (`·`).
- **Interactive Feedback & Motion**:
  - Compositor-only animations (`transform`, `opacity`, `filter`) for smooth 60fps scroll unfolding and envelope flap rotation.
  - Full `prefers-reduced-motion` support: when enabled, envelope opening and page reveals settle via clean opacity cross-fades without 3D rotation.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Self-Contained URL Hash Sharing + Local Draft Persistence**
  - *Chosen Approach*: Encode the customized letter payload (UTF-8 safe Base64URL) directly in the URL hash (`#letter=...`) and persist working drafts in browser `localStorage`.
  - *Why*: Anyone receiving a "just because" link opens the sealed envelope immediately on any device with zero login wall, zero backend latency, and full privacy (hash fragments never leave the browser in HTTP requests).
  - *Alternatives Considered*: Server-side database or cloud storage—rejected because requiring authentication or backend provisioning adds friction for a lightweight personal letter experience.
- **Decision 2: CSS/SVG Tactile Stationery Craft + Motion Scroll Physics**
  - *Chosen Approach*: Build the linen grain overlay, layered 3D CSS envelope flaps, SVG embossed wax seal, and scroll-linked unfolding pages using crisp vector geometry, subtle paper shadows, and `motion` (`useScroll` / `useTransform`).
  - *Why*: Guarantees instantaneous load, razor-sharp rendering at any zoom/DPI, dynamic wax monogram updates in real time when the user edits their initials, and zero broken-asset risk.
  - *Alternatives Considered*: Static raster images of envelopes—rejected because static images cannot dynamically update the recipient's name, wax seal monogram, or custom wax color on the fly.
- **Decision 3: Multi-Sheet Scroll Unfolding Over Paginated Click-Only Carousel**
  - *Chosen Approach*: Render all letter pages in a continuous vertical scroll canvas where each sheet responds continuously to viewport scroll position (unfolding from a creased upper angle into a flat centered sheet, accompanied by a subtle reading progress bar).
  - *Why*: Directly fulfills both the "scrollable just because letter" flow and "scroll-driven unfolding pages with depth", letting the reader move naturally at their own reading pace while feeling each sheet turn and settle.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```
┌────────────────────────────────────────────────────────────────────────┐
│                          URL Hash & LocalStorage                       │
│   (Reads #letter=... on load; saves editor drafts locally)             │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                            Letter State Controller                     │
│   Active Letter Data · View Mode (sealed | opening | reading)          │
│   Editor Open State  · Scroll Progress Tracking                        │
└──────┬────────────────────────────┬─────────────────────────────┬──────┘
       │                            │                             │
       ▼                            ▼                             ▼
┌──────────────┐          ┌────────────────────┐        ┌────────────────┐
│  Top Utility │          │   Envelope Stage   │        │  Letter Studio │
│     Bar      │          │                    │        │ (Editor Drawer)│
│              │          │ • Front/Back Pocket│        │                │
│ • Title/From │          │ • 3D Hinged Flap   │        │ • Live Fields  │
│ • Page Prog. │          │ • Embossed Wax Seal│        │ • Page Manager │
│ • Re-seal /  │          │ • Open Trigger     │        │ • Wax Picker   │
│   Edit/Share │          └─────────┬──────────┘        │ • Copy Link    │
└──────────────┘                    │                   └────────────────┘
                                    │ (Transitions on open)
                                    ▼
                    ┌────────────────────────────────┐
                    │    Scrollable Reading Canvas   │
                    │                                │
                    │  ┌──────────────────────────┐  │
                    │  │  Unfolding Page Sheet 1  │  │ ◄── useScroll +
                    │  └──────────────────────────┘  │     useTransform
                    │  ┌──────────────────────────┐  │     (rotateX, y,
                    │  │  Unfolding Page Sheet 2  │  │      shadow, scale)
                    │  └──────────────────────────┘  │
                    │  ┌──────────────────────────┐  │
                    │  │  Unfolding Page Sheet N  │  │
                    │  │  (Signature & P.S. Note) │  │
                    │  └──────────────────────────┘  │
                    └────────────────────────────────┘
```

### Data Model & State

- **LetterPayload**:
  - `recipientName` (string) — Displayed on the envelope front and Page 1 salutation.
  - `senderName` (string) — Displayed in the closing signature and envelope return line.
  - `dateLabel` (string) — Quiet archival header line (e.g., `December 2026 · Just Because`).
  - `waxInitial` (string, 1–2 characters) — Embossed on the SVG wax seal.
  - `waxTone` (`carmine` | `forest` | `midnight` | `bronze`) — Controls wax seal and accent tint.
  - `salutation` (string) — Opening line on Page 1 (e.g., `My dearest,`).
  - `pages` (Array of `{ id, chapterLabel, heading, body, pullQuote? }`) — Ordered letter sheets, each supporting multi-paragraph prose and an optional centered pull quote.
  - `closingLine` (string) — Warm sign-off phrase (e.g., `Always yours,`).
  - `postscript` (string) — Optional `P.S.` footnote rendered at the bottom of the final sheet.
- **ViewState**:
  - `stage`: `'sealed' | 'opening' | 'reading'` — Controls whether the envelope is closed, animating open, or expanded into the scrollable page stack.
  - `isEditorOpen`: boolean — Toggles the Letter Studio drawer without losing scroll or letter state.

### Interactive Component & State Mapping

- **Envelope Stage**: Clicking or keyboard-activating the wax seal transitions `stage` from `'sealed'` to `'opening'`, animates the 3D top flap (`rotateX(0deg -> -180deg)`) and card extraction, and switches to `'reading'` once complete.
- **Scrollable Reading Canvas**: Uses `useScroll` on the page stack container to drive a slim top reading progress line, while each individual `UnfoldingPage` attaches its own `useScroll({ target, offset })` to map viewport entry (`[0, 0.35]`) to a smooth unfolding crease (`rotateX: 16deg -> 0deg`, `scale: 0.96 -> 1`, `opacity: 0.65 -> 1`) and subtle exit depth.
- **Top Utility Bar**: Remains hidden or ultra-minimal while sealed so the envelope owns the viewport; upon opening, displays `Re-seal` (resets `stage` to `'sealed'` and scrolls to top), `Edit Letter` (opens Letter Studio), and `Share` (copies encoded `#letter=...` link with feedback).
- **Letter Studio Drawer**: Every input mutates the active `LetterPayload` immediately in state and auto-saves to `localStorage`, lets the user add/remove/reorder pages, switch wax seal colors, preview the sealed envelope immediately, or reset to the default partner letter.
