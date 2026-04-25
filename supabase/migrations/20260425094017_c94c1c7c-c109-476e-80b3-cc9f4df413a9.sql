
-- Enquiry submissions
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.enquiries enable row level security;
create policy "anyone can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (true);

-- Admission applications
create table public.admissions (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  date_of_birth date not null,
  class_applying text not null,
  parent_name text not null,
  parent_email text not null,
  parent_phone text not null,
  address text,
  previous_school text,
  notes text,
  created_at timestamptz not null default now()
);
alter table public.admissions enable row level security;
create policy "anyone can submit admissions"
  on public.admissions for insert
  to anon, authenticated
  with check (true);

-- Career applications
create table public.career_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  position text not null,
  experience_years int,
  qualification text,
  cover_letter text,
  created_at timestamptz not null default now()
);
alter table public.career_applications enable row level security;
create policy "anyone can apply"
  on public.career_applications for insert
  to anon, authenticated
  with check (true);
