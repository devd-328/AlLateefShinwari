-- Admin dashboard: menu, orders, sales report, photo storage (brain/05, D045).
-- Hosted project: paste this whole file into Supabase > SQL Editor and press Run, once.

-- ---------- Menu ----------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 60),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories on delete restrict,
  name text not null check (char_length(name) between 1 and 80),
  description text check (char_length(description) <= 500),
  image_url text,
  model_url text,
  spice_level smallint not null default 0 check (spice_level between 0 and 3),
  is_veg boolean not null default false,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (category_id, name)
);
create index on public.menu_items (category_id);

-- label '' = single-price dish (the site shows no size label).
create table public.menu_item_variants (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid not null references public.menu_items on delete cascade,
  label text not null default '' check (char_length(label) <= 30),
  price_pkr integer not null check (price_pkr >= 0),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (menu_item_id, label)
);

-- ---------- Admins ----------
-- A row here is what makes a login an admin. Add the owner by hand once (see supabase/README.md).
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'owner' check (role in ('owner', 'staff')),
  created_at timestamptz not null default now()
);

create function public.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()))
$$;

-- ---------- Orders ----------
create table public.orders (
  id bigint generated always as identity (start with 1001) primary key, -- the order number staff see
  status text not null default 'new'
    check (status in ('new', 'cooking', 'on_the_way', 'delivered', 'cancelled')),
  customer_name text not null check (char_length(customer_name) between 2 and 80),
  phone text not null check (char_length(phone) between 7 and 20),
  alt_phone text check (char_length(alt_phone) <= 20),
  address text not null check (char_length(address) between 10 and 300),
  landmark text check (char_length(landmark) <= 120),
  notes text check (char_length(notes) <= 500),
  total_pkr integer not null default 0 check (total_pkr >= 0),
  track_token uuid not null unique default gen_random_uuid(), -- secret part of the customer's tracking link
  created_at timestamptz not null default now()
);
create index on public.orders (created_at);
create index on public.orders (status);

-- name/label/price are copied so old orders and reports survive menu edits and deletes.
create table public.order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references public.orders on delete cascade,
  menu_item_id uuid references public.menu_items on delete set null,
  name text not null,
  label text not null default '',
  price_pkr integer not null check (price_pkr >= 0),
  qty integer not null check (qty between 1 and 99)
);
create index on public.order_items (order_id);

-- Called by the public checkout. Prices come from the database, never from the browser.
create function public.place_order(customer jsonb, lines jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  new_id bigint;
  token uuid;
  added integer;
begin
  if jsonb_typeof(lines) is distinct from 'array' or jsonb_array_length(lines) not between 1 and 50 then
    raise exception 'An order needs 1 to 50 lines';
  end if;
  if regexp_replace(coalesce(customer->>'phone', ''), '[\s-]', '', 'g') !~ '^(\+92|0092|0)3\d{9}$' then
    raise exception 'Invalid mobile number';
  end if;

  insert into public.orders (customer_name, phone, alt_phone, address, landmark, notes)
  values (
    trim(customer->>'name'), trim(customer->>'phone'), nullif(trim(customer->>'altPhone'), ''),
    trim(customer->>'address'), nullif(trim(customer->>'landmark'), ''), nullif(trim(customer->>'notes'), '')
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

-- Public tracking page (/order/<token>). Only the secret link finds an order, and it never shows name, phone or address.
create function public.order_status(token uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', o.id, 'status', o.status, 'total_pkr', o.total_pkr, 'created_at', o.created_at,
    'items', (
      select coalesce(jsonb_agg(jsonb_build_object('name', i.name, 'label', i.label, 'qty', i.qty) order by i.id), '[]')
      from public.order_items i where i.order_id = o.id
    )
  )
  from public.orders o where o.track_token = order_status.token
$$;

-- Admin menu editor: create or update a dish and its prices in one step.
-- security invoker (default), so row level security decides who may write.
create function public.save_menu_item(item jsonb) returns uuid
language plpgsql set search_path = '' as $$
declare
  item_id uuid := nullif(item->>'id', '')::uuid;
  cat uuid := (item->>'category_id')::uuid;
begin
  if jsonb_typeof(item->'variants') is distinct from 'array' or jsonb_array_length(item->'variants') < 1 then
    raise exception 'Add at least one price';
  end if;

  if item_id is null then
    insert into public.menu_items (category_id, name, description, image_url, is_available, sort_order)
    values (
      cat, trim(item->>'name'), nullif(trim(item->>'description'), ''), nullif(item->>'image_url', ''),
      coalesce((item->>'is_available')::boolean, true),
      (select coalesce(max(sort_order) + 1, 0) from public.menu_items where category_id = cat)
    )
    returning id into item_id;
  else
    update public.menu_items
    set category_id = cat, name = trim(item->>'name'),
        description = nullif(trim(item->>'description'), ''), image_url = nullif(item->>'image_url', '')
    where id = item_id;
    if not found then
      raise exception 'Dish not found';
    end if;
  end if;

  -- Keep variant ids for sizes that stay, so carts already holding them still work.
  delete from public.menu_item_variants
  where menu_item_id = item_id
    and label not in (select coalesce(trim(v->>'label'), '') from jsonb_array_elements(item->'variants') v);
  insert into public.menu_item_variants (menu_item_id, label, price_pkr, sort_order)
  select item_id, coalesce(trim(v->>'label'), ''), (v->>'price_pkr')::integer, (n - 1)::integer
  from jsonb_array_elements(item->'variants') with ordinality as t(v, n)
  on conflict (menu_item_id, label) do update
    set price_pkr = excluded.price_pkr, sort_order = excluded.sort_order;

  return item_id;
end $$;

-- Monthly report, in Karachi time. Cancelled orders do not count as sales.
create function public.sales_report(month date) returns jsonb
language sql stable set search_path = '' as $$
  with bounds as (
    select date_trunc('month', month::timestamp) at time zone 'Asia/Karachi' as from_ts,
           (date_trunc('month', month::timestamp) + interval '1 month') at time zone 'Asia/Karachi' as to_ts
  ),
  o as (
    select o.* from public.orders o, bounds b where o.created_at >= b.from_ts and o.created_at < b.to_ts
  ),
  sold as (select * from o where status <> 'cancelled')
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

-- ---------- Access rules (row level security) ----------
alter table public.categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.menu_item_variants enable row level security;
alter table public.profiles enable row level security; -- no policies: only is_staff() reads it
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Supabase gives anon/authenticated every right on new tables; take them back and grant only what is used.
revoke all on public.categories, public.menu_items, public.menu_item_variants, public.profiles, public.orders, public.order_items from anon, authenticated;
grant select on public.categories, public.menu_items, public.menu_item_variants to anon, authenticated;
grant insert, update, delete on public.categories, public.menu_items, public.menu_item_variants to authenticated;
grant select, update (status) on public.orders to authenticated; -- staff can change the status, nothing else
grant select on public.order_items to authenticated;

create policy "public reads active categories" on public.categories
  for select using (is_active or (select public.is_staff()));
create policy "public reads items of active categories" on public.menu_items
  for select using (
    exists (select 1 from public.categories c where c.id = category_id and c.is_active)
    or (select public.is_staff())
  );
create policy "public reads prices of active categories" on public.menu_item_variants
  for select using (
    exists (
      select 1 from public.menu_items i join public.categories c on c.id = i.category_id
      where i.id = menu_item_id and c.is_active
    )
    or (select public.is_staff())
  );

create policy "staff write categories" on public.categories for all to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff write items" on public.menu_items for all to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff write prices" on public.menu_item_variants for all to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

create policy "staff read orders" on public.orders for select to authenticated
  using ((select public.is_staff()));
create policy "staff update orders" on public.orders for update to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff read order items" on public.order_items for select to authenticated
  using ((select public.is_staff()));

revoke execute on function public.place_order(jsonb, jsonb) from public;
grant execute on function public.place_order(jsonb, jsonb) to anon, authenticated;
revoke execute on function public.order_status(uuid) from public;
grant execute on function public.order_status(uuid) to anon, authenticated;
revoke execute on function public.save_menu_item(jsonb) from public, anon;
grant execute on function public.save_menu_item(jsonb) to authenticated;
revoke execute on function public.sales_report(date) from public, anon;
grant execute on function public.sales_report(date) to authenticated;

-- ---------- Photo storage ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('images', 'images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']);

create policy "staff upload images" on storage.objects for insert to authenticated
  with check (bucket_id = 'images' and (select public.is_staff()));
create policy "staff replace images" on storage.objects for update to authenticated
  using (bucket_id = 'images' and (select public.is_staff()));
create policy "staff delete images" on storage.objects for delete to authenticated
  using (bucket_id = 'images' and (select public.is_staff()));
