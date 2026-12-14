# EVPin Brand Guideline

Single source of truth for visual identity, color tokens, typography, assets, and voice across all EVPin products:
- **EVPin Home** (`evpin-home` — `https://home.evpin.site`)
- **EVPin App & Web Portal** (`evpin` — `webportal`, `android-app`, `ios-app` — `https://evpin.site`)
- **EVPin Admin Console** (`evpin-admin` — `https://admin.evpin.site`)

---

## 1. Brand Identity & Voice

| Attribute | Value |
| --- | --- |
| **Brand Name** | `EVPin` (always capitalized **EVP** + **in**) |
| **Tagline (EN)** | `Find your charge. Drive further.` |
| **Tagline (KM)** | `ស្វែងរកស្ថានីយសាកថ្ម។ បើកបរកាន់តែឆ្ងាយ។` |
| **Category** | Cambodia EV Charging Station Network & Mobility Platform |
| **Tone** | Crisp, operator-neutral, high-contrast, privacy-first, bilingual (English + Khmer) |

---

## 2. Color Palette

### Dark Mode (Signature Flagship Theme)

| Role | Token | Hex / Value | Usage |
| --- | --- | --- | --- |
| **Canvas / Background** | `--black` | `#0a0a0a` | Primary page & app background |
| **Deep Surface** | `--surface-alt` | `#050505` | Sidebar, alternate bands, footer |
| **Card Surface** | `--card-bg` | `#111210` | Cards, panels, modals |
| **Card Hover / Elevated** | `--card-hover` | `#161614` | Hover states, subtle elevated surfaces |
| **Input Surface** | `--input-bg` | `#0b0c0a` | Form inputs, search fields |
| **Primary Accent (Electric Green)** | `--green` | `#1aff8c` | Primary CTAs, active indicators, brand highlights |
| **Primary Accent Dim** | `--green-dim` | `#0db862` | Pressed states, secondary green accents |
| **Text on Primary Accent** | `--green-on-accent` | `#0a0a0a` | High-contrast text/icons on `#1aff8c` buttons |
| **Primary Text** | `--white` | `#f7f5ef` | Warm off-white headings & primary copy |
| **Secondary Text** | `--text-secondary` | `#a3a3a3` | Descriptions, body labels |
| **Muted Text** | `--text-muted` | `#737373` | Captions, placeholders, metadata |
| **Border (Default)** | `--border` | `rgba(255, 255, 255, 0.08)` | Hairline dividers, card borders |
| **Border (Strong)** | `--border-strong` | `rgba(255, 255, 255, 0.16)` | Interactive borders, focus rings |

### Light Mode (Crisp Sage Theme)

| Role | Token | Hex / Value | Usage |
| --- | --- | --- | --- |
| **Canvas / Background** | `--black` | `#f6f8f6` | Soft sage-tinted canvas |
| **Alt Surface** | `--surface-alt` | `#edf2ee` | Secondary bands, muted containers |
| **Card Surface** | `--card-bg` | `#ffffff` | Pure white cards & modals |
| **Card Hover** | `--card-hover` | `#f3f7f4` | Hover states |
| **Input Surface** | `--input-bg` | `#f8faf8` | Form inputs |
| **Primary Accent (EVPin Green)** | `--green` | `#009e52` | Primary CTAs, active states (WCAG AA compliant) |
| **Primary Accent Dim** | `--green-dim` | `#007d40` | Hover/pressed accent states |
| **Text on Primary Accent** | `--green-on-accent` | `#ffffff` | Text/icons on `#009e52` buttons |
| **Primary Text** | `--white` | `#0f1713` | Deep forest-charcoal headings & body |
| **Secondary Text** | `--text-secondary` | `#3f4f47` | Subtitles, body text |
| **Muted Text** | `--text-muted` | `#64746c` | Captions, placeholders |
| **Border (Default)** | `--border` | `rgba(15, 23, 19, 0.09)` | Hairline dividers |
| **Border (Strong)** | `--border-strong` | `rgba(15, 23, 19, 0.18)` | Interactive borders |

### Semantic Status Colors

| Semantic | Dark Mode | Light Mode | Usage |
| --- | --- | --- | --- |
| **Info / AC Charger** | `#3b82f6` | `#2563eb` | AC chargers, informational badges, links |
| **Danger / DC Fast / Alert** | `#ef4444` | `#dc2626` | Errors, destructive actions, high-power DC indicators |
| **Purple / Special** | `#a855f7` | `#7c3aed` | Special tags, manual triggers |
| **Warning / Amber** | `#facc15` | `#ca8a04` | Warnings, pending verification |

---

## 3. Typography

| Role | Font Family | Weights | Usage |
| --- | --- | --- | --- |
| **Logo / Wordmark** | `GN Koharu Iro Sun Ray` | Regular | `EVPIN` text wordmark inside the brand logo (`evpin-logo.png`, `evpin-icon.png`) |
| **Display / Headings** | `Syne` | `700`, `800` | Page titles, hero headlines, KPI values, primary buttons |
| **Body / UI** | `DM Sans` | `300`, `400`, `500`, `600`, `700` | Body copy, tables, controls, labels |
| **Khmer (Bilingual)** | `Kantumruy Pro` | `300`, `400`, `500`, `600`, `700` | All Khmer UI text (`lang="km"`). Always set `letter-spacing: 0` and `line-height: 1.35` on Khmer headings. |

---

## 4. Brand Assets

Canonical icon and logo files are shared across all three repositories:
- **App Icon**: `evpin-icon.png` (square mark)
- **Wordmark / Logo**: `evpin-logo.png`
- **Social / Open Graph Banner**: `evpin-og.png` (`1200×630`)

---

## 5. UI Patterns

- **Scrollbars**: Thin (`8px–10px`), pill-rounded thumb tinted with Electric Green (`rgba(26, 255, 140, 0.28)` dark / `rgba(0, 158, 82, 0.35)` light) brightening on hover.
- **Border Radius**: `10px` buttons/controls, `12px` cards/modals, `999px` pills.
- **PWA / Browser Theme Color**: `#0a0a0a` (dark) / `#f6f8f6` (light), dynamically synced with active theme.
- **Leaflet Maps**: Dark mode uses inverted hue-rotated tiles (`invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%)`) with `#111210` popups and `#1aff8c` accents.

---

## 6. Cross-Repository Mapping

| Repo | Primary Token File | Fonts Loaded |
| --- | --- | --- |
| `evpin-home` | `src/styles.css` | Self-hosted (`GN Koharu Iro Sun Ray`), Google Fonts (`Syne`, `DM Sans`, `Kantumruy Pro`) |
| `evpin-admin` | `src/styles/_theme.scss`, `src/styles/_components.scss`, `src/styles/_layout-enhanced.scss` | Self-hosted (`GN Koharu Iro Sun Ray`), Google Fonts (`Syne`, `DM Sans`, `Kantumruy Pro`) |
| `evpin` (`webportal`, `android-app`, `ios-app`) | `contexts/ThemeContext.tsx`, `contexts/TranslationContext.tsx`, `app/_layout.tsx` | `@expo-google-fonts/syne`, `@expo-google-fonts/dm-sans`, `@expo-google-fonts/kantumruy-pro` |
