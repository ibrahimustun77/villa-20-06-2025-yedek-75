-- Storage: only admins may upload, change or delete files.
--
-- Before this, most write policies on storage.objects applied to the role
-- "public" with only a bucket check, so anyone with the site's public key
-- (anon) could upload, overwrite or delete files in gallery, media-library,
-- slider-images, contact_icons and map_images. The slider_images / villa_images
-- ones allowed any signed-in user.
--
-- This replaces all 26 write policies with three admin-only ones that use the
-- same public.is_admin_user() check as the table RLS. Read (SELECT) policies
-- are left untouched, so every image on the site keeps loading.
--
-- Run it once in Supabase > SQL Editor. It runs in one transaction: if any
-- statement fails, nothing changes.

BEGIN;

-- 1. Drop the old write policies (names as listed by pg_policies)
DROP POLICY IF EXISTS "Allow authenticated delete" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated delete on media library" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated delete on media-library" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated delete on slider-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated insert" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated insert on media library" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated insert on media-library" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated insert on slider-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated update" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated update on media library" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated update on media-library" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated update on slider-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to manage villa images" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to upload villa images" ON storage.objects;
DROP POLICY IF EXISTS "Allow deletions from contact icons" ON storage.objects;
DROP POLICY IF EXISTS "Allow public delete access on map images" ON storage.objects;
DROP POLICY IF EXISTS "Allow public insert access on map images" ON storage.objects;
DROP POLICY IF EXISTS "Allow public update access on map images" ON storage.objects;
DROP POLICY IF EXISTS "Allow updates to contact icons" ON storage.objects;
DROP POLICY IF EXISTS "Allow uploads to contact icons" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete slider images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete villa images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update slider images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update villa images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload slider images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload villa images" ON storage.objects;

-- 2. Admin-only write access to the site's buckets
CREATE POLICY "Admins can upload site files" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id IN ('gallery', 'media-library', 'slider-images', 'slider_images',
                  'contact_icons', 'map_images', 'villa_images', 'villa-images')
    AND public.is_admin_user()
  );

CREATE POLICY "Admins can update site files" ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id IN ('gallery', 'media-library', 'slider-images', 'slider_images',
                  'contact_icons', 'map_images', 'villa_images', 'villa-images')
    AND public.is_admin_user()
  )
  WITH CHECK (
    bucket_id IN ('gallery', 'media-library', 'slider-images', 'slider_images',
                  'contact_icons', 'map_images', 'villa_images', 'villa-images')
    AND public.is_admin_user()
  );

CREATE POLICY "Admins can delete site files" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id IN ('gallery', 'media-library', 'slider-images', 'slider_images',
                  'contact_icons', 'map_images', 'villa_images', 'villa-images')
    AND public.is_admin_user()
  );

COMMIT;

-- 3. Check: should list 8 SELECT policies for {public} and the 3 admin policies above (11 rows)
SELECT policyname, cmd, roles
FROM pg_policies
WHERE schemaname = 'storage' AND tablename = 'objects'
ORDER BY cmd, policyname;
