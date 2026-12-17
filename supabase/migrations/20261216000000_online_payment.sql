-- Online payment with a receipt that staff check before cooking starts (brain/05, D060).
-- Hosted project: paste this whole file into Supabase > SQL Editor and press Run, once, after 20261129000000_admin_dashboard.sql.

alter table public.orders drop constraint orders_status_check;
alter table public.orders add constraint orders_status_check
  check (status in ('verifying', 'new', 'cooking', 'on_the_way', 'delivered', 'cancelled'));

-- File name in the private "receipts" bucket. Set = paid online, null = cash. Unique: one receipt pays for one order.
alter table public.orders add column receipt text unique;

-- Same as before, plus customer.receipt: an online order starts at 'verifying' instead of 'new'.
create or replace function public.place_order(customer jsonb, lines jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  new_id bigint;
  token uuid;
  added integer;
  receipt_file text := nullif(customer->>'receipt', '');
begin
  if jsonb_typeof(lines) is distinct from 'array' or jsonb_array_length(lines) not between 1 and 50 then
    raise exception 'An order needs 1 to 50 lines';
  end if;
  if regexp_replace(coalesce(customer->>'phone', ''), '[\s-]', '', 'g') !~ '^(\+92|0092|0)3\d{9}$' then
    raise exception 'Invalid mobile number';
  end if;
  if receipt_file is not null and not exists (
    select 1 from storage.objects where bucket_id = 'receipts' and name = receipt_file
  ) then
    raise exception 'Receipt not found';
  end if;

  insert into public.orders (customer_name, phone, alt_phone, address, landmark, notes, receipt, status)
  values (
    trim(customer->>'name'), trim(customer->>'phone'), nullif(trim(customer->>'altPhone'), ''),
    trim(customer->>'address'), nullif(trim(customer->>'landmark'), ''), nullif(trim(customer->>'notes'), ''),
    receipt_file, case when receipt_file is null then 'new' else 'verifying' end
  )
  returning id, track_token into new_id, token;

  insert into public.order_items (order_id, menu_item_id, name, label, price_pkr, qty)
  select new_id, i.id, i.name, v.label, v.price_pkr, (l->>'qty')::integer
  from jsonb_array_elements(lines) l
  join public.menu_item_variants v on v.id = (l->>'id')::uuid
  join public.menu_items i on i.id = v.menu_item_id and i.is_available
  join public.categories c on c.id = i.category_id and c.is_active;
  get diagnostics added = row_count;
  if added <> jsonb_array_length(lines) then
    raise exception 'Some items are no longer available'; -- rolls back the whole order
  end if;

  update public.orders
  set total_pkr = (select sum(price_pkr * qty) from public.order_items where order_id = new_id)
  where id = new_id;
  return jsonb_build_object('id', new_id, 'token', token);
end $$;

-- Same as before, plus 'online' (never the receipt itself).
create or replace function public.order_status(token uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', o.id, 'status', o.status, 'total_pkr', o.total_pkr, 'created_at', o.created_at,
    'online', o.receipt is not null,
    'items', (
      select coalesce(jsonb_agg(jsonb_build_object('name', i.name, 'label', i.label, 'qty', i.qty) order by i.id), '[]')
      from public.order_items i where i.order_id = o.id
    )
  )
  from public.orders o where o.track_token = order_status.token
$$;

-- Same as before, but an unchecked payment is not a sale yet.
create or replace function public.sales_report(month date) returns jsonb
language sql stable set search_path = '' as $$
  with bounds as (
    select date_trunc('month', month::timestamp) at time zone 'Asia/Karachi' as from_ts,
           (date_trunc('month', month::timestamp) + interval '1 month') at time zone 'Asia/Karachi' as to_ts
  ),
  o as (
    select o.* from public.orders o, bounds b where o.created_at >= b.from_ts and o.created_at < b.to_ts
  ),
  sold as (select * from o where status not in ('cancelled', 'verifying'))
  select jsonb_build_object(
    'orders', (select count(*) from sold),
    'sales', (select coalesce(sum(total_pkr), 0) from sold),
    'cancelled', (select count(*) from o where status = 'cancelled'),
    'days', (
      select coalesce(jsonb_agg(d order by d.day), '[]')
      from (
        select (created_at at time zone 'Asia/Karachi')::date as day, count(*) as orders, sum(total_pkr) as sales
        from sold group by 1
      ) d
    ),
    'items', (
      select coalesce(jsonb_agg(x order by x.qty desc, x.sales desc), '[]')
      from (
        select oi.name, oi.label, sum(oi.qty) as qty, sum(oi.qty * oi.price_pkr) as sales
        from public.order_items oi join sold on sold.id = oi.order_id
        group by oi.name, oi.label
      ) x
    )
  )
$$;

-- ---------- Receipt storage ----------
-- Private: customers can add a file under a random name, only staff can open one, nobody can change one.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('receipts', 'receipts', false, 5242880, array['image/jpeg', 'image/png', 'image/webp']);

create policy "customers upload receipts" on storage.objects for insert to anon, authenticated
  with check (
    bucket_id = 'receipts'
    and name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
  );
create policy "staff read receipts" on storage.objects for select to authenticated
  using (bucket_id = 'receipts' and (select public.is_staff()));
