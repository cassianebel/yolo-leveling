begin;

create extension if not exists pgtap with schema extensions;

select plan(3);

-- Create sample data for this test.
create table public.t003_notes (
  owner_id uuid not null,
  body text not null
);

insert into public.t003_notes values
  ('00000000-0000-0000-0000-000000000001', 'Alice'),
  ('00000000-0000-0000-0000-000000000002', 'Bob');

-- Configure Row Level Security.
alter table public.t003_notes enable row level security;

grant select on public.t003_notes to anon, authenticated;

create policy read_own_notes on public.t003_notes
  for select to authenticated
  using (owner_id = (select auth.uid()));

-- Test 1: Signed-out users cannot read notes.
set local role anon;

select is_empty(
  'select body from public.t003_notes',
  'Signed-out users see no notes'
);

-- Test 2: Alice can only read her own note.
set local role authenticated;

set local "request.jwt.claim.sub" =
  '00000000-0000-0000-0000-000000000001';

select results_eq(
  'select body from public.t003_notes',
  $$values ('Alice'::text)$$,
  'Alice sees only her note'
);

-- Test 3: Bob can only read his own note.
set local "request.jwt.claim.sub" =
  '00000000-0000-0000-0000-000000000002';

select results_eq(
  'select body from public.t003_notes',
  $$values ('Bob'::text)$$,
  'Bob sees only his note'
);

-- Finish testing and discard the fixture.
reset role;

select * from finish();

rollback;