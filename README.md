# ShulkerLabs Docs

Documentation for VoidChest, BuildersWand, MythicInventories and ItemBanner, built with [Astro Starlight](https://starlight.astro.build) and modeled on [docs.papermc.io](https://docs.papermc.io). Served at **https://docs.shulkerlabs.com**.

## Develop

Requires Node 22.12+.

```sh
npm install
npm run dev
```

The dev server runs at http://localhost:4321. `npm run build` writes the static site to `dist/` and fails on broken internal links; `npm run preview` serves that build locally.

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main` or `master`. Pull requests are built as a check but not published.

In the repository that serves the site, **Settings > Pages** needs:

1. **Source:** GitHub Actions
2. **Custom domain:** `docs.shulkerlabs.com`

The site is built for the root of that domain, so it won't display correctly at a `github.io/<repo>` address.

Old Docusaurus URLs (`/docs/voidchest/...`) redirect to the new paths; see `redirects` in `astro.config.ts`.

## Layout

```
astro.config.ts                       site config, one sidebar "topic" per plugin, redirects
src/content/docs/<plugin>/            pages (Markdown / MDX)
src/data/configs/<plugin>/<file>.yml  annotated config files for the interactive viewer
src/components/config/                ConfigViewer (interactive config reference)
src/components/overrides/             Starlight overrides (project dropdown, footer)
src/styles/custom.css                 theme colors and fonts
public/                               favicons, app icons, social preview image
.github/workflows/deploy.yml          GitHub Pages deployment
```

## Adding a page

1. Create `src/content/docs/<plugin>/<page>.md` (or `.mdx` to use components) with a `title` in the frontmatter.
2. Add it to that plugin's `items` in `astro.config.ts`, otherwise it won't appear in the sidebar.

## Interactive config reference

Config pages show the config file as YAML where every documented key can be clicked to show its description, default, type and allowed values. Each key also gets a shareable link, e.g. `/builderswand/configuration/config/#wands.my_special_wand.cooldown`.

Data lives in `src/data/configs/<plugin>/<file>.yml`. Write the config as it appears in the plugin, and turn any key you want to document into a map of `_`-prefixed metadata:

```yaml
placementQueue:
  _description: Section description (Markdown).
  maxBlocksPerTick:
    _default: 20
    _type: integer
    _description: Max blocks to place per tick.
    _note: Shown as a callout.
    _example: "maxBlocksPerTick: 50"
  someUndocumentedKey: 5
```

| Key | Shows as |
| --- | --- |
| `_default` | The value in the YAML view |
| `_type` | A badge |
| `_since` | A "Since" badge with the version that added it |
| `_values` | A list of allowed values |
| `_description` | The explanation (Markdown) |
| `_note`, `_tip`, `_caution`, `_danger` | A callout |
| `_example` | An example code block |

Keys without metadata are shown as plain YAML.

Then render it in an `.mdx` page:

```mdx
import ConfigViewer from '~/components/config/ConfigViewer.astro';

<ConfigViewer file="builderswand/config" filename="plugins/BuildersWand/config.yml" />
```

Use the `prefix` prop when a page has more than one viewer with overlapping key names.

Values are labelled "Default" when a key is opened. Set `valueLabel="Example"` when they come from an example instead.

## Themes

The theme picker in the header offers Dark (default), IntelliJ Dark, Dracula, Nord, Catppuccin Mocha, High Contrast Dark, Light, IntelliJ Light, Catppuccin Latte, Solarized Light, High Contrast Light, and "Match system". The choice is saved in the browser. Visitors whose OS asks for more contrast get a High Contrast theme until they pick one.

All themes live in `src/themes.mjs`: page colors plus the code-block theme for each. To add one, add an entry there (custom code themes go in `src/code-themes/` as VS Code theme JSON).

`npm run build` first runs `npm run check:contrast`, which checks every theme against WCAG contrast minimums (body text 7:1, other text and links 4.5:1, focus rings 3:1) and stops the build if any pair fails.
