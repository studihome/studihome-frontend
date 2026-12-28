-- ============================================================================
-- MIGRATION 47: Blog Articles Single Source of Truth + Auto-Index Cooldown
-- RLS Pattern: (select public.is_admin()) | Least-Privilege Grants
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.blog_articles (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title TEXT NOT NULL CHECK (char_length(trim(title)) >= 8),
  excerpt TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Tips & Tricks',
  tags TEXT[] NOT NULL DEFAULT '{}'::TEXT[],
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_indexed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_blog_articles_status_created
  ON public.blog_articles (status, created_at DESC);

CREATE OR REPLACE FUNCTION public.set_blog_articles_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$ BEGIN NEW.updated_at := now(); RETURN NEW; END; $$;

DROP TRIGGER IF EXISTS trg_blog_articles_updated_at ON public.blog_articles;
CREATE TRIGGER trg_blog_articles_updated_at
  BEFORE UPDATE ON public.blog_articles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_blog_articles_updated_at();

ALTER TABLE public.blog_articles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS blog_articles_select_policy ON public.blog_articles;
CREATE POLICY blog_articles_select_policy ON public.blog_articles
  FOR SELECT TO anon, authenticated
  USING (status = 'published' OR (select public.is_admin()));

DROP POLICY IF EXISTS blog_articles_insert_admin ON public.blog_articles;
CREATE POLICY blog_articles_insert_admin ON public.blog_articles
  FOR INSERT TO authenticated
  WITH CHECK ((select public.is_admin()));

DROP POLICY IF EXISTS blog_articles_update_admin ON public.blog_articles;
CREATE POLICY blog_articles_update_admin ON public.blog_articles
  FOR UPDATE TO authenticated
  USING ((select public.is_admin()))
  WITH CHECK ((select public.is_admin()));

DROP POLICY IF EXISTS blog_articles_delete_admin ON public.blog_articles;
CREATE POLICY blog_articles_delete_admin ON public.blog_articles
  FOR DELETE TO authenticated
  USING ((select public.is_admin()));

REVOKE ALL ON TABLE public.blog_articles FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.blog_articles TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE public.blog_articles TO authenticated;
