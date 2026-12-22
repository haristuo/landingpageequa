-- Only counters for public calculator paths. No submissions or visitor identifiers.
begin;
create schema equa_web_stats;
revoke all on schema equa_web_stats from public, anon, authenticated;
create table equa_web_stats.daily (
  day date not null,
  lang text not null check (lang in ('de','en')),
  page text not null check (page in (
    'spritkosten-teilen','ferienhaus-kosten','festival-kosten','skiurlaub-kosten',
    'camping-kosten','taxi-teilen','geschenk-aufteilen','geburtstag','grillabend',
    'einkauf-teilen','umzugskosten','sportplatz-kosten','brunch','lieferdienst',
    'nebenkosten-wg','kosten-nach-einkommen','kosten-prozentual-teilen',
    'kosten-nach-anteilen','personennaechte','fahrtkostenrechner','trinkgeldrechner',
    'pfand-rechner','reisekasse','rechner','reisen','paare','wg','restaurant',
    'miete','splitwise-alternative','tricount-alternative'
  )),
  step text not null check (step in ('start','result','share')),
  hits bigint not null default 1,
  primary key (day, lang, page, step)
);
alter table equa_web_stats.daily enable row level security;
revoke all on table equa_web_stats.daily from public, anon, authenticated;
create function public.equa_web_count(p_lang text, p_page text, p_step text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into equa_web_stats.daily as d (day,lang,page,step)
  values ((now() at time zone 'Europe/Berlin')::date,p_lang,p_page,p_step)
  on conflict (day,lang,page,step) do update set hits=d.hits+1;
$$;
revoke all on function public.equa_web_count(text,text,text) from public, anon, authenticated;
grant execute on function public.equa_web_count(text,text,text) to anon;
-- Exercise the counter in a subtransaction. No synthetic observations persist.
do $$
begin
  begin
    perform public.equa_web_count('de','rechner','start');
    perform public.equa_web_count('de','rechner','start');
    if (select sum(hits) from equa_web_stats.daily) is distinct from 2::numeric then
      raise exception 'counter test failed';
    end if;
    raise sqlstate 'P8001';
  exception when sqlstate 'P8001' then null;
  end;
  if exists (select 1 from equa_web_stats.daily)
     or has_schema_privilege('anon','equa_web_stats','usage')
     or has_table_privilege('anon','equa_web_stats.daily','select')
     or has_table_privilege('authenticated','equa_web_stats.daily','select')
     or not has_function_privilege('anon','public.equa_web_count(text,text,text)','execute')
     or has_function_privilege('authenticated','public.equa_web_count(text,text,text)','execute')
     then raise exception 'check permissions'; end if;
end $$;
notify pgrst, 'reload schema';
commit;
select 'Equa daily counters ready' as status, count(*) as stored_rows from equa_web_stats.daily;
