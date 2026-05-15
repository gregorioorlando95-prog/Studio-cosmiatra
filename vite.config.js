-- Ejecutar esto en el SQL Editor de Supabase
-- Menú izquierdo → SQL Editor → New query → pegar todo esto → Run

-- Tabla de clientas
create table clients (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  name text not null,
  phone text,
  email text,
  birthdate date,
  skin_type text default 'Normal',
  allergies text,
  notes text
);

-- Tabla de turnos
create table appointments (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  client_id uuid references clients(id) on delete cascade,
  client_name text,
  service_id integer,
  service_name text,
  date date not null,
  time text not null,
  status text default 'pendiente',
  notes text
);

-- Tabla de sesiones / historial
create table sessions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default now(),
  client_id uuid references clients(id) on delete cascade,
  date date not null,
  service text,
  notes text,
  paid boolean default false,
  amount numeric default 0
);

-- Permisos: permitir acceso público (para la app)
alter table clients enable row level security;
alter table appointments enable row level security;
alter table sessions enable row level security;

create policy "allow all" on clients for all using (true) with check (true);
create policy "allow all" on appointments for all using (true) with check (true);
create policy "allow all" on sessions for all using (true) with check (true);
