import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CircleAlert,
  ContactRound,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import { getGatewayUser } from "@/lib/supabase/server";

export const instant = false;

const modules = [
  {
    key: "crm",
    title: "Customer Relationship Management",
    subtitle: "Leads, contacts, companies, deals, and engagement.",
    href: "/crm/dashboard",
    icon: ContactRound,
    origin: process.env.CRM_APP_ORIGIN?.trim() || null,
  },
  {
    key: "hrm",
    title: "Human Resource Management",
    subtitle: "Employees, attendance, leave, departments, and holidays.",
    href: "/hrm/dashboard",
    icon: BriefcaseBusiness,
    origin: process.env.HRM_APP_ORIGIN?.trim() || null,
  },
];

export default async function GatewayHomePage() {
  await connection();
  const session = await getGatewayUser();
  const crmConfigured = Boolean(process.env.CRM_APP_ORIGIN?.trim());
  const hrmConfigured = Boolean(process.env.HRM_APP_ORIGIN?.trim());
  const signInHref = crmConfigured
    ? "/crm/login"
    : hrmConfigured
      ? "/hrm/login"
      : null;

  return (
    <div className="min-h-screen md:flex">
      <aside className="border-b border-[var(--line)] bg-white md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col md:border-b-0 md:border-r">
        <Link aria-label="SHL Management home" className="flex items-center gap-3 px-5 py-5" href="/">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--purple)] text-sm font-bold text-white">
            SH
          </span>
          <span>
            <span className="block text-sm font-semibold">SHL Management</span>
            <span className="mt-0.5 block text-xs text-[var(--muted)]">Social House Learning</span>
          </span>
        </Link>

        <nav aria-label="Applications" className="flex gap-2 overflow-x-auto px-3 pb-3 md:block md:flex-1 md:space-y-1 md:overflow-y-auto md:px-3 md:pt-5">
          <span className="hidden px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9a9eaa] md:block">
            Applications
          </span>
          <Link className="flex shrink-0 items-center gap-3 rounded-lg bg-[var(--purple-soft)] px-3 py-2.5 text-sm font-semibold text-[var(--purple)]" href="/">
            <LayoutDashboard size={17} /> Overview
          </Link>
          {modules.map(({ key, href, icon: Icon, origin }) => {
            const configured = Boolean(origin);
            return configured ? (
              <a className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#646a78] transition hover:bg-[#f3f2ff] hover:text-[var(--purple)]" href={href} key={key}>
                <Icon size={17} /> {key.toUpperCase()}
              </a>
            ) : (
              <span aria-disabled="true" className="flex shrink-0 cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#a2a6b0]" key={key}>
                <Icon size={17} /> {key.toUpperCase()}
              </span>
            );
          })}
        </nav>

        <div className="hidden border-t border-[var(--line)] p-4 text-xs text-[var(--muted)] md:block">
          Independent CRM and HRM applications, connected through one gateway.
        </div>
      </aside>

      <main className="min-w-0 flex-1 md:ml-64">
        <header className="flex min-h-[68px] items-center justify-between gap-4 border-b border-[var(--line)] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
            <Building2 size={16} />
            <span>Workspace overview</span>
          </div>
          <div aria-label="User profile" className="flex max-w-[60%] items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--purple-soft)] text-xs font-semibold text-[var(--purple)]">
              {session.status === "ready" && session.email
                ? session.email.slice(0, 1).toUpperCase()
                : "U"}
            </span>
            <div className="min-w-0 text-right">
              {session.status === "ready" && session.email ? (
                <p className="truncate text-xs font-semibold">{session.email}</p>
              ) : session.status === "error" ? (
                <p className="text-xs font-medium text-amber-700">Session could not be verified</p>
              ) : session.status === "unconfigured" ? (
                <p className="text-xs font-medium text-amber-700">Auth configuration required</p>
              ) : (
                <p className="text-xs text-[var(--muted)]">Not signed in</p>
              )}
              {session.status === "ready" && session.email && (
                <p className="mt-0.5 text-[10px] text-[var(--muted)]">Shared SHL account</p>
              )}
            </div>
            {session.status === "ready" && session.email && (
              <ShieldCheck aria-label="Supabase session verified" className="shrink-0 text-emerald-600" size={16} />
            )}
          </div>
        </header>

        <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-medium text-[#828795]">SHL Management / Overview</p>
          <h1 className="mt-2 text-[27px] font-semibold tracking-[-0.04em] sm:text-3xl">Welcome to SHL Management</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
            Open the CRM or HRM workspace. Each application keeps its own routes and data while sharing this website and Supabase sign-in.
          </p>

          {session.status === "unconfigured" && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <CircleAlert className="mt-0.5 shrink-0" size={17} />
              <p>Set the shared Supabase URL and public key in the Gateway environment to show the current account here. App authentication remains handled by CRM and HRM.</p>
            </div>
          )}

          <section aria-label="Available applications" className="mt-8 grid gap-4 lg:grid-cols-2">
            {modules.map(({ key, title, subtitle, href, icon: Icon, origin }) => (
              <article className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-[0_5px_22px_rgba(27,34,58,0.03)] sm:p-6" key={key}>
                <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--purple-soft)] text-[var(--purple)]">
                  <Icon size={20} />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--purple)]">{key}</p>
                <h2 className="mt-1 text-lg font-semibold">{title}</h2>
                <p className="mt-2 min-h-12 text-sm leading-6 text-[var(--muted)]">{subtitle}</p>
                {origin ? (
                  <Link prefetch={false} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--purple)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#403db8]" href={href}>
                    Open {key.toUpperCase()} <ArrowUpRight size={16} />
                  </Link>
                ) : (
                  <div className="mt-5 flex items-center gap-2 rounded-lg bg-[#f7f8fa] px-3 py-2.5 text-xs text-[var(--muted)]">
                    <CircleAlert size={15} /> Configure {key.toUpperCase()}_APP_ORIGIN to enable routing.
                  </div>
                )}
              </article>
            ))}
          </section>

          {session.status === "ready" && !session.email && (
            <p className="mt-5 text-xs text-[var(--muted)]">No signed-in Google account was found. Sign in through either configured module.</p>
          )}
          {session.status === "error" && (
            <p className="mt-5 text-xs text-amber-800">The shared session could not be verified. You can still open a configured module to sign in again.</p>
          )}
          {session.status === "ready" && !session.email && signInHref && (
            <Link prefetch={false} className="mt-4 inline-block text-sm font-semibold text-[var(--purple)] hover:underline" href={signInHref}>Continue to sign in</Link>
          )}
        </div>
      </main>
    </div>
  );
}
