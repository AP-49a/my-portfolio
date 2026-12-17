import type { ExploringItem } from '../types';

type LabStatus = 'Exploring' | 'In Progress' | 'Prototype' | 'Completed';
type LabEntry = ExploringItem & { category: string; status: LabStatus };

export const labEntries: LabEntry[] = [
  {
    id: 'fullstack', title: 'Full-stack product development',
    subtitle: 'End-to-end web architecture & usable product workflows',
    iconName: 'layers', category: 'Web development', status: 'Exploring',
  },
  {
    id: 'cybersecurity', title: 'Cybersecurity',
    subtitle: 'Network analysis, vulnerability assessment & secure systems',
    iconName: 'shield', category: 'Security & networks', status: 'Exploring',
  },
  {
    id: 'embedded', title: 'Embedded systems and ESP32',
    subtitle: 'Hardware-software prototyping in C and Python',
    iconName: 'cpu', category: 'Hardware', status: 'Exploring',
  },
  {
    id: 'desktop', title: 'Desktop application development',
    subtitle: 'Local-first tools built with Tauri, Rust, and Electron',
    iconName: 'monitor', category: 'Application prototypes', status: 'Exploring',
  },
  {
    id: 'creative-tech', title: 'Creative technology',
    subtitle: 'Interactive systems blending engineering with visual craft',
    iconName: 'sparkles', category: 'Creative coding', status: 'Exploring',
  },
  {
    id: 'ui-ux', title: 'UI/UX design',
    subtitle: 'Swiss editorial typography, systems, and interface clarity',
    iconName: 'layout', category: 'Interface design', status: 'Exploring',
  },
];
