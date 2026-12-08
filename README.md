# devault-page-design

Devault's method for designing and writing web pages, as an agent skill. Ask Claude for a landing page, a pricing
page, a waitlist page or any part of one (a hero, a pricing table, an FAQ, a footer), or ask it to clone a site,
a screenshot or a screen recording, and the skill decides how the page is researched, directed, written, built,
looked at and reviewed.

It is the method [Devault](https://devault.design) designs pages with: 38 modules on direction, typography,
colour, layout, components, copy, imagery, accessibility, performance, motion with GSAP and Motion, three.js scenes
and shaders, each opening with a short Essentials section, plus seven catalogues and some 1,500 concrete checks. It
also covers slide decks, diagrams and charts, brand collateral, native app screens and motion-graphics film.

The full skill is [`SKILL.md`](plugins/devault-page-design/skills/devault-page-design/SKILL.md).

## What every new page gets

A new page (not an edit to one that exists) is built the house way. Any of these can be turned off in words
("just one version", "no 3D scene"):

1. **Research first.** The subject's own site and documents, and three to five competitors' pages, into a research
   note with a source for every fact. The page states only facts from your brief or the subject's own published
   material, and lists them for you to confirm.
2. **A start from a real site.** Each version begins as a clone of the design of a Y Combinator company's live site
   in a neighbouring category, never a rival's: layout and motion rebuilt, every word, name, logo, picture and font
   file replaced, and the site's signature swapped for one of the page's own.
3. **Devault's own assets.** A gradient, an ASCII piece and an animated gradient, the last always in the hero.
4. **One bento section.**
5. **GSAP and Motion together**, GSAP for scroll and time, Motion for component state.
6. **A three.js scene** of the product's own idea, drawn only when something changes, with a still of itself first.
7. **Three versions, built**, side by side, for you to pick from.
8. **A shader written for the page**, within a measured budget.

Every page meets the floor: WCAG 2.2 AA, honest content with every invented item declared as a placeholder, images
only from your uploads, Devault's assets or code, open-licensed self-hosted fonts, and a page that works at 320 to
1440 pixels wide, without script animation and with reduced motion on.

## Install

### Claude Code

```
/plugin install devault-page-design --marketplace devault-design/devault-page-design
```

Or add the marketplace first, then install:

```
/plugin marketplace add devault-design/devault-page-design
/plugin install devault-page-design@devault-page-design
```

The skill loads on its own when you ask for page work, or call it with `/devault-page-design:devault-page-design`.

### As a plain skill

Copy the skill folder into your own skills, or into one project's:

```bash
git clone --depth 1 https://github.com/devault-design/devault-page-design.git
cp -R devault-page-design/plugins/devault-page-design/skills/devault-page-design ~/.claude/skills/
```

For one project only, copy it to `<project>/.claude/skills/` instead.

### claude.ai and Claude Desktop

Download `devault-page-design.zip` from the
[latest release](https://github.com/devault-design/devault-page-design/releases/latest) and upload it as a custom
skill in Claude's settings, under Skills.

## With and without Devault's MCP server

Three steps draw on [Devault](https://devault.design)'s library of real sites and Devault's own assets through the
Devault MCP server. It needs a Devault account whose plan includes MCP access.

| Step | With the server | Without it |
|---|---|---|
| Finding the sites a page starts from | `search_screens` (`yc_only`, `color_scheme`), `get_screen_image`, `get_similar_screens` | Candidate sites found on the web, and the report says so |
| Evidence of what is usual | `analyze_pattern`, `search_screens` | The web, or the skill's own catalogues, marked generic |
| Devault's gradient, ASCII piece and animated gradient | `search_assets`, downloaded into the page's files | Three named image slots, left empty and listed for you |
| Ready-made token sets | `get_style`, `list_styles` | The skill's own theme catalogue |

Everything else (the method, the modules, the catalogues, the checks, cloning a page you name, critique, polish and
every other mode) works with no server and no account.

To connect the server in Claude Code, install Devault's plugin:

```
/plugin install devault --marketplace devault-design/claude-plugin
```

or add the server by hand:

```bash
claude mcp add --transport http devault https://devault.design/api/mcp
```

The first time Claude calls a Devault tool, you sign in to Devault in your browser and approve the connection. On
claude.ai and Claude Desktop, install Devault from the plugin directory and connect it on the plugin's Connectors tab.

## What's inside

```
plugins/devault-page-design/skills/devault-page-design/
  SKILL.md               the method and the map
  HOUSE.md               the house rules: shared words, the floor, decisions, settled questions, house numbers
  modules/               38 modules, one subject each, each opening with its Essentials
  data/catalogues/       themes, styles, business profiles, font pairings, slide templates, diagram types, film moments
  data/checks.json       every module's checks in one list, compiled from the modules
  evals/                 three test briefs with their graders
  manifest.json          the modules, their parts and the catalogues' counts
```

Some rules name two settings: "inside the product", Devault's hosted page builder with its fixed component kit, and
"outside the product", the skill used directly. Installed from here, it is always the second.

To check the skill after a change (Node.js 18 or later, nothing to install):

```bash
node scripts/check.mjs checks   # rebuild data/checks.json from the modules
node scripts/check.mjs check    # entry, manifest, links, anchors, catalogues and checks agree
```

## Licence

MIT, see [LICENSE](LICENSE). The skill is written in Devault's own words; [ACKNOWLEDGEMENTS.md](ACKNOWLEDGEMENTS.md)
credits the open-source design skills its method learned from.

devault-page-design is an independent project by [Devault](https://devault.design), a product of HYDRANODE LTD. It is
not affiliated with or endorsed by Y Combinator, GreenSock, three.js or any company whose site it may start a page
from.
