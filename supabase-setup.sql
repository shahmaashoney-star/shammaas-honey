-- =============================================================
-- SHAMMAAS HONEY: Supabase database setup
-- Supabase dashboard -> SQL Editor -> New query -> poori file paste -> Run
-- Dobara chalana safe hai: kuch delete nahi hota.
-- =============================================================

-- ---------- Tables ----------
create table if not exists public.products (
  id          text primary key,
  name        text not null,
  name_ar     text default '',
  category    text not null default 'honey',
  origin      text default '',
  price       integer not null default 0,      -- Rs per 500 g (gift box: per box)
  image_url   text default '',
  badge       text default '',
  sunnah      boolean default false,
  description text default '',
  features    text[] default '{}',
  active      boolean default true,
  sort        integer default 0,
  created_at  timestamptz default now()
);
alter table public.products add column if not exists images       jsonb   default '[]';
alter table public.products add column if not exists hardware     boolean default false;
alter table public.products add column if not exists delivery_fee integer default 0;   -- extra delivery for this product

create table if not exists public.reviews (
  id          uuid primary key default gen_random_uuid(),
  product_id  text references public.products(id) on delete cascade,
  name        text not null,
  rating      integer not null check (rating between 1 and 5),
  comment     text not null,
  approved    boolean not null default false,
  created_at  timestamptz default now()
);

create table if not exists public.videos (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  url         text not null,
  created_at  timestamptz default now()
);

create table if not exists public.orders (
  id            uuid primary key default gen_random_uuid(),
  order_no      text,
  customer_name text,
  phone         text,
  city          text,
  address       text,
  payment       text,
  items         jsonb,
  subtotal      integer,
  delivery      integer,
  total         integer,
  status        text default 'Order Received',
  created_at    timestamptz default now()
);
alter table public.orders add column if not exists email          text default '';
alter table public.orders add column if not exists payment_status text default 'Cash on delivery';
alter table public.orders add column if not exists payment_proof  text default '';
alter table public.orders add column if not exists location       text default '';
alter table public.orders add column if not exists eta_date       text default '';
alter table public.orders add column if not exists eta_time       text default '';
alter table public.orders add column if not exists track_note     text default '';
alter table public.orders add column if not exists history        jsonb default '[]';
alter table public.orders add column if not exists updated_at     timestamptz default now();
alter table public.orders alter column status set default 'Order Received';
update public.orders set status = 'Order Received' where status = 'New';
create unique index if not exists orders_order_no_key on public.orders (order_no);

-- Website pages made in the admin panel (address: /p/<slug>)
create table if not exists public.pages (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title        text not null,
  content      text default '',
  images       jsonb default '[]',
  video_url    text default '',
  product_ids  jsonb default '[]',
  meta_description text default '',
  published    boolean default true,
  show_in_menu boolean default true,
  sort         integer default 0,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- E-mails already sent (stops the same e-mail going out twice). Only the server reads and writes it.
create table if not exists public.notifications (
  id         uuid primary key default gen_random_uuid(),
  order_id   uuid references public.orders(id) on delete cascade,
  event_key  text not null,
  kind       text default '',
  to_email   text default '',
  snapshot   jsonb default '{}',
  created_at timestamptz default now(),
  unique (order_id, event_key)
);

create table if not exists public.settings (
  id    integer primary key default 1,
  data  jsonb not null default '{}'
);
insert into public.settings (id, data) values (1, '{}') on conflict (id) do nothing;

create table if not exists public.admins (
  email text primary key
);
alter table public.admins add column if not exists created_at timestamptz default now();

-- API access (what each user may actually do is limited by the row level security rules below)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;

-- ---------- Admin check ----------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------- Row level security ----------
alter table public.products      enable row level security;
alter table public.reviews       enable row level security;
alter table public.videos        enable row level security;
alter table public.orders        enable row level security;
alter table public.settings      enable row level security;
alter table public.admins        enable row level security;
alter table public.pages         enable row level security;
alter table public.notifications enable row level security;

drop policy if exists "products read"  on public.products;
drop policy if exists "products admin" on public.products;
create policy "products read"  on public.products for select using (active or public.is_admin());
create policy "products admin" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "reviews read"   on public.reviews;
drop policy if exists "reviews submit" on public.reviews;
drop policy if exists "reviews admin"  on public.reviews;
create policy "reviews read"   on public.reviews for select using (approved or public.is_admin());
create policy "reviews submit" on public.reviews for insert to anon, authenticated with check (approved = false);
create policy "reviews admin"  on public.reviews for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "videos read"  on public.videos;
drop policy if exists "videos admin" on public.videos;
create policy "videos read"  on public.videos for select using (true);
create policy "videos admin" on public.videos for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Customers can only ADD an order. They can never read, change or delete orders.
drop policy if exists "orders place" on public.orders;
drop policy if exists "orders admin" on public.orders;
create policy "orders place" on public.orders for insert to anon, authenticated
  with check (status = 'Order Received' and coalesce(payment_status, '') in ('Pending', 'Cash on delivery')
              and coalesce(location, '') = '' and coalesce(track_note, '') = '');
create policy "orders admin" on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Order tracking for customers: tracking ID + last 4 digits of the mobile number. Shows only tracking details.
create or replace function public.track_order(p_no text, p_phone text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('order_no', order_no, 'status', status, 'payment', payment, 'payment_status', payment_status,
    'location', location, 'eta_date', eta_date, 'eta_time', eta_time, 'track_note', track_note, 'history', history,
    'created_at', created_at, 'total', total, 'city', city)
  from public.orders
  where upper(order_no) = upper(trim(p_no))
    and length(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g')) >= 4
    and right(regexp_replace(phone, '\D', '', 'g'), 4) = right(regexp_replace(p_phone, '\D', '', 'g'), 4)
  limit 1;
$$;
grant execute on function public.track_order(text, text) to anon, authenticated;

drop policy if exists "settings read"  on public.settings;
drop policy if exists "settings admin" on public.settings;
create policy "settings read"  on public.settings for select using (true);
create policy "settings admin" on public.settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "pages read"  on public.pages;
drop policy if exists "pages admin" on public.pages;
create policy "pages read"  on public.pages for select using (published or public.is_admin());
create policy "pages admin" on public.pages for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "notifications admin read" on public.notifications;
create policy "notifications admin read" on public.notifications for select to authenticated using (public.is_admin());

drop policy if exists "admins self"   on public.admins;
drop policy if exists "admins add"    on public.admins;
drop policy if exists "admins remove" on public.admins;
create policy "admins self"   on public.admins for select to authenticated using (public.is_admin());
create policy "admins add"    on public.admins for insert to authenticated with check (public.is_admin() and email = lower(email));
create policy "admins remove" on public.admins for delete to authenticated using (public.is_admin());

-- ---------- Storage: photos, videos, logo, QR codes (public) ----------
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
drop policy if exists "media read"   on storage.objects;
drop policy if exists "media insert" on storage.objects;
drop policy if exists "media update" on storage.objects;
drop policy if exists "media delete" on storage.objects;
create policy "media read"   on storage.objects for select using (bucket_id = 'media');
create policy "media insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media update" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- ---------- Storage: customers' payment screenshots (private) ----------
-- Customers can upload; only admins can open them.
insert into storage.buckets (id, name, public) values ('payments', 'payments', false) on conflict (id) do nothing;
drop policy if exists "payments upload" on storage.objects;
drop policy if exists "payments admin"  on storage.objects;
create policy "payments upload" on storage.objects for insert to anon, authenticated with check (bucket_id = 'payments');
create policy "payments admin"  on storage.objects for select to authenticated using (bucket_id = 'payments' and public.is_admin());

-- ---------- Admin e-mails ----------
-- Inhi e-mails se admin panel khulta hai (Supabase Authentication mein inka account bhi hona chahiye).
insert into public.admins (email) values ('shahmaashoney@gmail.com') on conflict do nothing;
insert into public.admins (email) values ('shammaasfoods@gmail.com') on conflict do nothing;
