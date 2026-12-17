import { notFound, redirect } from "next/navigation";
import { requireStaff } from "@/lib/supabase/admin";

/** Staff only: opens a customer's payment receipt from the private bucket through a link that expires in a minute. */
export async function GET(_req: Request, { params }: RouteContext<"/admin/receipt/[file]">) {
  const supabase = await requireStaff();
  const { file } = await params;
  const { data } = (await supabase?.storage.from("receipts").createSignedUrl(file, 60)) ?? {};
  if (!data) notFound();
  redirect(data.signedUrl);
}
