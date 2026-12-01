/**
 * PROJECTS — edit this file to showcase your real work.
 *
 * The entries below are PLACEHOLDERS, not real projects. Replace each one
 * with a real project (or delete it). While `placeholder: false`, the card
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

import tourApiImg from '@/assets/images/projects/tour-api.webp'
import foodDashboardImg from '@/assets/images/projects/food-dashboard.webp'
import ecommerceImg from '@/assets/images/projects/ecommerce.webp'

export const projectCategories = ['Backend Development', 'Admin Dashboards', 'E-commerce', 'Personal Projects']


export const projects = [
  {
    title: 'Tour Management REST API',
    category: 'Backend Development',
    description:
      'A RESTful API designed to manage tour packages, destinations, bookings, and customer information. Built with Spring Boot and PostgreSQL, featuring secure authentication and role-based access control using Keycloak. Containerized with Docker for consistent deployment.',
    tech: [
      'Spring Boot',
      'PostgreSQL',
      'Keycloak',
      'Docker',
    ],
    image: tourApiImg,
    github: 'https://github.com/MOMPANHA1/tour-management-spring',
    demo: '',
    placeholder: false,
  },
  {
    title: 'Food Delivery Management Dashboard',
    category: 'Admin Dashboards',
    description:
      'An administrative dashboard for managing food delivery operations, including orders, merchants, products, categories, and delivery activities. Developed responsive management interfaces with Laravel, JavaScript, and Tailwind CSS.',
    tech: [
      'Laravel',
      'PHP',
      'JavaScript',
      'Tailwind CSS',
    ],
    image: foodDashboardImg,
    github: 'https://github.com/turbotechlabs/red-ant-mobile-admin',
    demo: '',
    placeholder: false,
  },
  {
    title: 'E-commerce Management System',
    category: 'E-commerce',
    description:
      'An e-commerce platform focused on online product management and shopping experiences. Explored different e-commerce technologies, including OpenCart, WordPress, and Joomla, alongside modern frontend development using React.js and Vue.js. Includes product browsing, shopping cart, and PayPal payment integration.',
    tech: [
      'OpenCart',
      'WordPress',
      'Joomla',
      'React.js',
      'Vue.js',
      'PayPal',
    ],
    image: ecommerceImg,
    github: '',
    demo: 'https://orinschool.com/',
    placeholder: false,
  },
  {
    title: 'Personal Portfolio Website',
    category: 'Personal Projects',
    description:
      'A responsive personal portfolio website showcasing my development skills, technical experience, and selected projects. Designed with a clean user interface, smooth interactions, and responsive layouts to provide a professional online presence.',
    tech: [
      'Vue.js',
      'JavaScript',
      'Tailwind CSS',
      'Responsive Design',
    ],
    image: null,
    github: '',
    demo: 'https://mompanha.mompanha045.workers.dev/',
    placeholder: false,
  },
];

