-- Run in the SQL editor of your own Supabase project.
create table if not exists public.portfolio_visits (
  id boolean primary key default true check (id),
  total bigint not null default 0
);
insert into public.portfolio_visits (id, total) values (true, 0) on conflict (id) do nothing;
alter table public.portfolio_visits enable row level security;

create or replace function public.portfolio_visit(record_visit boolean)
returns bigint language plpgsql security definer set search_path = '' as $$
declare visit_count bigint;
begin
  if record_visit then
    update public.portfolio_visits set total = total + 1 where id = true returning total into visit_count;
  else
    select total into visit_count from public.portfolio_visits where id = true;
  end if;
  return visit_count;
end;
$$;
revoke all on function public.portfolio_visit(boolean) from public, anon, authenticated;
grant execute on function public.portfolio_visit(boolean) to service_role;
