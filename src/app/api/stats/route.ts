import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const BASE_HAPPY_USERS = 400;
const BASE_PROJECTS_DELIVERED = 95;

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  let happyUsers = BASE_HAPPY_USERS;
  let projectsDelivered = BASE_PROJECTS_DELIVERED;
  let avgRating = "4.9";

  if (!supabaseUrl || (!serviceRoleKey && !anonKey)) {
    return NextResponse.json({ happyUsers, projectsDelivered, avgRating });
  }

  const client = createClient(supabaseUrl, serviceRoleKey || anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // Fetch projects count & average rating
  const { data: projectsData, count: projectsCount, error: projectsError } = await client
    .from("projects")
    .select("rating", { count: "exact" });

  if (!projectsError) {
    const totalProjects = typeof projectsCount === "number" ? projectsCount : (projectsData?.length ?? 0);
    projectsDelivered = BASE_PROJECTS_DELIVERED + totalProjects;

    if (projectsData && projectsData.length > 0) {
      const validRatings = projectsData
        .map((p) => Number(p.rating))
        .filter((r) => !Number.isNaN(r) && r > 0);
      if (validRatings.length > 0) {
        const avg = validRatings.reduce((sum, r) => sum + r, 0) / validRatings.length;
        avgRating = avg.toFixed(1);
      }
    }
  }

  // Fetch real auth users count if service role key is configured
  if (serviceRoleKey) {
    const { data: usersData, error: usersError } = await client.auth.admin.listUsers({
      page: 1,
      perPage: 1,
    });
    if (!usersError && usersData) {
      const totalUsers = (usersData as { total?: number }).total ?? usersData.users.length;
      happyUsers = BASE_HAPPY_USERS + totalUsers;
    }
  } else {
    // Fallback to profiles table if it exists
    const { count: profilesCount, error: profilesError } = await client
      .from("profiles")
      .select("*", { count: "exact", head: true });
    if (!profilesError && typeof profilesCount === "number") {
      happyUsers = BASE_HAPPY_USERS + profilesCount;
    }
  }

  return NextResponse.json({ happyUsers, projectsDelivered, avgRating });
}
