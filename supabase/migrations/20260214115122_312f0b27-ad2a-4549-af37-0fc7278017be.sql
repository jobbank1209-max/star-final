
-- Allow admins to view all user roles (current policy already exists but let's ensure SELECT works)
-- Add a permissive SELECT policy for admins on profiles (existing is restrictive)
-- Drop and recreate as permissive

-- Make profiles SELECT policies permissive
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;

CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
TO authenticated
USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" 
ON public.profiles 
FOR SELECT 
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Make user_roles SELECT policies permissive  
DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can manage all roles" ON public.user_roles;

CREATE POLICY "Users can view their own roles" 
ON public.user_roles 
FOR SELECT 
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles" 
ON public.user_roles 
FOR ALL 
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Allow new users to self-assign viewer role (fixes signup)
CREATE POLICY "New users can self-assign viewer role"
ON public.user_roles
FOR INSERT 
TO authenticated
WITH CHECK (
  auth.uid() = user_id 
  AND role = 'viewer'
  AND NOT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = auth.uid()
  )
);
