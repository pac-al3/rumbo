-- Rumbo · datos de cada persona para tener lo mismo en todos sus dispositivos
-- Se pega UNA vez en Supabase › SQL Editor › Run, en el proyecto propio de Rumbo.
-- Los datos van CIFRADOS desde el dispositivo con la contraseña de cada uno: aquí solo se guarda texto ilegible.
-- Cada persona solo puede ver y cambiar su propia fila (Row Level Security).

create table if not exists public.rumbo_datos (
  usuario     uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  sal         text not null,                       -- sal para sacar la clave de la contraseña (no es secreta)
  datos       text not null,                       -- cifrado
  version     bigint not null default 1,
  actualizado timestamptz not null default now(),
  constraint rumbo_tamano check (length(datos) < 8000000)
);

alter table public.rumbo_datos enable row level security;

drop policy if exists "rumbo leer lo mio" on public.rumbo_datos;
drop policy if exists "rumbo crear lo mio" on public.rumbo_datos;
drop policy if exists "rumbo cambiar lo mio" on public.rumbo_datos;
drop policy if exists "rumbo borrar lo mio" on public.rumbo_datos;

create policy "rumbo leer lo mio"    on public.rumbo_datos for select to authenticated using (usuario = auth.uid());
create policy "rumbo crear lo mio"   on public.rumbo_datos for insert to authenticated with check (usuario = auth.uid());
create policy "rumbo cambiar lo mio" on public.rumbo_datos for update to authenticated using (usuario = auth.uid()) with check (usuario = auth.uid());
create policy "rumbo borrar lo mio"  on public.rumbo_datos for delete to authenticated using (usuario = auth.uid());

revoke all on public.rumbo_datos from anon;
grant select, insert, update, delete on public.rumbo_datos to authenticated;
