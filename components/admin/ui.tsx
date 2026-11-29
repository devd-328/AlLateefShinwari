// Shared admin styles. Big text and tap targets: the dashboard is used on a phone in a busy kitchen.
export const card = "rounded-lg border border-border bg-surface p-4 shadow-sm md:p-5";
export const field =
  "min-h-12 w-full rounded-md border border-border bg-bg px-3 py-2 text-base text-cream placeholder:text-muted-foreground";
const btn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-4 text-base font-semibold transition-colors duration-(--duration-fast) ease-standard disabled:opacity-50";
export const primaryBtn = `${btn} bg-red text-on-red hover:bg-red-hover`;
export const goldBtn = `${btn} bg-gold text-on-gold hover:bg-gold-hover`;
export const plainBtn = `${btn} border border-border bg-surface text-cream hover:bg-surface-raised`;
export const dangerBtn = `${btn} border border-danger bg-surface text-danger hover:bg-surface-raised`;

/** Shown on every admin page until the Supabase keys are added (supabase/README.md). */
export function NotConnected() {
  return (
    <div className={`${card} flex max-w-xl flex-col gap-3`}>
      <h2 className="text-xl font-bold text-gold">Almost ready</h2>
      <p>
        The dashboard is built but not connected to its database yet, so there is nothing to show.
      </p>
      <p className="text-muted-foreground">
        Your developer needs to follow the steps in <code>supabase/README.md</code> once (about 10
        minutes). After that, orders, the menu and reports appear here.
      </p>
    </div>
  );
}

export function Loading() {
  return <p className="py-10 text-center text-lg text-muted-foreground">Loading…</p>;
}
