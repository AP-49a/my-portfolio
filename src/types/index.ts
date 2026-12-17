export type ProjectEmphasis = 'primary' | 'secondary';

export interface ProjectImage {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

export interface ProjectCaseStudyContent {
  overview: string;
  problemStatement: string;
  approach: string[];
  architectureHighlights: string[];
  currentFocus: string;
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  status?: string;
  emphasis: ProjectEmphasis;
  images: {
    secondaryTop: ProjectImage;
    secondaryBottom: ProjectImage;
    primary: ProjectImage;
  };
  links: {
    live?: string | null;
    repository?: string | null;
    download?: string | null;
    caseStudy: string;
  };
  caseStudy: ProjectCaseStudyContent;
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  technologies?: string[];
  toolsLabel?: string;
}

export type DesignCategory =
  | 'All'
  | 'Graphic Design'
  | 'Poster Design'
  | 'Branding'
  | 'UI/UX'
  | 'Event Creatives'
  | 'Typography';

export interface DesignGallerySlide {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

export interface DesignWork {
  id: string;
  title: string;
  category: Exclude<DesignCategory, 'All'>;
  context: string;
  description?: string;
  image: string;
  alt: string;
  aspectRatio: 'portrait' | 'landscape' | 'square' | 'tall';
  width: number;
  height: number;
  isPlaceholder?: boolean;
  gallery?: DesignGallerySlide[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: string;
  description: string;
  note?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  description: string;
  certificateImage?: string | null;
  verificationUrl?: string | null;
}

export interface ExploringItem {
  id: string;
  title: string;
  subtitle: string;
  iconName:
    | 'layers'
    | 'shield'
    | 'cpu'
    | 'monitor'
    | 'sparkles'
    | 'layout';
}

export interface MarqueeTile {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}
