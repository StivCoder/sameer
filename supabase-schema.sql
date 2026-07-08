-- ============================================================
-- SAMEER CATTLE BREEDERS — Supabase schema
-- Run this in Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- 1. BOOKINGS (training / farm visits)
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  date date not null,
  training_type text not null,
  number_of_people int not null default 1,
  created_at timestamptz not null default now()
);

alter table bookings enable row level security;

-- Anyone (anon) can submit a booking from the public site
create policy "public can insert bookings"
  on bookings for insert
  to anon
  with check (true);

-- Only signed-in staff (via Supabase Auth) can read bookings.
-- Until you set up Auth, read bookings from the Supabase Table Editor instead.
create policy "authenticated can read bookings"
  on bookings for select
  to authenticated
  using (true);


-- 2. APPLICATIONS (careers page)
create table if not exists applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  role text,
  experience text,
  created_at timestamptz not null default now()
);

alter table applications enable row level security;

create policy "public can insert applications"
  on applications for insert
  to anon
  with check (true);

create policy "authenticated can read applications"
  on applications for select
  to authenticated
  using (true);


-- 3. GALLERY METADATA (optional — captions/ordering beyond raw storage list)
create table if not exists gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  caption text,
  uploaded_at timestamptz not null default now()
);

alter table gallery enable row level security;

create policy "public can read gallery"
  on gallery for select
  to anon
  using (true);


-- ============================================================
-- STORAGE — run this after creating the "gallery-images" bucket
-- (Dashboard → Storage → New bucket → name: gallery-images → Public bucket: ON)
-- ============================================================

-- Allow anyone to view images (bucket is public, but this covers API access too)
create policy "public read gallery-images"
  on storage.objects for select
  to anon
  using (bucket_id = 'gallery-images');

-- Allow anonymous uploads (site gates this with a passcode client-side —
-- for real security, switch to Supabase Auth and restrict this to authenticated staff)
create policy "public upload gallery-images"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'gallery-images');
