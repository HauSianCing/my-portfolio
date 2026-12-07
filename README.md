# Hau Sian Cing — Portfolio

My personal portfolio site: who I am, the projects I've built, and a contact form.

**Live site:** _TODO: add your deployed URL_

## Sections

- **Home**: name, role and social links
- **About**: short bio and skills, grouped by category
- **Experience**: timeline of client projects (newest first, earlier ones behind a "Show earlier projects" button)
- **Projects**: carousel of project cards, each with a description, tech stack, and links to the live demo and/or code
- **Contact**: message form that sends email through [EmailJS](https://www.emailjs.com/)
- **Download CV**: the PDF in `public/HAUSIANCING_CV.pdf`
- **English / 日本語**: a switch in the navbar; the choice is remembered, and Japanese browsers start in Japanese

## Tech stack

- React 18, built with [Vite](https://vite.dev/)
- [Mantine](https://v6.mantine.dev/) carousel and cards for the projects section
- [MUI](https://mui.com/) for the contact form and alerts
- `react-scroll` for smooth scrolling between sections
- EmailJS for the contact form

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in ./dist
npm run preview  # serve the production build locally
```

## Editing content

| What | Where |
|---|---|
| Email address, role, bio, skills, work experience (English and Japanese) | `src/data/profile.js` |
| Buttons, headings and other UI text (English and Japanese) | `src/i18n/strings.js` |
| Social links | `src/pages/Home.jsx` |
| Projects (title, description, tech, links, screenshot) | `PROJECTS` list in `src/pages/ProjectSlide.jsx` |
| CV | replace `public/HAUSIANCING_CV.pdf` |
| Page title and link-preview text | `index.html` |

## Contact form setup

The EmailJS service ID, template ID and public key are in `src/pages/Contact.jsx`. The public key is meant to be visible in browser code. In the EmailJS dashboard, restrict allowed origins to the site's domain, and consider turning on reCAPTCHA to block spam.
