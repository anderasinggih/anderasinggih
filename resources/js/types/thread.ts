export interface ThreadMediaItem {
  url: string;
  type: 'image' | 'video';
  alt?: string;
}

export interface ThreadItem {
  id: number;
  parent_id: number | null;
  slug: string | null;
  title: string;
  body: string;
  media: ThreadMediaItem[];
  topic: string;
  is_pinned: boolean;
  is_hidden: boolean;
  published_at: string | null;
  created_at: string | null;
  updated_at: string | null;
  replies_count: number;
  replies?: ThreadItem[];
}
