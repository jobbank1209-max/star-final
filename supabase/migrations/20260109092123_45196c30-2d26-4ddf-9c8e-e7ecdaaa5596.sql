-- Add images column to store multiple image URLs (up to 20)
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS images text[] DEFAULT '{}';

-- Update RLS policy to allow admins and managers to delete projects
DROP POLICY IF EXISTS "Admins can delete projects" ON public.projects;

CREATE POLICY "Admins and managers can delete projects" 
ON public.projects 
FOR DELETE 
USING (is_admin_or_manager(auth.uid()));