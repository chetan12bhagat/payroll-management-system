-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- USERS (Managed by Supabase Auth, but we might need a public profile table)
-- We will rely on auth.users for authentication.

-- EMPLOYEES
create table employees (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id), -- Link to auth user if they have login access
  first_name text not null,
  last_name text not null,
  email text unique not null,
  phone text,
  designation text not null,
  department text not null,
  date_of_joining date not null,
  status text check (status in ('Active', 'Inactive', 'Probation')) default 'Active',
  avatar_url text,
  employee_code text unique,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- SALARY STRUCTURES
create table salary_structures (
  id uuid primary key default uuid_generate_v4(),
  employee_id uuid references employees(id) on delete cascade unique,
  basic_salary numeric not null default 0,
  hra numeric not null default 0,
  da numeric not null default 0,
  ta numeric not null default 0,
  other_allowances numeric not null default 0,
  pf_percentage numeric not null default 12,
  tax_percentage numeric not null default 0,
  professional_tax numeric not null default 0,
  gross_salary numeric generated always as (basic_salary + hra + da + ta + other_allowances) stored,
  created_at timestamp with time zone default now()
);

-- ATTENDANCE
create table attendance (
  id uuid primary key default uuid_generate_v4(),
  employee_id uuid references employees(id) on delete cascade,
  date date not null,
  check_in time,
  check_out time,
  status text check (status in ('Present', 'Absent', 'Late', 'On Leave', 'Half Day')),
  working_hours numeric, -- Calculated hours
  created_at timestamp with time zone default now(),
  unique(employee_id, date)
);

-- LEAVES
create table leaves (
  id uuid primary key default uuid_generate_v4(),
  employee_id uuid references employees(id) on delete cascade,
  leave_type text check (leave_type in ('Sick', 'Casual', 'Earned', 'Unpaid')),
  start_date date not null,
  end_date date not null,
  total_days numeric not null,
  reason text,
  status text check (status in ('Pending', 'Approved', 'Rejected')) default 'Pending',
  approver_id uuid references employees(id), -- Admin/Manager who approved
  created_at timestamp with time zone default now()
);

-- PAYROLL RUNS
create table payroll_runs (
  id uuid primary key default uuid_generate_v4(),
  month text not null, -- Format: 'YYYY-MM'
  status text check (status in ('Draft', 'For Review', 'Completed', 'Locked')) default 'Draft',
  total_employees integer default 0,
  total_cost numeric default 0,
  generated_at timestamp with time zone,
  created_at timestamp with time zone default now(),
  unique(month)
);

-- PAYROLL ENTRIES (Individual employee payroll for a run)
create table payroll_entries (
  id uuid primary key default uuid_generate_v4(),
  payroll_run_id uuid references payroll_runs(id) on delete cascade,
  employee_id uuid references employees(id) on delete cascade,
  basic_salary numeric,
  hra numeric,
  da numeric,
  ta numeric,
  allowances numeric,
  gross_earnings numeric,
  pf_deduction numeric,
  tax_deduction numeric,
  professional_tax numeric,
  total_deductions numeric,
  net_salary numeric,
  payslip_url text, -- URL to PDF in storage
  status text check (status in ('Pending', 'Generated', 'Sent')) default 'Pending',
  created_at timestamp with time zone default now(),
  unique(payroll_run_id, employee_id)
);

-- PAYSLIPS (Optional separate table, but usually linked to payroll_entries)
-- We can query payroll_entries for payslips.

-- RLS POLICIES

-- Enable RLS
alter table employees enable row level security;
alter table salary_structures enable row level security;
alter table attendance enable row level security;
alter table leaves enable row level security;
alter table payroll_runs enable row level security;
alter table payroll_entries enable row level security;

-- Policies (Simplified for initial setup, refine as needed)

-- Employees: Read all (for directory), Write (Admin only)
create policy "Employees viewable by authenticated users" on employees
  for select using (auth.role() = 'authenticated');

create policy "Employees editable by admins" on employees
  for all using (auth.jwt() ->> 'email' = 'admin@payrollpro.com'); -- Simple admin check for now

-- Salary: Read own, Admin all
create policy "Salary viewable by owner and admin" on salary_structures
  for select using (
    auth.uid() in (select user_id from employees where id = employee_id) or
    auth.jwt() ->> 'email' = 'admin@payrollpro.com'
  );

-- Attendance: Read own, Admin all. Write own (Check-in/out)
create policy "Attendance viewable by owner and admin" on attendance
  for select using (
    auth.uid() in (select user_id from employees where id = employee_id) or
    auth.jwt() ->> 'email' = 'admin@payrollpro.com'
  );
  
create policy "Attendance insertable by owner" on attendance
  for insert with check (
    auth.uid() in (select user_id from employees where id = employee_id)
  );

create policy "Attendance updatable by owner" on attendance
  for update using (
    auth.uid() in (select user_id from employees where id = employee_id)
  );

-- Leaves: Read own, Admin all. Insert own. Update (Approve/Reject) Admin only.
create policy "Leaves viewable by owner and admin" on leaves
  for select using (
    auth.uid() in (select user_id from employees where id = employee_id) or
    auth.jwt() ->> 'email' = 'admin@payrollpro.com'
  );

create policy "Leaves insertable by owner" on leaves
  for insert with check (
    auth.uid() in (select user_id from employees where id = employee_id)
  );

create policy "Leaves updatable by admin" on leaves
  for update using (auth.jwt() ->> 'email' = 'admin@payrollpro.com');

-- Payroll: Read own (entries), Admin all (runs and entries)
create policy "Payroll runs viewable by admin" on payroll_runs
  for all using (auth.jwt() ->> 'email' = 'admin@payrollpro.com');

create policy "Payroll entries viewable by owner and admin" on payroll_entries
  for select using (
    auth.uid() in (select user_id from employees where id = employee_id) or
    auth.jwt() ->> 'email' = 'admin@payrollpro.com'
  );

-- STORAGE BUCKETS
-- You need to create 'avatars' and 'payslips' buckets in Supabase dashboard manually or via API.
