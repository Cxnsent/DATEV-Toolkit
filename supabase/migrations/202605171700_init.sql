-- core schema (abbreviated but runnable baseline)
create table if not exists organizations (id uuid primary key default gen_random_uuid(), name text not null, created_at timestamptz default now());
create table if not exists profiles (id uuid primary key, email text not null, created_at timestamptz default now());
create table if not exists organization_members (organization_id uuid references organizations(id), user_id uuid references profiles(id), role text not null check (role in ('owner','admin','accountant','sales','viewer')), primary key (organization_id, user_id));
create table if not exists customers (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id), name text not null, buyer_type text not null, leitweg_id text, created_at timestamptz default now());
create table if not exists products (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id), name text not null, unit_price numeric(18,4) not null);
create table if not exists invoices (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id), type text not null, status text not null, number text unique, issue_date date, service_date date, customer_id uuid references customers(id), currency text not null default 'EUR');
create table if not exists invoice_items (id uuid primary key default gen_random_uuid(), invoice_id uuid not null references invoices(id), description text not null, qty numeric(18,4) not null, unit text not null, net_unit numeric(18,4) not null, tax_rate numeric(6,3) not null);
create table if not exists invoice_totals (invoice_id uuid primary key references invoices(id), total_net numeric(18,2) not null, total_tax numeric(18,2) not null, total_gross numeric(18,2) not null);
create table if not exists invoice_number_ranges (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id), doc_type text not null, pattern text not null, next_seq bigint not null default 1);
create table if not exists invoice_number_allocations (id uuid primary key default gen_random_uuid(), invoice_id uuid not null references invoices(id), range_id uuid not null references invoice_number_ranges(id), allocated_number text not null unique, created_at timestamptz default now());
create table if not exists validation_runs (id uuid primary key default gen_random_uuid(), invoice_id uuid not null references invoices(id), source text not null, created_at timestamptz default now());
create table if not exists validation_messages (id uuid primary key default gen_random_uuid(), run_id uuid not null references validation_runs(id), severity text not null, code text not null, field_path text not null, message text not null, recommendation text not null, blocking boolean not null default false);
create table if not exists e_invoice_exports (id uuid primary key default gen_random_uuid(), invoice_id uuid not null references invoices(id), format text not null, status text not null, created_at timestamptz default now());
create table if not exists e_invoice_imports (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id), file_name text not null, format text not null, status text not null, created_at timestamptz default now());
create table if not exists audit_log (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id), actor_id uuid, event text not null, entity_type text not null, entity_id uuid, metadata jsonb not null default '{}'::jsonb, created_at timestamptz default now());

alter table organizations enable row level security;
alter table customers enable row level security;
alter table invoices enable row level security;
