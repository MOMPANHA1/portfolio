/**
 * Personal information — the single source of truth for name, contact
 * details and social links used across the whole site.
 */
// Web-optimised copy of own.jpg (880px wide). Regenerate it if you change the photo.
import profileImage from '@/assets/images/portrait.webp'

export const personal = {
  name: 'MOM PANHA',
  firstName: 'Panha',
  title: 'Junior Web Developer',
  roles: ['Junior Web Developer', 'Frontend Developer'],
  tagline:
    'I build responsive, user-friendly web applications and enjoy turning ideas into practical digital experiences.',
  intro:
    'A motivated Junior Web Developer and Computer Science student. I have good experience in building responsive and user-friendly web applications using React.js, Laravel, Spring Boot, and PostgreSQL. I enjoy solving technical problems and learning new technologies.',

  // Portrait shown in the hero (portrait orientation, ~4:5 works best).
  image: profileImage,

  // Shown in the hero "code card" — keep it short and true.
  currentFocus: 'Spring Boot (ISTAD)',
  openToWork: true,

  email: 'mompanha045@gmail.com',
  phone: '+855 967189023',
  phoneHref: 'tel:+855967189023',
  location: 'Phnom Penh, Cambodia',
  dateOfBirth: '01/08/2003',
  nationality: 'Cambodian',

  // Drop your CV into /public/cv and update this path.
  cv: {
    url: '/cv/MOMPANHA.pdf',
    fileName: 'MOMPANHA.pdf',
  },

  heroBadges: ['Vue.js', 'React.js', 'Laravel', 'Spring Boot', 'PostgreSQL', 'Docker', 'Tailwind CSS'],

  // "At a glance" strip under the hero. Values come from the CV / cover letter.
  stats: [
    { value: '1+', label: 'Year of professional experience' },
    { value: 'B.Sc.', label: 'Computer Science, RUPP' },
    { value: '4', label: 'Additional training programs' },
  ],

  socials: [
    { name: 'Facebook', label: 'PANHA MOM', icon: 'facebook', url: 'https://www.facebook.com/share/1Fqk5yySez/?mibextid=wwXIfr' },
    { name: 'Telegram', label: '@PANHA_MOM', icon: 'telegram', url: 'https://t.me/PANHA_MOM' },
    { name: 'GitHub', label: 'GitHub', icon: 'github', url: 'https://github.com/MOMPANHA1' },
    { name: 'LinkedIn', label: 'LinkedIn', icon: 'linkedin', url: '' },
  ],
}

export const about = {
  paragraphs: [
    'I am a motivated Junior Web Developer and Computer Science student with practical experience in frontend development and web application development.',
    'I have experience creating responsive user interfaces, developing backend integrations, and managing databases.',
    'I enjoy solving technical challenges, collaborating with development teams, and continuously improving my programming skills.',
    'I am currently interested in opportunities where I can contribute my technical knowledge, develop my professional experience, and grow as a software developer.',
  ],
  highlights: [
    { label: 'Computer Science Student', icon: 'GraduationCap' },
    { label: 'Junior Web Developer', icon: 'Code2' },
    { label: 'Frontend Development', icon: 'LayoutTemplate' },
    { label: 'Problem Solving', icon: 'Puzzle' },
    { label: 'Continuous Learning', icon: 'Sparkles' },
  ],
  facts: [
    { label: 'Based in', value: 'Phnom Penh, Cambodia' },
    { label: 'Nationality', value: 'Cambodian' },
    { label: 'Studying', value: 'B.Sc. Computer Science, RUPP' },
    { label: 'Languages', value: 'Khmer, English' },
  ],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
