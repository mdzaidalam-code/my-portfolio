# Md Zaid Alam Ansari | Portfolio

A responsive, single-page developer portfolio built with React and Tailwind CSS. It presents my skills, projects, education, and contact details, and it's designed to be easy to update as I complete more work.

**Live site:** (https://my-portfolio-chi-umber-92.vercel.app/)

## Features

- Single-page layout with smooth scrolling navigation and a mobile menu
- Dark, developer-focused theme with emerald and cyan accents and subtle glow effects
- Skills grouped by area, with highlighted core skills
- Project cards with status badges (In Progress, Ongoing, Planned)
- Contact form with Formspree integration, including success and error states
- Downloadable one-page PDF resume, generated from the same data as the site
- Scroll reveal animations that respect the user's reduced-motion setting
- Keyboard-accessible: visible focus states, a skip link, and labelled form fields

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Icons:** Lucide React
- **Contact form:** Formspree
- **Resume generation:** pdfkit (Node.js script)
- **Hosting:** Vercel

## Project Structure

```
├── public/
│   └── resume.pdf          # Generated resume
├── scripts/
│   └── make-resume.mjs     # Builds the resume PDF from portfolio data
├── src/
│   ├── components/         # Navbar, Hero, About, Skills, Projects, Education, Contact, Footer, Reveal
│   ├── data/
│   │   └── portfolio.js    # All personal content lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css           # Tailwind import, theme tokens, focus and motion styles
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (LTS) and npm

### Installation

```bash
git clone https://github.com/mdzaidalam-code/zaid-portfolio.git
cd zaid-portfolio
npm install
```

### Run locally

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

## Updating the Content

All text, links, skills, and projects are stored in `src/data/portfolio.js`. To update the site:

1. Edit `src/data/portfolio.js`.
2. Regenerate the resume:
   ```bash
   npm run resume
   ```
3. Commit and push. Vercel redeploys automatically.

## Contact Form Setup

1. Create a free form at [formspree.io](https://formspree.io).
2. Copy the form ID.
3. Paste it into `contactForm.formspreeId` in `src/data/portfolio.js`.

Until a real ID is set, the form displays a configuration message and doesn't send anything.

## Deployment

The site is deployed on Vercel. Import the repository in Vercel, keep the default settings (build command `npm run build`, output directory `dist`), and deploy.

## Contact

- Email: [your email]
- LinkedIn: [your LinkedIn]
- GitHub: [github.com/mdzaidalam-code](https://github.com/mdzaidalam-code)

## License

This project is for personal portfolio use. Feel free to read the code for learning, but please don't copy the content as your own.
