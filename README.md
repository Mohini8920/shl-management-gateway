# SHL Management Gateway

The Gateway is the public entry point for Social House Learning CRM and HRM.
It keeps all three applications in separate repositories and routes requests
to the existing CRM and HRM Vercel deployments. It does not duplicate their
pages, databases, or authentication systems.

## Architecture

- Gateway: Next.js App Router deployed as the main Vercel project.
- CRM: independent Next.js deployment, served through `/crm`.
- HRM: independent Next.js deployment, served through `/hrm`.
- Next.js external rewrites proxy each path to its configured application
  origin. This avoids iframes and preserves direct URLs, refreshes, static
  assets, and application-owned routes.
- `CRM_APP_ORIGIN` and `HRM_APP_ORIGIN` are the applications' deployed
  HTTPS origins, not their Git repository URLs; the source repositories are
  not runtime routing targets.
- CRM and HRM must be built with `NEXT_PUBLIC_BASE_PATH=/crm` and
  `NEXT_PUBLIC_BASE_PATH=/hrm`, respectively. Their existing Supabase OAuth
  and callback handlers remain in those applications.
- The Gateway reads the same Supabase Auth cookie using the shared project URL
  and public key. It does not create an auth provider, organization, or profile.

## Local development

1. Copy `.env.example` to `.env.local`.
2. Set `CRM_APP_ORIGIN` and `HRM_APP_ORIGIN` to the local origins where the
   independent app servers are running, for example `http://localhost:4000`
   and `http://localhost:4100`. These values are origins only.
   Start each app with its matching `NEXT_PUBLIC_BASE_PATH` and set
   `NEXT_PUBLIC_APP_ORIGIN` to the Gateway's local origin so redirects remain
   on the Gateway domain.
3. Set the same `NEXT_PUBLIC_SUPABASE_URL` and
   `NEXT_PUBLIC_SUPABASE_ANON_KEY` used by CRM and HRM. A publishable key can
   be used as `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` instead.
4. Start this app with `npm install` and `npm run dev`. Open the Gateway's
   local URL; `/crm/*` and `/hrm/*` are proxied to their respective servers.

If an app origin is not configured, its link is disabled and the Gateway
shows which environment variable is missing. No sample data is displayed.

## Vercel deployment

Deploy all three repositories as separate Vercel projects:

1. Deploy CRM and HRM independently. Set the shared Supabase public
   environment variables in both projects. Set `NEXT_PUBLIC_BASE_PATH=/crm`
   in CRM and `/hrm` in HRM. Set `NEXT_PUBLIC_APP_ORIGIN` in each app to the
   Gateway's canonical HTTPS origin so auth redirects return to the shared
   domain. Ensure the upstream Vercel deployments are reachable by the Gateway
   rewrites; deployment protection can block proxy requests.
2. Deploy this repository as the main Vercel project and assign the SHL
   Management domain to it. Set `CRM_APP_ORIGIN` and `HRM_APP_ORIGIN` to the
   origins of the corresponding production Vercel deployments (no path or
   trailing route). Set the same Supabase URL and public key for the account
   display. Do not configure service-role keys.
3. In Supabase **Authentication → URL Configuration**, allow the Gateway
   callbacks `https://<gateway-domain>/crm/auth/callback` and
   `https://<gateway-domain>/hrm/auth/callback`. Keep the Google OAuth
   provider's authorized redirect URI set to the Supabase callback URL shown
   in the Supabase dashboard.
4. If direct access through the individual app deployment domains is also
   required, allow those callback URLs separately. Test sign-in, sign-out,
   server actions, static assets, and refresh behavior through the Gateway
   domain before rollout.

Vercel detects the Next.js project automatically; the application rewrites
are defined in `next.config.ts`. No deployment has been triggered by this
repository change.

## Checks

```sh
npm run lint
npx tsc --noEmit
npm run build
```
