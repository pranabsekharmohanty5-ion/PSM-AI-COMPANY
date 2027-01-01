-- Supabase identity mapping and baseline row-level security.
-- Auth signup creates an identity row only; corporate memberships are provisioned separately.
BEGIN;
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO authenticated;

CREATE OR REPLACE FUNCTION private.sync_auth_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.users(identity_provider, identity_subject, email, display_name, status)
  VALUES ('supabase', NEW.id::text, COALESCE(NEW.email, ''),
    COALESCE(NULLIF(NEW.raw_user_meta_data ->> 'full_name',''), NULLIF(NEW.raw_user_meta_data ->> 'name',''), 'New user'),
    'active')
  ON CONFLICT (identity_provider, identity_subject) DO UPDATE SET
    email = EXCLUDED.email,
    display_name = CASE WHEN EXCLUDED.display_name <> 'New user' THEN EXCLUDED.display_name ELSE public.users.display_name END,
    updated_at = now();
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS on_auth_user_sync_psm ON auth.users;
CREATE TRIGGER on_auth_user_sync_psm AFTER INSERT OR UPDATE OF email, raw_user_meta_data ON auth.users
FOR EACH ROW EXECUTE FUNCTION private.sync_auth_user();

CREATE OR REPLACE FUNCTION private.current_internal_user_id()
RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
 SELECT u.id FROM public.users u
 WHERE u.identity_provider = 'supabase' AND u.identity_subject = (SELECT auth.uid())::text
 AND u.status = 'active' LIMIT 1
$$;
CREATE OR REPLACE FUNCTION private.has_org_role(target_org uuid, allowed_roles text[])
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
 SELECT EXISTS (SELECT 1 FROM public.memberships m
 WHERE m.organization_id = target_org AND m.user_id = private.current_internal_user_id()
 AND m.status = 'active' AND m.role = ANY(allowed_roles))
$$;
CREATE OR REPLACE FUNCTION private.can_read_division(target_org uuid, target_division uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
 SELECT private.has_org_role(target_org, ARRAY['chairman','administrator'])
 OR EXISTS (SELECT 1 FROM public.memberships m
 JOIN public.membership_divisions md ON md.membership_id=m.id AND md.organization_id=m.organization_id
 WHERE m.organization_id=target_org AND m.user_id=private.current_internal_user_id()
 AND m.status='active' AND md.division_id=target_division)
$$;
CREATE OR REPLACE FUNCTION private.can_read_department(target_org uuid, target_department uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
 SELECT private.has_org_role(target_org, ARRAY['chairman','administrator'])
 OR EXISTS (SELECT 1 FROM public.memberships m
 JOIN public.membership_departments md ON md.membership_id=m.id AND md.organization_id=m.organization_id
 WHERE m.organization_id=target_org AND m.user_id=private.current_internal_user_id()
 AND m.status='active' AND md.department_id=target_department)
$$;
GRANT EXECUTE ON FUNCTION private.current_internal_user_id() TO authenticated;
GRANT EXECUTE ON FUNCTION private.has_org_role(uuid,text[]) TO authenticated;
GRANT EXECUTE ON FUNCTION private.can_read_division(uuid,uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION private.can_read_department(uuid,uuid) TO authenticated;

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY users_read_self ON public.users FOR SELECT TO authenticated
USING (id = private.current_internal_user_id());
CREATE POLICY organizations_read_member ON public.organizations FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.memberships m WHERE m.organization_id=organizations.id
AND m.user_id=private.current_internal_user_id() AND m.status='active'));
CREATE POLICY divisions_read_scoped ON public.divisions FOR SELECT TO authenticated
USING (private.can_read_division(organization_id,id));
CREATE POLICY departments_read_scoped ON public.departments FOR SELECT TO authenticated
USING (private.can_read_department(organization_id,id));
CREATE POLICY memberships_read_self_or_admin ON public.memberships FOR SELECT TO authenticated
USING (user_id=private.current_internal_user_id()
OR private.has_org_role(organization_id,ARRAY['chairman','administrator','auditor']));
CREATE POLICY membership_divisions_read_scoped ON public.membership_divisions FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.memberships m WHERE m.id=membership_divisions.membership_id
AND m.user_id=private.current_internal_user_id() AND m.status='active')
OR private.has_org_role(organization_id,ARRAY['chairman','administrator','auditor']));
CREATE POLICY membership_departments_read_scoped ON public.membership_departments FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.memberships m WHERE m.id=membership_departments.membership_id
AND m.user_id=private.current_internal_user_id() AND m.status='active')
OR private.has_org_role(organization_id,ARRAY['chairman','administrator','auditor']));
CREATE POLICY audit_events_read_authorized ON public.audit_events FOR SELECT TO authenticated
USING (private.has_org_role(organization_id,ARRAY['chairman','administrator','auditor']));
-- Deliberately no authenticated client write policies for privileged corporate tables.
COMMIT;
