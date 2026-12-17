export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  tech_stack: string[];
  description: string;
  features: string[];
  price: number;
  discount_price: number | null;
  demo_video_url: string | null;
  screenshots: string[];
  file_path: string | null;
  ppt_url?: string | null;
  report_url?: string | null;
  created_at: string;
  rating?: number;
  reviews_count?: number;
  downloads_count?: number;
  downloads?: number;
  short_description?: string;
  full_description?: string;
  thumbnail_url?: string;
  gallery_urls?: string[];
  difficulty?: string;
  is_featured?: boolean;
  deliverables?: string[];
}
