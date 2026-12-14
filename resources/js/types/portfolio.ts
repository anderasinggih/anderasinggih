export interface ProjectGalleryItem {
  id: string;
  url: string;
  title: string;
  caption: string;
  type?: 'image' | 'video';
}

export interface ProjectDetailData {
  id: string;
  slug?: string;
  category_id?: number | null;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  client: string;
  role: string;
  impact: string;
  coverImage: string;
  cover_image?: string;
  videoUrl?: string;
  video_url?: string;
  gallery: ProjectGalleryItem[];
  tags: string[];
  stats: {
    label: string;
    value: string;
    sub: string;
  };
  overview: string[];
  challenges: string[];
  solutions: string[];
  stack: {
    name: string;
    description: string;
  }[];
  liveUrl?: string;
  live_url?: string;
  githubUrl?: string;
  github_url?: string;
  is_featured?: boolean;
  is_hidden?: boolean;
  order?: number;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  order?: number;
}

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  order?: number;
}
