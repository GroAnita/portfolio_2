<img width="1819" height="718" alt="Screenshot 2026-12-20 at 10 12 31" src="https://github.com/user-attachments/assets/ebe58cc8-9286-49ce-bc6a-3de3a35449e1" />
# Gro Anita Bråthen: Portfolio

My personal portfolio as a frontend developer, made as my semester 2 portfolio project at Noroff. It shows a selection of my work, a bit about me and the tools I use, and has a contact form that sends messages straight to my inbox.

**Live site:** <https://portfolio-2-liart-pi.vercel.app>

## Features

- **Landing page** with a hero section, selected work, tech stack and a contact section
- **Project pages** for each project, with screenshots, a link to the live site and, where the code is public, a link to the repository
- **About page** with taped "polaroid" photos
- **Contact form** that sends email with a Next.js Server Action and [Resend](https://resend.com), with a hidden honeypot field to catch spam bots
- **Fixed header** that highlights the section you're currently scrolling through
- **Responsive design**, built mobile first
- Two cat supervisors, Mons and Odin, sitting on top of the contact form 🐈‍⬛🐈

## Projects shown

| Project                | What it is                                                          | Built with                               |
| ---------------------- | ------------------------------------------------------------------- | ---------------------------------------- |
| The Bookcollection app | My own app for book lovers, out on App Store and Google Play        | Personal project                         |
| LemonBids              | Auction site with listings, bidding and profiles (semester project) | Vanilla JavaScript, Tailwind CSS, Vite   |
| The Everything Store   | Online shop with search, product pages and a cart                   | Next.js, React, TypeScript, Tailwind CSS |
| Pink Club              | Playful social media site with a focus on clean UI                  | HTML, Tailwind CSS, vanilla JavaScript   |

## Built with

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) 4
- [Resend](https://resend.com) for sending email
- ESLint and Prettier
- Hosted on [Vercel](https://vercel.com)

## Running it locally

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/GroAnita/portfolio_2.git
cd portfolio_2
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Contact form

The contact form needs a Resend API key. Create a file called `.env.local` in the project folder:

```bash
RESEND_API_KEY=your_api_key_here
```

The rest of the site works without it. The form just won't be able to send.

## Scripts

| Command                | What it does                        |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Starts the development server       |
| `npm run build`        | Builds the site for production      |
| `npm run start`        | Runs the production build           |
| `npm run lint`         | Checks the code with ESLint         |
| `npm run format`       | Formats all files with Prettier     |
| `npm run format:check` | Checks that all files are formatted |

## Project structure

```text
src/
├── app/            Pages and layout (App Router)
│   ├── about/          About page
│   ├── bookcollection/ Project pages, one folder each
│   ├── cssfw/
│   ├── jsfw/
│   ├── sp2/
│   └── actions.ts      Server Action that sends the contact form
├── components/     Reusable pieces such as the header, footer and project cards
└── data/           The list of projects and the tech stack
public/             Images, screenshots and icons
```

## Contact

- Email: <hello@nestundigital.no>
- GitHub: [GroAnita](https://github.com/GroAnita)

Or use the contact form on the [live site](https://portfolio-2-liart-pi.vercel.app/#contact).
