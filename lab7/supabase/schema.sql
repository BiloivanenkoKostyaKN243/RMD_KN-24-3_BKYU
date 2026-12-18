create table if not exists public.profiles (
  id uuid not null references auth.users on delete cascade,
  username text not null,
  phone text,
  primary key (id)
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'username', 'Користувач'));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create table if not exists public.products (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null,
  price numeric(10, 2) not null,
  category text not null,
  image_url text not null,
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category);

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  items jsonb not null,
  total numeric(10, 2) not null,
  phone text not null,
  address text not null,
  status text not null default 'new' check (status in ('new', 'confirmed', 'shipped', 'done', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_user_id on public.orders (user_id);
