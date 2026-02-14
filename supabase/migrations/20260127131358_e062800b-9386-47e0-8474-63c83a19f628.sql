-- Fix RLS policies for all modules

-- =====================
-- COMPLAINTS TABLE
-- =====================

-- Drop existing policies
DROP POLICY IF EXISTS "Admin and manager can insert complaints" ON public.complaints;
DROP POLICY IF EXISTS "Admin and manager can update complaints" ON public.complaints;
DROP POLICY IF EXISTS "Admin can delete complaints" ON public.complaints;
DROP POLICY IF EXISTS "Staff and above can view complaints" ON public.complaints;

-- Create new policies with proper permissions
-- Staff and above can view complaints
CREATE POLICY "Staff and above can view complaints"
ON public.complaints FOR SELECT
USING (is_staff_or_above(auth.uid()));

-- Admin, manager, and staff can insert complaints
CREATE POLICY "Admin manager staff can insert complaints"
ON public.complaints FOR INSERT
WITH CHECK (is_staff_or_above(auth.uid()));

-- Admin, manager, and staff can update complaints
CREATE POLICY "Admin manager staff can update complaints"
ON public.complaints FOR UPDATE
USING (is_staff_or_above(auth.uid()));

-- Admin and manager can delete complaints
CREATE POLICY "Admin and manager can delete complaints"
ON public.complaints FOR DELETE
USING (is_admin_or_manager(auth.uid()));

-- =====================
-- REPORTS TABLE
-- =====================

-- Drop existing policies
DROP POLICY IF EXISTS "Admin and manager can update reports" ON public.reports;
DROP POLICY IF EXISTS "Admin can delete reports" ON public.reports;
DROP POLICY IF EXISTS "Admin, manager, staff can insert reports" ON public.reports;
DROP POLICY IF EXISTS "Staff and above can view reports" ON public.reports;

-- Create new policies with proper permissions
-- Staff and above can view reports
CREATE POLICY "Staff and above can view reports"
ON public.reports FOR SELECT
USING (is_staff_or_above(auth.uid()));

-- Admin, manager, and staff can insert reports
CREATE POLICY "Admin manager staff can insert reports"
ON public.reports FOR INSERT
WITH CHECK (is_staff_or_above(auth.uid()));

-- Admin, manager, and staff can update reports
CREATE POLICY "Admin manager staff can update reports"
ON public.reports FOR UPDATE
USING (is_staff_or_above(auth.uid()));

-- Admin and manager can delete reports
CREATE POLICY "Admin and manager can delete reports"
ON public.reports FOR DELETE
USING (is_admin_or_manager(auth.uid()));

-- =====================
-- PROJECTS TABLE
-- =====================

-- Drop existing policies and recreate with correct permissions
DROP POLICY IF EXISTS "Anyone can view projects" ON public.projects;
DROP POLICY IF EXISTS "Admin, manager, staff can insert projects" ON public.projects;
DROP POLICY IF EXISTS "Admin, manager, staff can update projects" ON public.projects;
DROP POLICY IF EXISTS "Admin and manager can delete projects" ON public.projects;

-- Anyone can view projects (for public gallery)
CREATE POLICY "Anyone can view projects"
ON public.projects FOR SELECT
USING (true);

-- Staff and above can insert projects
CREATE POLICY "Staff and above can insert projects"
ON public.projects FOR INSERT
WITH CHECK (is_staff_or_above(auth.uid()));

-- Staff and above can update projects
CREATE POLICY "Staff and above can update projects"
ON public.projects FOR UPDATE
USING (is_staff_or_above(auth.uid()));

-- Admin and manager can delete projects
CREATE POLICY "Admin and manager can delete projects"
ON public.projects FOR DELETE
USING (is_admin_or_manager(auth.uid()));