-- Create storage bucket for project media
INSERT INTO storage.buckets (id, name, public)
VALUES ('project-media', 'project-media', true);

-- Allow anyone to view project media (public bucket)
CREATE POLICY "Anyone can view project media"
ON storage.objects FOR SELECT
USING (bucket_id = 'project-media');

-- Allow authenticated users to upload project media
CREATE POLICY "Authenticated users can upload project media"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'project-media' AND auth.role() = 'authenticated');

-- Allow authenticated users to update their uploads
CREATE POLICY "Authenticated users can update project media"
ON storage.objects FOR UPDATE
USING (bucket_id = 'project-media' AND auth.role() = 'authenticated');

-- Allow admins and managers to delete project media
CREATE POLICY "Admins and managers can delete project media"
ON storage.objects FOR DELETE
USING (bucket_id = 'project-media' AND public.is_admin_or_manager(auth.uid()));

-- Add video_url column to projects table
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS video_url TEXT;