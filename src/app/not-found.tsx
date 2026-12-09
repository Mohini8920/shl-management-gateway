import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#514ed5]">SHL Management</p>
      <h1 className="mt-3 text-2xl font-semibold">This route is not available</h1>
      <p className="mt-3 text-sm leading-6 text-[#737987]">
        Check that the module URL is correct and that the CRM_APP_ORIGIN or HRM_APP_ORIGIN setting is configured in the Gateway deployment.
      </p>
      <Link className="mt-6 inline-block rounded-lg bg-[#514ed5] px-4 py-2.5 text-sm font-semibold text-white" href="/">
        Back to overview
      </Link>
    </main>
  );
}
