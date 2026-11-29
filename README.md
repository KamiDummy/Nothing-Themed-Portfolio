# Artur Kamus | Portfolio

My personal portfolio: a dot-matrix site inspired by the design language of [Nothing](https://nothing.tech). It shows my projects, education and certifications.

**Live site:** [arturkamus.dev](https://arturkamus.dev)

![Home page with a short introduction and a grid of technology icons, in white and red dot-matrix text on a dark background](app/opengraph-image.png)

## Features

- **Dot-matrix style:** SVG icons made of dots, a dotted background grid, and the Doto font
- **Light and dark themes:** follows the system setting, with a manual toggle
- **Responsive:** layouts for phone, tablet and desktop

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [next-themes](https://github.com/pacocoursey/next-themes) for light and dark mode

## Run it locally

You need Node.js 22 or newer.

```bash
git clone https://github.com/KamiDummy/Nothing-Themed-Portfolio.git
cd Nothing-Themed-Portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Starts the development server         |
| `npm run build` | Creates a production build            |
| `npm run start` | Serves the production build           |
| `npm run lint`  | Runs ESLint, with accessibility rules |

## Project structure

```
app/             Routes, metadata, icons and global styles
components/
  achievements/  Achievement cards and grid
  home/          Hero, social links and tech stack
  icons/         Dot-matrix SVG icons
  layout/        Header, footer, navigation and theme toggle
  projects/      Project cards and grid
  providers/     Theme provider
  ui/            Shared UI elements
lib/             Site URL and helper functions
public/          Project screenshots, certificates and resume
types/           Shared TypeScript types
```

## Credits

- Design inspired by [Nothing](https://nothing.tech). This is a personal project and is not affiliated with Nothing.
- Fonts: [Doto](https://fonts.google.com/specimen/Doto) and [Geist and Geist Mono](https://vercel.com/font)

## Contact

[GitHub](https://github.com/kamidummy) · [LinkedIn](https://www.linkedin.com/in/arturkamus/)
