export interface PersonalConfig {
  name: string;
  wordmark: string;
  roles: string[];
  heroHeadline: string;
  heroSubline: string;
  locationLabel: string;
  educationLabel: string;
  portrait: {
    src: string;
    alt: string;
    /** Set to true once you place your real transparent WebP portrait at /public/images/profile/hero-portrait.webp */
    available: boolean;
  };
  availability: {
    /** Keep false unless actively open for roles/freelance so availability is never implied prematurely */
    enabled: boolean;
    label: string;
    neutralLabel: string;
  };
  links: {
    github: string;
    linkedin: string | null;
    resume: string | null;
    email: string | null;
  };
  about: {
    paragraphs: string[];
  };
  exploringStatusLabel: string;
}

export const personalInfo: PersonalConfig = {
  name: 'Ankan Paul',
  wordmark: 'ANKAN',
  roles: ['DEVELOPER.', 'DESIGNER.', 'BUILDER.'],
  heroHeadline: "HI, I'M ANKAN.",
  heroSubline:
    'Building digital products and creative experiences at the intersection of technology and design.',
  locationLabel: 'BASED IN KOLKATA, INDIA',
  educationLabel: 'INFORMATION TECHNOLOGY UNDERGRADUATE',
  portrait: {
    src: '/images/profile/hero-portrait.webp',
    alt: 'Portrait of Ankan Paul',
    available: true,
  },
  availability: {
    enabled: false,
    label: 'Available for select projects & internships',
    neutralLabel: 'KOLKATA · IN THE LAB',
  },
  links: {
    github: 'https://github.com/AP-49a',
    linkedin: 'https://www.linkedin.com/in/ankanpaul06/',
    resume: '/resume/ankan-paul-resume.pdf',
    email: 'ankanpaul4700@gmail.com',
  },
  about: {
    paragraphs: [
      "I'm Ankan Paul, an Information Technology undergraduate at RCC Institute of Information Technology, Kolkata.",
      'I enjoy building software products, designing digital experiences and exploring the intersection of technology and creativity. My interests span full-stack development, desktop applications, cybersecurity, graphic design and emerging technologies.',
      "I believe the best products are built when technical functionality meets thoughtful design. I'm constantly experimenting, learning and turning ideas into something people can actually use.",
    ],
  },
  exploringStatusLabel: 'CURRENTLY EXPLORING',
};
