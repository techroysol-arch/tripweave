import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy — Tripweave",
  description: "Learn what information Tripweave collects and how it is used.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This policy explains what information Tripweave uses to provide trip planning, how it may be shared with service providers, and the choices available to you."
    >
      <section>
        <h2 className="font-display text-xl text-navy">Information we collect</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft">
          <li>
            Account details: your name, email address, password (stored as a salted hash),
            and optional home city and passport country.
          </li>
          <li>
            Trip details: the requests and preferences you submit, such as destinations,
            dates, budget, traveler count, itinerary choices, and saved plans.
          </li>
          <li>
            Session and security details: an authentication cookie and technical request
            information, including an IP address where available, used for sign-in and
            rate limiting.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">How we use information</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We use this information to create and save trip plans, manage your account,
          personalize travel suggestions, provide itinerary sharing when you request it,
          protect the service from abuse, and respond to support or privacy requests.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">AI and other service providers</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          When live AI planning is enabled, your trip request and relevant details may be
          sent to OpenAI to interpret your request and generate a plan.           Weather lookups
          may send a city to Open-Meteo. Currency conversion may send currency codes and
          an amount to Frankfurter, which provides European Central
          Bank reference rates. These providers process information under their own
          privacy terms. In demo mode, sample plans are generated without a live OpenAI
          request.
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We also rely on hosting and database providers to operate the site and store
          account and trip information. We do not sell personal information.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Trip sharing</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          If you create a share link, anyone with that link may be able to view the
          itinerary and trip details shown on its page. Treat the link as public and only
          share it with people you trust. You can revoke a link from the trip workspace.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Cookies and security</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We use a first-party, HTTP-only session cookie to keep you signed in. It is
          configured to expire after 30 days and is marked secure in production. We use
          reasonable safeguards, including password hashing, but no online service can
          guarantee absolute security.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Retention and your choices</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          You can delete saved trips from the service. Depending on the laws that apply
          to you, you may also have rights to access, correct, or request deletion of
          personal information. To request account deletion or exercise a privacy right,
          write to us at the operational address below. We retain information while
          needed to provide your account and requested features, and may keep records
          when required by law or needed to address security and legal issues.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl text-navy">Changes and contact</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We may update this policy as the service changes. The date at the top indicates
          the latest revision. For questions or privacy requests, contact Tripweave using
          the business details below.
        </p>
      </section>
    </LegalPage>
  );
}
