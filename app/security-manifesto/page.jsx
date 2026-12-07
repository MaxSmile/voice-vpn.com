import Link from "next/link";

import { buildPageMetadata } from "../_lib/metadata";

export const metadata = buildPageMetadata({
  title: "Security Manifesto",
  description:
    "Voice VPN's security and privacy commitments: no accounts, no browsing logs, minimal data, transparent controls, and continuous security improvement.",
  path: "/security-manifesto",
  imageAlt: "Voice VPN security manifesto social preview",
});

const principles = [
  {
    title: "No accounts by design",
    body: "Voice VPN is built so you can connect without creating an account, sharing an email address, or attaching your VPN use to a personal profile. Fewer identifiers means less data to protect, less data to lose, and less data that can be misused.",
  },
  {
    title: "No browsing activity logs",
    body: "We do not deliberately record the websites you visit, DNS lookups you make, apps you use through the tunnel, or the contents of your traffic. The service is designed to move encrypted traffic, not build a record of your online life.",
  },
  {
    title: "Data minimization",
    body: "Some technical data is necessary to operate a VPN, keep servers healthy, prevent abuse, and troubleshoot failures. We keep that operational data limited to what is needed for reliability and security, and we avoid collecting personal details that are not required for the product to work.",
  },
  {
    title: "Transparent user choice",
    body: "Voice VPN should be understandable at the point of use. Server selection, connection status, credits, downloads, support, privacy terms, and diagnostics should be visible without forcing users through hidden flows or unclear consent screens.",
  },
  {
    title: "Security as ongoing work",
    body: "VPN security is not a one-time claim. We treat security as continuous engineering work: improving server health checks, strengthening release automation, reviewing operational risks, and responding quickly when bugs or vulnerabilities are found.",
  },
  {
    title: "Compliance without overcollection",
    body: "We aim to respect applicable privacy obligations such as GDPR and CCPA principles while keeping the product privacy-first. Compliance should not become an excuse to gather more user data than the service needs.",
  },
];

export default function SecurityManifestoPage() {
  return (
    <main className="min-h-screen bg-[var(--brand-navy)] text-white">
      <section className="max-w-5xl mx-auto px-6 pt-14 pb-10 text-center">
        <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.22em] text-[var(--brand-cyan)]">
          Security manifesto
        </div>
        <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight">
          Privacy first, by architecture.
        </h1>
        <p className="mt-4 text-[var(--brand-gray)] leading-relaxed max-w-3xl mx-auto">
          Voice VPN is built around a simple belief: a VPN should protect people without asking
          them to become the product. We go further with a no-accounts strategy, no browsing logs,
          minimal operational data, and clear user controls.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-10">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Our security position</h2>
          <div className="mt-4 space-y-4 text-sm sm:text-base text-[var(--brand-gray)] leading-relaxed">
            <p>
              Voice VPN exists to provide private, encrypted access to the internet with as little
              personal data as possible. We do not want users to trade privacy for convenience, and
              we do not believe a VPN needs an account database to deliver a useful connection.
            </p>
            <p>
              The service may process limited technical information during active operation, such
              as data needed to route traffic, keep servers available, measure client-side latency,
              exclude unhealthy servers, and prevent abuse. That operational layer is intentionally
              separate from the content of your traffic and your browsing activity.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-2xl bg-[var(--brand-dark)] border border-white/5 p-6"
            >
              <h2 className="text-xl font-semibold">{principle.title}</h2>
              <p className="mt-3 text-sm text-[var(--brand-gray)] leading-relaxed">
                {principle.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-10">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-8">
          <h2 className="text-2xl font-bold">What we avoid</h2>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[var(--brand-gray)]">
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              No mandatory email or phone sign-up.
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              No intentional logging of visited websites.
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              No sale of personal information.
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              No advertising profiles built from VPN traffic.
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="rounded-2xl bg-[var(--brand-dark)] border border-white/5 p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Trust, plainly stated</h2>
          <div className="mt-4 space-y-4 text-sm sm:text-base text-[var(--brand-gray)] leading-relaxed">
            <p>
              We want Voice VPN to earn trust through product choices, not slogans. That means
              accountless access where possible, privacy-minded defaults, health-ranked server
              selection, public release information, and clear policies that users can actually
              understand.
            </p>
            <p>
              This manifesto is a practical commitment, not a replacement for the formal privacy
              policy. For more detail on website and service data handling, read the{" "}
              <Link href="/privacy" className="text-[var(--brand-cyan)] hover:underline">
                Voice VPN privacy page
              </Link>
              .
            </p>
          </div>

          <div className="mt-6 text-sm">
            <Link href="/" className="text-[var(--brand-cyan)] hover:underline">
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
