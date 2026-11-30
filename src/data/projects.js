/**
 * PROJECTS — edit this file to showcase your real work.
 *
 * The entries below are PLACEHOLDERS, not real projects. Replace each one
 * with a real project (or delete it). While `placeholder: true`, the card
 * shows a small "Sample" label so it is never mistaken for real work.
 *
 * Fields
 *  - title        Project name
 *  - category     One of the values in `projectCategories` below
 *  - description  1–2 sentences: what it does and your role
 *  - tech         Array of technologies used
 *  - image        Optional. Import an image, e.g.
 *                   import shopImg from '@/assets/images/projects/shop.webp'
 *                 and set `image: shopImg`. Without an image, a generated
 *                 thumbnail is shown.
 *  - github       Repository URL, or '' to hide the button
 *  - demo         Live demo URL, or '' to hide the button
 *  - placeholder  Set to false (or remove) once the entry is real
 */

export const projectCategories = ['Web Applications', 'Admin Dashboards', 'E-commerce', 'Personal Projects']

export const projects = [
  {
    title: 'Web Application — Project Title',
    category: 'Web Applications',
    description:
      'Short description of the problem this application solves, the main features, and your role in building it.',
    tech: ['Vue.js', 'Tailwind CSS', 'Laravel API'],
    image: null,
    github: '',
    demo: '',
    placeholder: true,
  },
  {
    title: 'Admin Dashboard — Project Title',
    category: 'Admin Dashboards',
    description:
      'Describe the dashboard: who uses it, what data it manages, and which UI or performance improvements you made.',
    tech: ['Laravel', 'Tailwind CSS', 'MySQL'],
    image: null,
    github: '',
    demo: '',
    placeholder: true,
  },
  {
    title: 'E-commerce — Project Title',
    category: 'E-commerce',
    description:
      'Describe the store: platform used, customisations you made, and what the shopping experience looks like.',
    tech: ['OpenCart', 'PHP', 'MySQL'],
    image: null,
    github: '',
    demo: '',
    placeholder: true,
  },
  {
    title: 'Personal Project — Project Title',
    category: 'Personal Projects',
    description:
      'Describe a project you built to learn or experiment: the idea, what you learned, and the technologies involved.',
    tech: ['React.js', 'JavaScript', 'CSS3'],
    image: null,
    github: '',
    demo: '',
    placeholder: true,
  },
]
