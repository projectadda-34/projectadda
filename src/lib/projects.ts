import { Project } from "@/types/project";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { unstable_noStore as noStore } from "next/cache";

export async function getAllProjects(): Promise<Project[]> {
  noStore();
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        return data as Project[];
      }
    } catch (err) {
      console.warn("Supabase fetch failed:", err);
    }
  }

  return [];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .single();

      if (!error && data) {
        return data as Project;
      }
    } catch (err) {
      console.warn(`Supabase fetch failed for slug "${slug}", falling back to seed:`, err);
    }
  }

  return null;
}

export async function getRelatedProjects(
  currentSlug: string,
  category: string,
  limit: number = 3
): Promise<Project[]> {
  const all = await getAllProjects();
  
  // First filter by same category excluding current
  const sameCategory = all.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase() && p.slug !== currentSlug
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  // If not enough in same category, supplement with other projects
  const others = all.filter(
    (p) => p.slug !== currentSlug && !sameCategory.some((s) => s.slug === p.slug)
  );

  return [...sameCategory, ...others].slice(0, limit);
}
