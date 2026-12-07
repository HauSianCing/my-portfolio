# Hau Sian Cing — Portfolio

My personal portfolio site: who I am, the projects I've built, and a contact form.

**Live site:** _TODO: add your deployed URL_

## Sections

- **Home**: name, role and social links
- **About**: short bio and skills
- **Projects**: carousel of project cards, each with a description, tech stack, and links to the live demo and/or code
- **Contact**: message form that sends email through [EmailJS](https://www.emailjs.com/)
- **Download CV**: the PDF in `public/HAUSIANCING_CV.pdf`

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
| Name, role, social links | `src/pages/Home.jsx` |
| Bio and skills | `src/pages/About.jsx` |
| Projects (title, description, tech, links, screenshot) | `PROJECTS` list in `src/pages/ProjectSlide.jsx` |
| CV | replace `public/HAUSIANCING_CV.pdf` |
| Page title and link-preview text | `index.html` |

## Contact form setup

The EmailJS service ID, template ID and public key are in `src/pages/Contact.jsx`. The public key is meant to be visible in browser code. In the EmailJS dashboard, restrict allowed origins to the site's domain, and consider turning on reCAPTCHA to block spam.
