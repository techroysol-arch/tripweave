import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service — Tripweave",
  description: "Read the terms for using Tripweave's travel-planning service.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="These terms apply when you access Tripweave or use its trip-planning features. By using the service, you agree to follow them."
    >
      <section>
        <h2 className="font-display text-xl text-navy">Using Tripweave</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Tripweave helps you organize travel ideas, budgets, and itineraries. You must
          provide accurate information, keep your sign-in credentials private, and use the
          service only for lawful purposes. You are responsible for activity carried out
          through your account.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Plans, estimates, and travel advice</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Trip plans may be generated with AI and can contain errors or outdated
          information. Prices, schedules, availability, weather, local conditions, and
          entry or visa requirements can change. Estimates are not quotes, reservations,
          or guarantees. Independently confirm important details with airlines, hotels,
          official government sources, and other relevant providers before making
          decisions or traveling.
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Tripweave does not book travel or issue tickets, visas, or other travel
          documents. The service is for planning and general information only; it is not
          legal, immigration, financial, or safety advice.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Your content and shared trips</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          You remain responsible for the trip requests and other content you submit. You
          confirm that you have the right to provide it and allow Tripweave to process,
          store, and display it as needed to provide the service and features you choose.
          If you create a share link, the linked itinerary may be viewed by anyone who
          obtains that link until you revoke it.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Third-party services</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          The service may rely on third-party AI, weather, currency, hosting, and database
          providers. Their services are subject to their own terms and may be unavailable
          or change independently of Tripweave. Any booking or purchase you make with a
          third party is between you and that provider.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Our service and intellectual property</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Tripweave and its licensors retain rights in the service, its software, brand,
          and original site materials. We grant you a limited, personal, non-transferable
          right to use the service for trip planning while these terms apply. Do not copy,
          disrupt, reverse engineer, or misuse the service except where applicable law
          permits.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Availability and liability</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We may change, suspend, or discontinue features and may restrict access when
          necessary to protect the service or comply with law. To the extent permitted by
          applicable law, Tripweave is not responsible for indirect losses or for decisions
          made in reliance on unverified plans, estimates, or third-party information.
          Nothing in these terms limits liability or rights that cannot legally be
          excluded.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Updates and contact</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We may revise these terms as the service evolves. Revised terms apply from the
          stated effective date; where required, we will provide notice. Continued use
          after that date means you accept the revised terms to the extent allowed by law.
          Questions about these terms can be sent to Tripweave at the business address
          below.
        </p>
      </section>
    </LegalPage>
  );
}
