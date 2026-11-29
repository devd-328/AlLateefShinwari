import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

// Login is checked on every page and action by requireStaff() (lib/supabase/admin.ts).
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-bg text-cream">
      <AdminNav />
      <main id="main" className="mx-auto max-w-(--content-max) px-4 py-6 md:px-8">
        {children}
      </main>
    </div>
  );
}
