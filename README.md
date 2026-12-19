# CUSAT Union Website

The official website of the CUSAT Student Union: union news, events, gallery, previous unions and student services in one place.

**Status:** In development. First release planned for January 2027.
**Live site:** _coming soon_

## What's on the site

- **Home:** union photo, impact numbers, quick links and latest updates
- **About:** union committee, previous unions and clubs
- **Updates:** announcements, events, notices, interventions and the magazine
- **Gallery:** photo albums with a full-screen viewer
- **Services:** requests and grievances, blood bank and scribe cell (forms first, full portal later)
- **Contact:** message form, office-bearer details and campus map

## Built with

- [Next.js](https://nextjs.org) and TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) for animation
- Hosted as a static site (GitHub Pages for previews, university server for the live site)

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/<your-username>/union-website.git
cd union-website
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To build the static site:

```bash
npm run build
```

The finished site is written to the `out` folder.

## Project structure

```
content/          Page content as JSON (stats, updates, services, members)
public/           Images, including public/gallery for album photos
src/app/          Pages
src/components/   Shared components (navigation, footer, cards, animations)
docs/             Design specification and reference images
scripts/          Helper scripts, for example image resizing
```

## Updating content

Most changes need no code. Edit the files in `content/`, for example `content/updates.json` to add an announcement, then open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) for the steps.

## Documentation

- [Landing page design specification](docs/design/landing-page.md): colours, fonts, components and motion
- [Docs index](docs/README.md)

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Contact

Union office, CUSAT. Email: cusatstudentsunion@gmail.com

## License

_To be decided by the union._ Until a license is added, all rights are reserved.