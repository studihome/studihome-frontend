-- MIGRATION 48: Admin Storage Policies for Balkon Media (site-media/balkon/*)
DROP POLICY IF EXISTS site_media_balkon_admin_insert ON storage.objects;
CREATE POLICY site_media_balkon_admin_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'balkon'
    AND (select public.is_admin())
  );

DROP POLICY IF EXISTS site_media_balkon_admin_update ON storage.objects;
CREATE POLICY site_media_balkon_admin_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'balkon'
    AND (select public.is_admin())
  )
  WITH CHECK (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'balkon'
    AND (select public.is_admin())
  );

DROP POLICY IF EXISTS site_media_balkon_admin_delete ON storage.objects;
CREATE POLICY site_media_balkon_admin_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'balkon'
    AND (select public.is_admin())
  );
