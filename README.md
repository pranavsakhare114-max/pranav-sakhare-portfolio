# Pranav Sakhare portfolio

A responsive video editing and motion design portfolio built with Next.js, React and TypeScript. Scroll from the homepage through the photographic screening room, About, Experience and Contact. Each of the four film collections has a preview and an in-page player.

## Run locally

Use Node.js 20.9 or newer. From this folder, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The theatre view fits the complete 4:3 photograph to the available space. The gallery adapts from a side-by-side film preview and list to a stacked programme on phones.

## Check the project

```sh
npm run typecheck
npm run build
```

To preview the production build, run `npm start` after stopping the development server.

## Project materials

The [development brief](docs/portfolio-brief.md) contains the design direction and original project links. The [homepage mockup](public/assets/references/homepage-reference.png), [portrait](public/assets/references/pranav-portrait.jpeg) and [theatre photograph](public/assets/references/theatre-reference.png) are preserved in `public/assets/references/`.

## Updating the portfolio

- Link previews use the production domain supplied by Vercel. To use a custom domain as the canonical URL, set `SITE_URL` to its full HTTPS origin before building.
- Edit the project titles, IDs, formats and availability labels in [projects.ts](src/lib/projects.ts). At verification time YouTube marked `6CAKdo-trEE` private and `UFR_Zu7ewMw` unavailable. Update their labels when access changes.
- **Watch Reel** opens the featured YouTube Short in a portrait player. Update `showreel` in [projects.ts](src/lib/projects.ts) to change the film or its format. The optional `SHOWREEL_YOUTUBE_ID` setting can still select an alternate widescreen reel at build time.
- Contact destinations and experience copy are in [InfoPanel.tsx](src/components/InfoPanel.tsx).
- The cinema mosaic plays when selecting **Portfolio** in the navigation from **Home**. Scrolling or selecting **Explore My Work** brings the photograph into view. The navigation and URL follow the section as you scroll. Sections, categories and projects can be linked directly by copying their URL.

## Downloaded skills

The skills live in `.agents/skills/` for use while developing the portfolio.

- `create-design-md` documents a design’s typography, spacing and visual rules. [Source](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/create-design-md)
- `fixing-motion-performance` covers animation rendering costs and responsive interactions. [Source](https://github.com/ibelick/skills/tree/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/fixing-motion-performance)
- `frontend-design` guides landing-page composition and typography. [Source](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design)
