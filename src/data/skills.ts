import type { Capability, ExploringItem } from '../types';

export const capabilities: Capability[] = [
  {
    number: '01',
    title: 'Software Development',
    description:
      'Building functional, responsive and maintainable full-stack web applications and digital products.',
    technologies: [
      'React',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
  {
    number: '02',
    title: 'Desktop & Mobile Applications',
    description:
      'Exploring native and cross-platform applications with a focus on functionality, usability and performance.',
    technologies: ['Electron', 'Tauri', 'Rust', 'Android', 'Jetpack Compose'],
  },
  {
    number: '03',
    title: 'Cybersecurity',
    description:
      'Developing practical knowledge of network security, ethical hacking, secure software development and vulnerability assessment.',
    toolsLabel: 'Tools',
    technologies: ['Linux', 'Nmap', 'Wireshark', 'Burp Suite'],
  },
  {
    number: '04',
    title: 'Visual Design & UI/UX',
    description:
      'Creating visual identities, interfaces, posters and digital experiences through typography, composition and thoughtful design.',
  },
  {
    number: '05',
    title: 'Creative Technology',
    description:
      'Experimenting with embedded systems, interactive experiences and the intersection of hardware and software.',
    technologies: ['ESP32', 'C', 'Python'],
  },
];

export const exploringItems: ExploringItem[] = [
  {
    id: 'fullstack',
    title: 'Full-stack product development',
    subtitle: 'End-to-end web architecture & usable product workflows',
    iconName: 'layers',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Network analysis, vulnerability assessment & secure systems',
    iconName: 'shield',
  },
  {
    id: 'embedded',
    title: 'Embedded systems and ESP32',
    subtitle: 'Hardware-software prototyping in C and Python',
    iconName: 'cpu',
  },
  {
    id: 'desktop',
    title: 'Desktop application development',
    subtitle: 'Local-first tools built with Tauri, Rust, and Electron',
    iconName: 'monitor',
  },
  {
    id: 'creative-tech',
    title: 'Creative technology',
    subtitle: 'Interactive systems blending engineering with visual craft',
    iconName: 'sparkles',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX design',
    subtitle: 'Swiss editorial typography, systems, and interface clarity',
    iconName: 'layout',
  },
];
