import type { ReactNode } from "react";
import { Nav } from "@/components/nav";

export function LegalPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1 bg-paper-soft px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-blue">
            Tripweave · Last updated December 4, 2026
          </p>
          <h1 className="mt-4 font-display text-4xl text-navy sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{description}</p>

          <div className="mt-10 space-y-8 rounded-3xl border border-line bg-white p-6 shadow-[0_20px_55px_rgba(77,54,15,0.08)] sm:p-10">
            {children}

            <section className="border-t border-line pt-7">
              <h2 className="font-display text-xl text-navy">Business details</h2>
              <address className="mt-3 not-italic leading-relaxed text-ink-soft">
                Tripweave
                <br />
                13 Jayeola Street, Adeoyo, Ibadan (200211)
                <br />
                Business registration: RC - 9839461
              </address>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
