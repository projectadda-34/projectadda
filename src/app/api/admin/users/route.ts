import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "projectadda@gmail.com").toLowerCase();

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: "Supabase service role key is not configured.", users: [] },
      { status: 500 }
    );
  }

  const client = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data, error } = await client.auth.admin.listUsers({
    page: 1,
    perPage: 100,
  });

  if (error) {
    return NextResponse.json({ error: error.message, users: [] }, { status: 500 });
  }

  const users = (data?.users || []).map((u) => ({
    id: u.id,
    email: u.email || "",
    full_name: u.user_metadata?.full_name || u.user_metadata?.name || "User",
    avatar_url: u.user_metadata?.avatar_url || "",
    provider: u.app_metadata?.provider || "email",
    created_at: u.created_at,
    last_sign_in_at: u.last_sign_in_at || null,
    isAdmin: Boolean(u.email && u.email.toLowerCase() === adminEmail),
  }));

  return NextResponse.json({ users });
}
