/**
 * Personal information — the single source of truth for name, contact
 * details and social links used across the whole site.
 */
import profileImage from '@/assets/images/own.jpg'

export const personal = {
  name: 'MOM PANHA',
  firstName: 'Panha',
  title: 'Junior Web Developer',
  roles: ['Junior Web Developer', 'Frontend Developer'],
  tagline:
    'I build responsive, user-friendly web applications and enjoy turning ideas into practical digital experiences.',
  intro:
    'A motivated Junior Web Developer and Computer Science student. I have good experience in building responsive and user-friendly web applications using React.js, Laravel, and MySQL. I enjoy solving technical problems and learning new technologies.',

  // Profile photo was cropped from the CV. For the sharpest result, replace
  // src/assets/images/own.jpg with an original high-resolution photo
  // (square, at least 640×640).
  image: profileImage,

  email: 'mompanha045@gmail.com',
  phone: '+855 967189023',
  phoneHref: 'tel:+855967189023',
  location: 'Phnom Penh, Cambodia',
  dateOfBirth: '01/08/2003',
  nationality: 'Cambodian',

  // Drop your CV into /public/cv and update this path.
  // A PDF is recommended, e.g. '/cv/Mom-Panha-CV.pdf'.
  cv: {
    url: '/cv/Mom-Panha-CV.png',
    fileName: 'Mom-Panha-CV.png',
  },

  heroBadges: ['Vue.js', 'React.js', 'Laravel', 'MySQL', 'Spring Boot', 'Tailwind CSS'],

  // TODO: paste your real profile URLs. Links with an empty `url` are hidden.
  socials: [
    { name: 'Facebook', label: 'PANHA MOM', icon: 'facebook', url: 'https://www.facebook.com/' },
    { name: 'GitHub', label: 'GitHub', icon: 'github', url: 'https://github.com/MOMPANHA1' },
    { name: 'LinkedIn', label: 'LinkedIn', icon: 'linkedin', url: '' },
  ],
}

export const about = {
  paragraphs: [
    'I am a motivated Junior Web Developer and Computer Science student with practical experience in frontend development and web application development.',
    'I have experience creating responsive user interfaces, developing backend integrations, working with RESTful APIs, and managing databases.',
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
