import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "./server";

/**
 * Every admin page and action starts here. Returns a Supabase client acting as the logged-in admin,
 * null when Supabase is not set up yet, or sends the visitor to the login page.
 */
export async function requireStaff() {
  await connection(); // admin pages are per request; Supabase reads the clock to check the login
  let supabase;
  try {
    supabase = await createClient();
  } catch {
    return null; // no Supabase env vars yet
  }
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/admin/login");
  const { data: isStaff } = await supabase.rpc("is_staff");
  if (!isStaff) redirect("/admin/login?error=not-admin");
  return supabase;
}
