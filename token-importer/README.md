# Token Generator

> Create Design Systems Variables and Styles Quickly

Token Generator is a Figma plugin that turns the token bundle exported by the Iroha web app into a ready-to-use Figma library: native color variables, paint styles, typography styles, corner variables, shadow styles, token-driven component sets, and documentation generated from those components. The bundle contains tokens only — no images or SVG snapshots. The plugin reuses the real Button component instances in the documentation.

It is built for the Iroha design-system workflow: define the system once in the web editor, use **Export Figma Tokens**, then generate the matching Figma library in one import.

---

## Figma Community listing

Copy-paste values for the Figma Community publish form.

### Name

```text
Token Generator
```

### Tagline

```text
Create Design Systems Variables and Styles Quickly
```

### Category

Suggested: **Design systems**

Alternative: **Developer tools**

### Tags

```text
design system, design tokens, variables, styles, components, automation, json, figma library
```

### Description — plain text

```text
Token Generator turns an Iroha design system into a complete Figma library in one import. Instead of creating variables, styles, and components by hand, paste the exported token bundle and the plugin builds a structured, token-driven design system on the current Figma page, then generates the Button documentation from the native Button component set.

WHAT YOU GET
- Button documentation generated from native Figma components, not shapes or screenshots
- Color variables and paint styles for every palette token
- Typography text styles with live previews
- Corner radius variables and shadow effect styles
- Tailwind v4 primitives: the full color palette (26 families × 11 shades + white/black) and the spacing scale as variables
- A full shadcn/ui component library: Button, Badge, Input, Textarea, Label, Checkbox, Radio Group, Switch, Select, Card, Alert, Avatar, Table, Progress, Skeleton, Separator, Breadcrumb, Pagination, Tabs, Accordion, Dialog, Sheet, Dropdown Menu, Popover, Hover Card, Tooltip, Toggle, Slider, Scroll Area, and Calendar component sets
- Auto layout components with token colors, radius, padding, and shadows
- Lucide icons (24×24 geometry, round caps, scaled stroke weight) on selects, accordions, checkboxes, dialogs, breadcrumbs, pagination, and calendars
- Text layers bound to typography styles, so token changes flow through the system
- Label text exposed as component properties where supported
- Input, Textarea, and Select expose editable Label/Helper text properties plus "Show label" and "Show helper" visibility toggles

HOW IT WORKS
1. Create or open a design-system project in Iroha.
2. Open the project details page and click "Export Figma Tokens".
3. The website copies the token bundle to the clipboard.
4. Run Token Generator in Figma, paste the bundle or open the .json file.
5. Click Import. The plugin builds the design system and the Button documentation from those tokens on the current page, then closes.

WHO IT IS FOR
Design system designers, product designers, and design engineers who want a consistent Figma library generated from a single source of truth.

GOOD TO KNOW
- The plugin works offline and does not send your data anywhere.
- It writes to the current page and does not delete existing content.
- Missing fonts fall back to Inter so the import can continue.
- The bundle contains tokens only. Documentation is generated inside Figma from the native component library, so no bitmaps or SVG snapshots are needed.
```

### Description — Markdown version

```markdown
Token Generator turns an Iroha design system into a complete Figma library in one import. Instead of creating variables, styles, and components by hand, paste the exported token bundle and the plugin builds a structured, token-driven design system on the current Figma page, then generates the Button documentation from the native Button component set.

## What you get

- Button documentation generated from native Figma components, not shapes or screenshots
- Color variables and paint styles for every palette token
- Typography text styles with live previews
- Corner radius variables and shadow effect styles
- Tailwind v4 primitives: the full color palette (26 families × 11 shades + white/black) and the spacing scale as variables
- A full shadcn/ui component library: Button, Badge, Input, Textarea, Label, Checkbox, Radio Group, Switch, Select, Card, Alert, Avatar, Table, Progress, Skeleton, Separator, Breadcrumb, Pagination, Tabs, Accordion, Dialog, Sheet, Dropdown Menu, Popover, Hover Card, Tooltip, Toggle, Slider, Scroll Area, and Calendar component sets
- Auto layout components with token colors, radius, padding, and shadows
- Lucide icons (24×24 geometry, round caps, scaled stroke weight) on selects, accordions, checkboxes, dialogs, breadcrumbs, pagination, and calendars
- Text layers bound to typography styles, so token changes flow through the system
- Label text exposed as component properties where supported
- Input, Textarea, and Select expose editable Label/Helper text properties plus "Show label" and "Show helper" visibility toggles

## How it works

1. Create or open a design-system project in Iroha.
2. Open the project details page and click **Export Figma Tokens**.
3. The website copies the token bundle to the clipboard.
4. Run Token Generator in Figma, paste the bundle or open the `.json` file.
5. Click **Import**. The plugin builds the documentation and the design system from those tokens on the current page, then closes.

## Who it is for

Design system designers, product designers, and design engineers who want a consistent Figma library generated from a single source of truth.

## Good to know

- The plugin works offline and does not send your data anywhere.
- It writes to the current page and does not delete existing content.
- Missing fonts fall back to Inter so the import can continue.
- The bundle contains tokens only. Documentation is generated inside Figma from the native component library, so no bitmaps or SVG snapshots are needed.
```

---

## Features

- **Native documentation** — component pages are generated inside Figma from the real component instances: text stays text, nested components stay components, and icons stay SVG.
- **One-import setup** — generate tokens, components, and documentation from a single JSON payload.
- **Variables and styles** — creates real Figma variables, paint styles, text styles, and effect styles.
- **Tailwind primitives** — imports the Tailwind v4 color palette and spacing scale as variables, ready to reference from your own components.
- **Token-driven components** — colors, radius, padding, borders, and shadows come from the imported tokens.
- **Typography binding** — component text layers use the generated Figma text styles.
- **Component properties** — editable label text is exposed as component properties where supported.
- **Structured canvas** — the component documentation sits on the left and the native token/component library on the right.
- **One small bundle** — tokens only; paste it, drop it, or open the `.json` file. The plugin generates the documentation.
- **Offline by design** — the manifest declares no network access.

## What gets generated

| Section                    | Output                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| Documentation · Components | Accordion, Alert, Button, and Button Group pages generated from native component instances        |
| Library · Cover            | Project name, description, palette strip, and system summary                                      |
| Library · Typography       | Text styles plus a typography specimen frame                                                      |
| Library · Color Palette    | `Design Tokens` variable collection, paint styles, and palette showcase                           |
| Library · Tailwind Colors  | `Tailwind Colors` variable collection (26 families × 11 shades + white/black) and swatch showcase |
| Library · Tailwind Spacing | `Tailwind Spacing` float variable collection (4px base scale) and bar showcase                    |
| Library · Corner           | `Corner` float variable collection and radius showcase                                            |
| Library · Shadow           | Effect styles and shadow showcase                                                                 |
| Library · Accordion        | Component set for state × content combinations                                                    |
| Library · Alert            | Component set for variant × icon × content × action combinations                                  |
| Library · Alert Dialog     | Open panels for type × media × size × action combinations                                         |
| Library · Button           | Component set for every variant × size combination                                                |
| Library · Badge            | Component set for every badge variant                                                             |
| Components · Forms         | Input, Textarea, Label, Checkbox, Radio Group, Switch, and Select                                 |
| Components · Display       | Card, Avatar, Table, Progress, Skeleton, and Separator                                             |
| Components · Navigation    | Breadcrumb, Pagination, and Tabs                                                                  |
| Components · Overlays      | Dialog, Sheet, Dropdown Menu, Popover, Hover Card, and Tooltip                                    |
| Components · Interactive   | Toggle, Slider, Scroll Area, and Calendar                                                         |

Component sets are generated from the imported tokens; components adapt to the design radius, typography, and shadow configuration.

> The Button documentation reuses native Figma component instances. No screenshots or bitmaps are embedded in the JSON.

### Tailwind primitives

- **Colors** — the complete Tailwind v4 default palette (slate, gray, zinc, neutral, stone, mauve, olive, mist, taupe, red … rose × 50–950, plus `white` and `black`), stored as color variables named `<family>/<shade>` and bound to the showcase swatches.
- **Spacing** — the Tailwind spacing scale (`0`, `px`, `0.5` … `96`) as float variables in pixels, scoped to width/height and gap fields.

### Component details

- **Button** — variant and size combinations matching the web (`h-8` / `h-9` / `h-10`, `px-3` / `px-4`, `rounded-4xl`), label component property, and documentation generated from the component instances.
- **Badge** — per-variant colors, radius, padding, typography, and shadow.
- **Input / Textarea** — default, focus, invalid, and disabled states, with editable Label and Helper text properties and boolean visibility toggles.
- **Label** — default and disabled states.
- **Checkbox** — unchecked, checked, indeterminate, and disabled states.
- **Radio Group / Switch** — selected/unselected and on/off states, plus disabled.
- **Select** — default, focus, invalid, and disabled states, with editable Label and Helper text properties and boolean visibility toggles.
- **Accordion** — collapsed/expanded states with title-only and title + description content, plus a documentation page.
- **Alert** — default and destructive variants with optional icon, description, and inline action, plus a documentation page.
- **Alert Dialog** — open-state confirmation panels with default/destructive types, optional media, two sizes, and cancel/confirm actions, plus a documentation page.
- **Card** — size combinations with token-driven surfaces.
- **Avatar** — small, default, and large sizes.
- **Table** — default and striped variants.
- **Progress / Slider** — value variants with token-driven track and range fills.
- **Skeleton / Separator** — text, circle, and card skeletons; horizontal and vertical separators.
- **Breadcrumb / Pagination / Tabs** — default, collapsed, and open/closed states.
- **Dialog / Sheet / Dropdown Menu / Popover / Hover Card / Tooltip** — overlay surfaces and open states.
- **Toggle / Scroll Area / Calendar** — variant and orientation combinations, plus a selected date state.

## Quick start

1. Open your project in Iroha.
2. Click **Export Figma Tokens** on the project details page.
3. The token bundle is copied to the clipboard.
4. In Figma, run **Token Generator** from the plugins menu.
5. Paste the JSON, drop the `.json` file into the plugin window, or click **Open .json**.
6. Click **Import**.

The plugin creates the component documentation and the design system on the current page and closes automatically.

> Tip: run the plugin in a new Figma file or on a dedicated design-system page. It adds content to the current page and does not remove existing layers.

## JSON input

The plugin expects the token bundle exported by the Iroha web app: semantic tokens, typography, radius, and shadow configuration.

### Top-level schema

| Key           | Type                                               | Required | Description                                                                                                                                        |
| ------------- | -------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `format`      | `"iroha-design-system"`                            | No       | Identifier for the manifest format                                                                                                                 |
| `version`     | `3`                                                | No       | Schema version                                                                                                                                     |
| `name`        | `string`                                           | Yes      | Project name used in the documentation and cover                                                                                                   |
| `description` | `string`                                           | No       | Project description shown in the documentation and cover                                                                                           |
| `tokens`      | `Record<string, { light: string; dark?: string }>` | Yes      | Semantic color tokens with light (and optional dark) hex values                                                                                    |
| `typography`  | `{ sans, serif, mono }`                            | No       | Font family per slot (`null` falls back to Inter)                                                                                                  |
| `radius`      | `number \| null`                                   | No       | Base radius in rem; multiplied by 16 for Figma                                                                                                     |
| `shadow`      | `ShadowConfig \| null`                             | No       | Custom shadow color/opacity/offset/blur/spread                                                                                                     |
| `docs`        | `{ generatedAt, pages[] }`                         | No       | Legacy layout snapshot. The current web export does not emit it; the plugin generates the Button documentation from the component library instead. |

### Minimal example

```json
{
  "format": "iroha-design-system",
  "version": 3,
  "name": "Acme Design System",
  "description": "Core tokens and components for Acme products.",
  "tokens": {
    "background": { "light": "#ffffff" },
    "foreground": { "light": "#0a0a0a", "dark": "#fafafa" },
    "primary": { "light": "#2563eb" },
    "primary-foreground": { "light": "#ffffff" }
  },
  "typography": { "sans": "Inter", "serif": null, "mono": null },
  "radius": 0.625,
  "shadow": {
    "color": "#000000",
    "opacity": 0.1,
    "x": 0,
    "y": 4,
    "blur": 6,
    "spread": -1
  }
}
```

## How tokens are applied

- **Colors** — every token becomes a color variable in the `Design Tokens` collection and a paint style bound to it. Component fills are bound to the matching variable.
- **Typography** — the sans/serif/mono families drive the generated text styles and component text.
- **Radius** — the base radius creates a `Corner` variable collection and scales `rounded-*` values.
- **Shadow** — creates effect styles and applies the resolved values to components.

## Fonts

Typography may use variable-font family names such as `Inter Variable`, `Google Sans Flex Variable`, or `Source Code Pro Variable`.

The plugin tries the original family, then common Figma family names without the `Variable` suffix. If no match is available, it falls back to **Inter Regular** so the import can continue.

For the best result, install the fonts used by your design system in Figma before importing.

## Privacy

- The plugin declares `networkAccess.allowedDomains: ["none"]`.
- Your bundle is processed locally inside Figma.
- No project data is uploaded or shared.

## Development

```bash
cd token-importer
bun install
bun run build     # typecheck + bundle to code.js
bun run lint      # ESLint (flat config + Figma plugin rules)
```

`npm run build` works too; it runs `tsc` for type checking and then bundles
`src/main.ts` with Bun into `code.js`.

The Figma manifest loads `code.js`, so rebuild after changing anything under
`src/`.

### Project structure

```text
token-importer/
├── src/
│   ├── main.ts                  # Plugin entry: UI bridge + chunked import
│   ├── constants.ts             # Tailwind palette and spacing primitives
│   ├── lib/                     # Reusable Figma helpers
│   │   ├── color.ts             # Hex parsing + token-bound paints
│   │   ├── text.ts              # Font loading and text layers
│   │   ├── nodes.ts             # Frame / section / text layout helpers
│   │   ├── icons.ts             # Lucide paths replayed as vectors
│   │   ├── shapes.ts            # Box / circle helpers
│   │   ├── components.ts        # Component-set and property helpers
│   │   ├── shadows.ts           # Effect styles from the shadow config
│   │   └── snapshot.ts          # Legacy docs-snapshot renderer
│   └── importer/
│       ├── import-tokens.ts     # Orchestrates variables + sections + docs
│       ├── types.ts             # TokenBundle / ImportContext model
│       ├── ui-kit.ts            # Shared miniButton / avatar / bubble helpers
│       ├── components/          # Button, Badge, and grouped UI builders
│       ├── sections/            # Token sections + component-library sections
│       ├── screens/             # Token-driven product mockups (future use)
│       └── docs/                # Component docs + scaffold + legacy snapshot gallery
├── code.js                      # Bundled plugin entry point used by manifest.json
├── ui.html                      # Paste / open-bundle interface
├── manifest.json                # Figma plugin manifest
└── tsconfig.json                # TypeScript configuration
```

### Adding it to Figma

1. Open **Figma → Plugins → Development → Import plugin from manifest…**
2. Select `token-importer/manifest.json`.
3. Run **Token Generator** from the development plugins menu.

## Troubleshooting

| Problem                                 | Solution                                                                                                                                                                 |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| “Invalid JSON” in the plugin window     | Validate the bundle and make sure the full export was pasted or opened                                                                                                   |
| The clipboard is empty after exporting  | Click **Export Figma Tokens** again, or use **Open .json** with the downloaded file                                                                                      |
| No components were created              | The bundle must contain `tokens`; component sets are generated from the token configuration                                                                              |
| Documentation differs from the website  | Make sure you are importing the current token bundle. The documentation is generated from the Button component set, so re-import after changing tokens or button styles. |
| A component label uses a different font | The token font was unavailable; install it in Figma or rely on the Inter fallback                                                                                        |
| Nothing appears on the canvas           | Check that the plugin is running on the intended page; content is added to the current page                                                                              |
| “Gagal: …” notification                 | Read the message, fix the referenced token or font, and run the plugin again                                                                                             |

## License

No license is currently declared in `package.json`. Add one before distributing the plugin publicly.
