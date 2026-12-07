import Link from "next/link";

export default function SecurityManifestoCallout() {
  return (
    <section className="py-20 bg-[var(--brand-navy)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="overflow-hidden rounded-3xl bg-white text-[#0B1426] shadow-[0_28px_80px_-35px_rgba(0,0,0,0.65)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
            <div className="flex items-center justify-center">
              <div className="relative h-72 w-full max-w-md">
                <div className="absolute inset-4 rounded-[42%] bg-[var(--brand-cyan)]/10" />
                <div className="absolute left-12 top-4 h-60 w-44 rotate-[-5deg] rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
                  <div className="h-9 rounded-t-2xl bg-slate-100" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-24 rounded-full bg-slate-300" />
                    <div className="h-2 w-32 rounded-full bg-slate-200" />
                    <div className="h-2 w-28 rounded-full bg-slate-200" />
                    <div className="h-2 w-36 rounded-full bg-slate-200" />
                    <div className="h-2 w-24 rounded-full bg-slate-200" />
                    <div className="h-2 w-32 rounded-full bg-slate-200" />
                    <div className="mt-7 h-10 w-24 rounded-xl border-2 border-[var(--brand-cyan)]/35" />
                  </div>
                </div>
                <div className="absolute right-10 top-16 flex h-40 w-40 items-center justify-center rounded-full bg-[var(--brand-cyan)] shadow-[0_20px_50px_-20px_rgba(33,169,247,0.9)] ring-8 ring-white">
                  <svg
                    viewBox="0 0 72 72"
                    className="h-24 w-24 text-white"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M18 37.5 30.5 50 55 20"
                      stroke="currentColor"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="absolute bottom-7 left-24 h-5 w-32 rounded-full bg-[var(--brand-cyan)]/20 blur-xl" />
              </div>
            </div>

            <div className="flex flex-col justify-center py-2">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-[#0B1426]">
                Voice VPN Security Manifesto
              </h2>
              <div className="mt-6 space-y-5 text-base sm:text-lg leading-relaxed text-[#27384f]">
                <p>
                  For a deeper dive into how Voice VPN protects users, read our{" "}
                  <Link
                    href="/security-manifesto"
                    className="font-semibold text-[var(--brand-cyan)] hover:underline"
                  >
                    Security Manifesto
                  </Link>
                  . It explains our commitments to no accounts, no browsing activity logs,
                  transparent operation, and minimal data collection.
                </p>
                <p>
                  We outline how Voice VPN separates operational reliability from personal activity,
                  avoids identity-heavy sign-up flows, and keeps security work continuous as the
                  network evolves.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
