# Connecting the admin dashboard (one time, about 10 minutes)

1. Create a free project at https://supabase.com (region: closest to Karachi, e.g. Mumbai or Singapore).
2. **SQL Editor > New query**: paste all of `migrations/20261129000000_admin_dashboard.sql`, press **Run**.
   Then do the same with `migrations/20261216000000_online_payment.sql` (online payment and receipts).
3. New query again: paste all of `seed.sql` (the current menu, 71 dishes with prices and photos), press **Run**.
   If the menu in `lib/menu-static.ts` changed, first run `node scripts/menu-seed-sql.mjs` to rebuild `seed.sql`.
4. **Authentication > Sign In / Providers**: turn **off** "Allow new users to sign up" (only people you add can log in).
5. **Authentication > Users > Add user**: the owner's email and a strong password, tick "Auto confirm".
6. SQL Editor, make that user an admin (put the real email in):
   ```sql
   insert into public.profiles (id) select id from auth.users where email = 'owner@example.com';
   ```
   Staff: same, with `(id, role)` and `'staff'`. Remove someone: `delete from public.profiles where id = ...`.
7. **Project Settings > API**: copy the Project URL and the `anon` public key into Vercel
   (Settings > Environment Variables) as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   then redeploy. For local use put them in `.env.local`.
   Online payment shows the restaurant's JazzCash number from `lib/site.ts`. To change it, add `NEXT_PUBLIC_PAYMENT_ACCOUNTS`
   as `Bank or wallet|Account title|Number` (more accounts after `;`). Set to empty, only cash on delivery is offered.
8. Open `/admin`, sign in. Place one test order on the site and check it shows under **Orders**.

From then on the website menu comes from the database, so menu changes are made in **Admin > Menu**, not in code.

## Fresh start: clear every order (before handing over)

**This cannot be undone.** It deletes all orders, so the monthly report also goes back to zero. The menu, photos and logins stay.

1. SQL Editor > New query, paste and press **Run**. The next order is then number 0001.
   ```sql
   truncate public.orders, public.order_items restart identity;
   ```
2. **Storage > receipts**: select all files and delete them (payment screenshots of the old orders).
