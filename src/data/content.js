import logo from '../assets/logo.png';
import logoFooter from '../assets/logo-footer.png';
import apexLogo from '../assets/apex-logo.png';
import hero from '../assets/hero.webp';
import residential from '../assets/project-residential.jpg';
import civil from '../assets/project-civil.jpg';
import landscaping from '../assets/project-landscaping.jpg';
import services from '../assets/services.jpg';

export const images = { logo, logoFooter, apexLogo, hero, services };

export const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About Us', href: '#contact' },
];

export const apexUrl =
  'https://wa.me/254745836221?text=Hello%2C%20I%20would%20like%20a%20website%20like%20bigsun.co.ke';

export const quoteWhatsApp =
  'https://wa.me/254748803273?text=Hello%2C%20I%20would%20like%20to%20get%20a%20free%20quote.';

export const phones = [
  { display: '0748 803 273', tel: '+254748803273' },
  { display: '0791 264 224', tel: '+254791264224' },
  { display: '0745 467 945', tel: '+254745467945' },
];

export const hero_ = {
  lines: ['Best In Building', 'And Civil Works'],
  text: 'From bill of quantities to landscaping, Bigsun Constructions delivers reliable building and civil works across Kajiado County and beyond.',
  heroAlt: 'Construction workers laying bricks with Dangote cement bags on site',
  stats: [
    { count: 9, label: 'Years Experience' },
    { count: 120, label: 'Projects Completed' },
    { count: 60, label: 'Happy Clients' },
  ],
};

export const projects = [
  {
    rotate: '-4deg',
    image: residential,
    alt: 'Residential building under construction with workers and excavator on site',
    type: 'Residential Build',
    title: 'Family Home Construction',
    place: 'Ongata Rongai, Kajiado County',
  },
  {
    rotate: '3deg',
    image: civil,
    alt: 'Workers constructing a concrete drainage trench with culvert pipe',
    type: 'Civil Works',
    title: 'Site Earthworks & Drainage',
    place: 'Kitengela, Kajiado County',
  },
  {
    rotate: '-3deg',
    image: landscaping,
    alt: 'Workers paving a driveway with interlocking blocks in front of a finished home',
    type: 'Landscaping',
    title: 'Compound & Site Development',
    place: 'Isinya, Kajiado County',
  },
];

export const servicesContent = {
  alt: 'Hard hat, building plans, tape measure and calculator on site with a structure under construction and Mount Kilimanjaro behind',
  lead: 'From planning to the final brick, Bigsun Constructions covers every stage of your build with experienced hands and honest estimates.',
  items: [
    { icon: '📋', title: 'Bill of Quantities', body: 'Accurate, itemised cost breakdowns so you know exactly what your project will take before ground is broken.' },
    { icon: '🏗', title: 'Architectural and Structural', body: 'Design and structural planning that keeps your build safe, compliant, and built to last.' },
    { icon: '🌳', title: 'Landscaping', body: 'Outdoor works that finish a property properly, including grading, paving, and green spaces.' },
    { icon: '🧱', title: 'Material Estimates', body: 'Detailed material quantity takeoffs so procurement and budgeting stay on track.' },
  ],
  defaultOpen: 1,
};

export const contactLead =
  'Need a quote for your next build? Have a civil works project in mind? Reach out to Bigsun Constructions and our team will get back to you.';

export const footerCols = [
  { title: 'About', links: [['About Us', '#'], ['Our Services', '#services'], ['Our Projects', '#projects']] },
  { title: 'Company', links: [['How We Work', '#'], ['Careers', '#'], ['Sitemap', '#']] },
  { title: 'Support', links: [['FAQs', '#'], ['Support Center', '#'], ['Contact Us', '#contact']] },
  { title: 'Legal Documents', links: [['Terms & Agreement', '#'], ['Privacy Policy', '#']] },
];
