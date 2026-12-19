# Contributing

Thank you for helping with the CUSAT Union Website. This guide keeps contributions simple and consistent.

## Ways to help

- **Report a bug or give feedback:** open an issue and describe what you saw, the page, and your device and browser. A screenshot helps.
- **Update content:** add an announcement, event, photo or member by editing the files in `content/` or `public/gallery/`.
- **Improve the code or design:** pick an open issue and send a pull request.

If you are unsure where to start, look for issues labelled `union-task` (content) or `tier-2` and `tier-3` (smaller pages).

## Setting up

1. Fork the repository, or clone it if you have access.
2. Install [Node.js](https://nodejs.org) 20 or newer.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:3000.

## Making a change

1. **Find or create an issue** for the work, so nobody duplicates it.
2. **Create a branch** from `main`, named for the work:
   - `feature/gallery-lightbox`
   - `fix/mobile-menu`
   - `content/new-announcement`
3. **Make your change** and run the checks:
   ```bash
   npm run lint
   npm run build
   ```
4. **Commit** with a short message that says what changed, and link the issue:
   ```
   Add gallery lightbox with keyboard support. Fixes #14
   ```
   `Fixes #14` closes the issue automatically when the change reaches `main`. Use `Refs #14` if the work is not finished.
5. **Push** your branch and open a pull request.

## Pull requests

- Keep each pull request small and about one thing.
- Describe what changed and why, and link the issue.
- Add a screenshot or short recording for any visual change, on desktop and phone.
- Make sure `npm run lint` and `npm run build` pass.
- Be ready to make changes after review.

## Content changes

- Edit the JSON files in `content/`. Keep the existing structure and field names.
- Check dates and spelling, including Malayalam text.
- Photos: use JPG or PNG under 5 MB. The image script converts them to WebP, so do not commit very large originals.
- Give every photo a short description for the `alt` text.
- **Do not add personal data** such as phone numbers, home addresses or student ID numbers unless the person has agreed and the union has approved it.
- Only add photos of people with their consent.

## Code and design guidelines

- **Colours and fonts:** follow the [landing page design specification](docs/design/landing-page.md). Use the defined colour variables and fonts; do not hard-code new colours.
- **TypeScript and Tailwind:** use the existing components in `src/components/` before creating new ones.
- **Accessibility:** use real buttons and links, add `alt` text, keep text readable, and make sure everything works with a keyboard.
- **Motion:** animate only movement and fading, and respect `prefers-reduced-motion`.
- **Performance:** resize images, lazy-load images below the first screen, and avoid heavy libraries.
- **Language:** use the terms the union has agreed (for example Requests and Grievances) consistently.

## Issues and labels

| Label | Meaning |
|---|---|
| `tier-1`, `tier-2`, `tier-3` | Importance of the page: must be excellent, must exist, kept simple |
| `union-task` | Task for the union (content or approvals) |
| `union-feedback` | Feedback from union members after a demo |
| `bug` | Something is broken |
| `stretch` | Planned for after the first release |
| `checkpoint` | Review or milestone |

## Reporting a security or privacy problem

Do not open a public issue for security or privacy problems, such as exposed personal data. Contact the union office or the maintainer directly instead.

## Be respectful

Be kind and constructive in issues, reviews and comments. Contributions that harass, discriminate against or embarrass anyone will not be accepted.