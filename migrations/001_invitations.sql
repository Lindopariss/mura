create table if not exists invitations (
  email text primary key,
  created_at timestamptz not null default now()
);
