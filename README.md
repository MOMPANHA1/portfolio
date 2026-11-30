# Mom Panha — Developer Portfolio

Personal portfolio built with **Vue 3 (Composition API) + Vite + Tailwind CSS v4 + Vue Router**,
with Lucide icons and an optional EmailJS-powered contact form.

## Quick start

Requires **Node.js 18+** (tested on Node 24).

```bash
npm install        # install dependencies
npm run dev        # start the dev server  → http://localhost:5173
npm run build      # production build      → ./dist
npm run preview    # preview the production build locally
```

## Project structure

```
public/
  cv/Mom-Panha-CV.png     ← downloadable CV (replace with your PDF)
  favicon.svg, og-image.png, preloader.css
src/
  assets/
    images/own.jpg   ← profile photo
    styles/main.css       ← Tailwind import, design tokens, light/dark colors, animations
  components/
    Navbar.vue  HeroSection.vue  AboutSection.vue  SkillsSection.vue
    ExperienceSection.vue  ProjectsSection.vue  EducationSection.vue
    ContactSection.vue  Footer.vue
    ui/  SectionHeading, ProjectCard, ProjectThumbnail, SocialIcon, BackToTop
  composables/            ← useTheme, useActiveSection, useScrolled
  directives/reveal.js    ← v-reveal scroll animations (AOS alternative)
  data/                   ← ALL site content lives here
    personal.js  skills.js  experience.js  education.js  projects.js
  utils/                  ← icon registry, smooth-scroll helper
  views/HomeView.vue
  router/index.js
  App.vue  main.js
```

## Editing content

All text lives in `src/data/`. Components only render it, so you rarely need to touch `.vue` files.

| What | File |
| --- | --- |
| Name, tagline, email, phone, CV path, social links | `src/data/personal.js` |
| About text, highlights, quick facts, nav links | `src/data/personal.js` |
| Skill groups, languages | `src/data/skills.js` |
| Work experience, "project experience" highlights | `src/data/experience.js` |
| Degree and training | `src/data/education.js` |
| **Projects** | `src/data/projects.js` |

### Before you publish — checklist

1. **Projects:** replace the 4 sample entries in `src/data/projects.js` with real ones
   (set `placeholder: false`, add `github` / `demo` URLs, optionally an `image`).
   Buttons for empty links are hidden automatically.
2. **Social links:** in `personal.js → socials`, set your real Facebook profile URL
   (currently `https://www.facebook.com/`) and add GitHub / LinkedIn URLs if you have them.
   Links with an empty `url` are not shown.
3. **CV:** put a PDF in `public/cv/` (e.g. `Mom-Panha-CV.pdf`) and update `personal.cv`.
   The current file is the CV image you provided.
4. **Profile photo:** `src/assets/images/own.jpg` was cropped from the CV image and is
   low-resolution. Replace it with an original square photo (≥ 640×640) for a sharper result.
5. **Language level:** check the English level in `src/data/skills.js`.

### Adding a project image

```js
// src/data/projects.js
import shopImg from '@/assets/images/projects/shop.webp'

{ title: 'My Shop', image: shopImg, /* ... */ }
```

### Adding a new icon

Icons used by name in data files must be registered in `src/utils/icons.js`
(this keeps the bundle small). Browse icons at <https://lucide.dev/icons>.

## Contact form (EmailJS)

The form validates input in the browser. It only sends messages once EmailJS is configured.
Until then it tells visitors that online sending isn't set up and offers to open their
email app with the message pre-filled. It never pretends a message was sent.

1. Create a free account at <https://www.emailjs.com/>.
2. **Email Services → Add New Service** (e.g. Gmail) and connect `mompanha045@gmail.com`.
   Copy the **Service ID**.
3. **Email Templates → Create New Template.** Use these variables:
   - Subject: `{{subject}}`
   - Content: `From: {{from_name}} <{{from_email}}>` then `{{message}}`
   - Reply-To (in template settings): `{{reply_to}}`

   Save it and copy the **Template ID**.
4. **Account → General**: copy your **Public Key**.
5. Copy `.env.example` to `.env` and fill in the values:

   ```env
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   ```

6. Restart `npm run dev`. On hosting platforms (Netlify / Vercel), add the same three
   variables in the project's environment settings, then rebuild.

> The public key is designed to be exposed in the browser. In the EmailJS dashboard,
> restrict allowed origins to your domain to prevent abuse.

## Features

- Responsive layout (mobile, tablet, desktop) with a mobile hamburger menu
- Sticky navbar with active-section tracking and smooth scrolling
- Dark/light mode (respects system preference, remembered across visits, no flash on load)
- Scroll-reveal and hover animations; honours "reduce motion"
- Project category filter, generated thumbnails for projects without screenshots
- Accessible: skip link, labelled controls, focus rings, `aria-live` form feedback
- SEO: title, description, Open Graph image, favicon
- EmailJS SDK is lazy-loaded only when a message is sent

## Deployment

Run `npm run build` and deploy the `dist/` folder to any static host
(Netlify, Vercel, GitHub Pages, Cloudflare Pages).
For GitHub Pages under a sub-path, set `base: '/<repo-name>/'` in `vite.config.js`.
# portfolio
