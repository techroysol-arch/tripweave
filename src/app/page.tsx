import "./benefits.css";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Icon } from "@/components/icon";
import { getCurrentUser } from "@/lib/auth";
import { Faq } from "@/components/landing/faq";
import { DestinationRail } from "@/components/landing/destination-rail";
import { TeamAvatar } from "@/components/landing/team-avatar";
import { Wave } from "@/components/landing/wave";
import { CountUp } from "@/components/landing/count-up";
import { TEAM } from "@/lib/team";

/** Page gutter from the design's `.shell`: 1280px max, 32px gutters. */
function Shell({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`mx-auto w-[min(100%-48px,1280px)] ${className ?? ""}`}>{children}</div>
  );
}

function CenterHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="text-center">
      <span className="text-[0.68rem] font-black tracking-wide text-blue">{eyebrow}</span>
      <h2 className="mt-2 font-display text-[1.85rem] leading-[1.1] sm:text-[2.25rem]">{title}</h2>
      {sub && <p className="mx-auto mt-4 max-w-[650px] text-[0.98rem] text-ink-soft">{sub}</p>}
    </div>
  );
}

const PROOF = [
  ["auto_fix_high", "Personalized", "AI Plans"],
  ["account_balance_wallet", "Budget-Aware", "Recommendations"],
  ["verified", "Visa", "Guidance"],
  ["checklist", "Smart", "Itineraries"],
  ["public", "Built for Travelers", "Worldwide"],
] as const;

const BUILD_STEPS = [
  "Destination selected: Bali, Indonesia",
  "Flights found",
  "Hotels selected",
  "Attractions planned",
  "Restaurants added",
  "Local transport arranged",
  "Visa information ready",
  "Budget calculated",
  "10-day itinerary created",
];

const FEATURES = [
  { icon: "flight", title: "Smart Flight Finder", body: "Find flight options that align with your schedule and budget.", tone: "text-blue" },
  { icon: "king_bed", title: "Hotel Matching", body: "Recommendations tailored to your travel style and location preferences.", tone: "text-blue" },
  { icon: "bakery_dining", title: "Local Food Discovery", body: "Discover highly rated restaurants, cafes, and local favorites.", tone: "text-yellow" },
  { icon: "verified", title: "Visa Guidance", body: "Understand entry requirements, documents, and official resources before travel.", tone: "text-purple" },
  { icon: "directions_bus", title: "Local Transport", body: "Get practical recommendations for airport transfers, public transit, and getting around.", tone: "text-blue" },
  { icon: "event", title: "Dynamic Itinerary", body: "A personalized day-by-day schedule that adapts when your plans change.", tone: "text-red" },
] as const;

const STEPS = [
  { n: "1", icon: "edit", title: "Tell Us About Your Trip", lines: ["Budget", "Travel dates", "Departure city", 'Destination or "surprise me"', "Travel style"] },
  { n: "2", icon: "auto_awesome", title: "AI Builds Everything", lines: ["Flights", "Hotels", "Restaurants", "Activities", "Transport", "Visa Guidance", "Budget Breakdown"] },
  { n: "3", icon: "work", title: "Travel with Confidence", lines: ["Save your trip", "Share it", "Edit it", "Book it", "Regenerate parts instantly"] },
] as const;

const LEGEND = [
  ["Flights", "$850", "bg-blue"],
  ["Hotels", "$700", "bg-teal"],
  ["Food", "$300", "bg-yellow"],
  ["Activities", "$250", "bg-red"],
  ["Transport", "$150", "bg-purple"],
  ["Buffer", "$250", "bg-[#dfc27e]"],
] as const;

const DAY4 = [
  ["08:00", "Breakfast by the beach"],
  ["10:00", "Guided island tour"],
  ["13:00", "Seafood lunch"],
  ["15:00", "Relax at the resort"],
  ["18:30", "Sunset cruise"],
  ["21:00", "Rooftop dinner"],
] as const;

const TRADITIONAL = [
  "Search dozens of websites",
  "Compare hundreds of hotels",
  "Build itinerary manually",
  "Estimate your budget",
  "Research visa requirements",
  "Organize everything yourself",
];

const TRIPWEAVE_WAY = [
  "Start with your travel style",
  "Explore tailored options",
  "Build a day-by-day outline",
  "Keep your budget in view",
  "Find useful entry guidance",
  "Keep the details together",
];

const TRAVEL_NOTES = [
  { title: "Begin with what matters", body: "A budget, a few dates, and the kind of days you want can turn a vague idea into a useful starting point." },
  { title: "Make the details easier", body: "Keep routes, stays, activities, and estimated costs together, so comparing options feels less scattered." },
  { title: "Leave space for discovery", body: "Use a flexible itinerary as a guide, not a rulebook. The best moments often happen between the plans." },
];

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />

      <main className="flex-1">
        {/* ============================== HERO ============================== */}
        <section id="start" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#06252c] text-white">
          <Image
            src="/assets/departure.webp"
            alt=""
            fill
            preload
            sizes="(max-width: 767px) 190svh, (max-width: 1600px) 1800px, 100vw"
            className="-z-20 object-cover object-[84%_center] lg:object-[82%_center] lg:motion-safe:animate-[dawn_12s_ease-out_both]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#031b22_0%,rgba(3,26,32,.85)_34%,transparent_78%)] md:bg-[linear-gradient(90deg,rgba(2,21,27,.84),rgba(2,21,27,.44)_43%,transparent_76%),linear-gradient(0deg,rgba(2,21,27,.72),transparent_36%)]" />
          <Shell className="flex min-h-[max(680px,calc(100svh-69px))] flex-col justify-end pb-14 pt-56 md:min-h-[clamp(610px,calc(100svh-69px),940px)] md:justify-center md:pb-10 md:pt-24">
            <div className="md:my-auto">
              <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.23em] text-[#ffda91] sm:text-xs">
                <span className="h-px w-9 bg-current" />
                AI travel planner
              </div>
              <h1 id="hero-title" className="text-[clamp(2rem,11vw,5rem)] font-semibold leading-[1.02] tracking-[-.06em] md:text-[clamp(3.5rem,6.6vw,7rem)]">
                Your trip,<br />
                <em className="font-[Georgia,serif] font-normal tracking-[-.055em] text-[#ffe0a2]">woven together.</em>
              </h1>
              <p className="mt-6 max-w-[29rem] text-base leading-relaxed text-white/90 md:max-w-[min(45vw,30rem)] lg:text-lg">
                Share your dates, budget, and travel style. Tripweave turns flights, stays, and local experiences into one day-by-day itinerary.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
                <Link href="/plan" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#ffcf75] px-5 text-sm font-bold text-[#231a0c] transition hover:bg-[#ffe0a2] sm:min-h-14 sm:px-7 sm:text-base">
                  Plan My Trip <Icon name="arrow_forward" className="text-xl" />
                </Link>
                <Link href="/#how" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-[#ffda91] sm:text-base">
                  How It Works <Icon name="south" className="text-lg" />
                </Link>
              </div>
            </div>
          </Shell>
        </section>

        {/* =========================== PROOF STRIP ========================== */}
        <section aria-label="Tripweave benefits" className="benefit-band">
          <Shell>
            <ul className="benefit-route" data-reveal>
              {PROOF.map(([icon, title, detail], index) => (
                <li key={title} style={{ "--stop": index } as React.CSSProperties}>
                  <span className="benefit-icon">
                    <Icon name={icon} className="text-[calc(var(--icon-size)*0.42)]" />
                  </span>
                  <span>
                    <strong className="block font-semibold text-ink">{title}</strong>
                    {detail}
                  </span>
                </li>
              ))}
              <li className="flight-track" aria-hidden="true">
                <Icon name="flight" filled className="route-plane" />
              </li>
            </ul>
          </Shell>
          <Wave position="top" fill="#fff8e8" />
        </section>

        {/* ============================= AI AT WORK ========================= */}
        <section className="relative">
          <div className="bg-[#fff8e8] py-16 sm:py-24">
          <Shell className="grid min-h-[210px] items-center gap-8 lg:grid-cols-[0.9fr_0.82fr_40px_1.52fr]">
            <div data-reveal>
              <span className="inline-flex min-h-[22px] items-center rounded-lg border border-[#e5c782] bg-white/70 px-3.5 text-[0.68rem] font-black text-navy">
                AI AT WORK
              </span>
              <h2 className="mb-4 mt-4 max-w-[330px] font-display text-[2rem] leading-[1.08]">
                From your request to the perfect trip.
              </h2>
              <p className="max-w-[310px] text-[0.9rem] text-[#5b4b34]">
                Share what matters to you, and Tripweave will help organize a flexible
                journey around your dates, budget, and interests.
              </p>
            </div>

            <article data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties} className="min-h-[150px] rounded-2xl bg-white p-6 shadow-[0_18px_45px_rgba(12,43,97,0.08)]">
              <strong className="mb-4 block text-[0.84rem]">Your trip idea</strong>
              <p className="text-[0.98rem]">
                I have $2,500 and 10 days. Flying from Lagos. I love beaches and nightlife.
              </p>
            </article>

            <Icon name="chevron_right" className="nudge hidden justify-self-center text-2xl text-blue lg:block" />

            <article data-reveal style={{ "--reveal-delay": "240ms" } as React.CSSProperties} className="rounded-2xl bg-white px-7 py-5 shadow-[0_18px_45px_rgba(77,54,15,0.08)]">
              <strong className="mb-4 block text-[0.84rem]">Tripweave is bringing your plan together...</strong>
              <ul className="ai-sequence mb-4 grid gap-y-2.5 sm:grid-cols-2 sm:gap-x-8">
                {BUILD_STEPS.map((step) => (
                  <li key={step} className="flex items-center gap-2 text-[0.72rem]">
                    <Icon
                      name="check"
                      className="shrink-0 rounded-full bg-green p-0.5 text-[16px] text-white"
                    />
                    {step}
                  </li>
                ))}
              </ul>
              <span className="text-[0.84rem] font-black">Trip ready in 18 seconds</span>
            </article>
          </Shell>
          </div>
          <Wave position="bottom" fill="#fff8e8" />
        </section>

        {/* ============================= FEATURES =========================== */}
        <Shell className="scroll-mt-20 pb-24 pt-28 sm:pb-36 sm:pt-40">
          <div id="features" className="scroll-mt-24" data-reveal>
            <CenterHeading eyebrow="EVERYTHING YOU NEED" title="Everything you need for the perfect trip" />
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" data-reveal-stagger>
            {FEATURES.map((f) => (
              <article
                key={f.title}
                className="lift group flex min-h-[175px] flex-col items-center justify-center rounded-2xl border border-line bg-white px-4 py-8 text-center"
              >
                <Icon name={f.icon} className={`icon-pop mb-5 text-[38px] ${f.tone}`} />
                <h3 className="mb-2 text-[0.88rem] font-bold">{f.title}</h3>
                <p className="text-[0.78rem] text-[#30435d]">{f.body}</p>
              </article>
            ))}
          </div>
        </Shell>

        {/* =========================== HOW IT WORKS ========================= */}
        <Shell className="pb-24 sm:pb-36">
          <div id="how" className="scroll-mt-24" data-reveal>
            <CenterHeading eyebrow="HOW IT WORKS" title="Three simple steps to your next adventure" />
          </div>
          <div className="mt-14 grid items-center gap-6 lg:grid-cols-[1fr_44px_1fr_44px_1fr]" data-reveal>
            {STEPS.map((step, i) => (
              <div key={step.n} className="contents">
                <article className="lift group relative grid min-h-[190px] grid-cols-[36px_1fr] gap-3 overflow-hidden rounded-3xl border border-transparent bg-[#fffaf0] p-7 sm:grid-cols-[36px_1fr_62px]">
                  <span className="grid size-[30px] place-items-center rounded-full border border-blue bg-white font-black text-blue">
                    {step.n}
                  </span>
                  <div>
                    <h3 className="mb-1.5 text-[0.88rem] font-bold">{step.title}</h3>
                    <p className="text-[0.76rem] leading-relaxed">
                      {step.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </p>
                  </div>
                  <Icon
                    name={step.icon}
                    className="icon-pop absolute bottom-4 right-4 grid size-[54px] place-items-center rounded-full bg-[#fff0c8] p-3.5 text-2xl text-blue opacity-55 sm:static sm:self-end sm:opacity-100"
                  />
                </article>
                {i < STEPS.length - 1 && (
                  <Icon name="arrow_right_alt" className="nudge hidden justify-self-center text-2xl text-blue lg:block" />
                )}
              </div>
            ))}
          </div>
        </Shell>

        {/* ==================== BUDGET + ITINERARY PANELS =================== */}
        <Shell className="pb-24 sm:pb-36">
          <div
            data-reveal
            id="budget"
            className="grid scroll-mt-24 overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_24px_60px_rgba(12,43,97,0.06)] lg:grid-cols-2"
          >
            <article className="min-h-[310px] border-b border-line p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <span className="text-[0.68rem] font-black text-blue">SMART BUDGET TRACKER</span>
              <h2 className="mb-6 font-display text-[1.55rem] leading-[1.08]">
                Every dollar has a purpose
              </h2>
              <p className="mb-2 text-ink-soft">Total Budget</p>
              <strong className="mb-3 block text-[1.75rem]"><CountUp to={2500} prefix="$" /></strong>
              <small className="mb-2 block text-ink-soft">$2,250 of $2,500 estimated</small>
              <div className="mt-5 grid items-center gap-7 sm:grid-cols-[150px_1fr]">
                <div
                  className="donut grid size-[150px] place-items-center justify-self-center rounded-full"
                  aria-label="90 percent of budget planned"
                >
                  <span className="text-[1.38rem] font-black">90%</span>
                </div>
                <ul className="grid w-full gap-2.5 text-[0.83rem] text-[#5b4b34]">
                  {LEGEND.map(([label, amount, dot]) => (
                    <li key={label} className="grid grid-cols-[12px_1fr_auto] items-center gap-2.5">
                      <span className={`size-2.5 rounded-full ${dot}`} />
                      {label}
                      <b>{amount}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article id="itinerary" className="min-h-[310px] scroll-mt-24 p-8 sm:p-10">
              <span className="text-[0.68rem] font-black text-blue">DYNAMIC ITINERARY PREVIEW</span>
              <h2 className="mb-6 font-display text-[1.55rem] leading-[1.08]">Day 4 - Explore Bali</h2>
              <div className="grid gap-6 sm:grid-cols-[1fr_168px]">
                <ol className="timeline-draw relative grid gap-3 pl-5 before:absolute before:bottom-2 before:left-1 before:top-2 before:w-0.5 before:bg-blue">
                  {DAY4.map(([time, what]) => (
                    <li
                      key={time}
                      className="relative grid grid-cols-[56px_1fr] items-start gap-2.5 text-[0.82rem] before:absolute before:-left-5 before:top-1.5 before:size-2.5 before:rounded-full before:bg-blue"
                    >
                      <time className="font-bold">{time}</time>
                      <span>{what}</span>
                    </li>
                  ))}
                </ol>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-1">
                  {["dest-bali.jpg", "bali-preview.jpg", "hero-scene.jpg"].map((file, i) => (
                    <div key={file} className="group relative h-[72px] w-full overflow-hidden rounded-xl">
                      <Image
                        src={`/assets/${file}`}
                        alt={`Bali scene ${i + 1}`}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        sizes="168px"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/plan"
                className="mt-3 inline-flex min-h-9 items-center rounded-2xl border border-blue bg-white px-4 text-[0.82rem] font-extrabold text-blue transition hover:-translate-y-px hover:bg-blue-soft"
              >
                Regenerate Day
              </Link>
            </article>
          </div>
        </Shell>

        {/* =========================== DESTINATIONS ========================= */}
        <Shell className="pb-24 sm:pb-36">
          <div id="destinations" className="mb-14 scroll-mt-24" data-reveal>
            <CenterHeading eyebrow="POPULAR DESTINATIONS" title="Inspiration for your next journey" />
          </div>
          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <DestinationRail />
          </div>
        </Shell>

        {/* ============================ COMPARISON ========================== */}
        <Shell className="pb-24 sm:pb-36">
          <div data-reveal className="grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_24px_60px_rgba(12,43,97,0.06)] lg:grid-cols-[1.05fr_0.95fr]">
            <article className="p-8 sm:p-10">
              <h2 className="mb-4 font-display text-[1.6rem] leading-[1.08]">
                A calmer way to plan your next trip
              </h2>
              <div className="grid items-center gap-4 sm:grid-cols-[1fr_42px_1fr]">
                <div>
                  <h3 className="mb-3 flex items-center gap-2 rounded-lg bg-[#fffaf0] px-2.5 py-2 text-[0.8rem] font-bold">
                    <Icon name="content_paste" className="text-sm text-ink-soft" />
                    Traditional Planning
                  </h3>
                  <ul className="grid gap-2.5">
                    {TRADITIONAL.map((t) => (
                      <li key={t} className="flex items-center gap-2 text-[0.72rem]">
                        <Icon name="close" className="shrink-0 rounded-full bg-red p-0.5 text-[16px] text-white" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <strong className="justify-self-center text-navy">VS</strong>
                <div>
                  <h3 className="mb-3 flex items-center gap-2 rounded-lg bg-[#fffaf0] px-2.5 py-2 text-[0.8rem] font-bold">
                    <Icon name="smart_toy" className="text-sm text-ink-soft" />
                    Tripweave
                  </h3>
                  <ul className="grid gap-2.5">
                    {TRIPWEAVE_WAY.map((t) => (
                      <li key={t} className="flex items-center gap-2 text-[0.72rem]">
                        <Icon name="check" className="shrink-0 rounded-full bg-green p-0.5 text-[16px] text-white" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            <article className="relative min-h-[276px] overflow-hidden text-navy">
              <Image
                src="/assets/traveler.png"
                alt="Traveler with arms outstretched facing a mountain lake"
                fill
                className="kenburns object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,248,232,0.86),rgba(255,248,232,0.05))]" />
              <div className="absolute left-10 top-16 z-10 max-w-[260px] [&_p]:mt-3">
                <h2 className="font-display text-[1.72rem] leading-[1.08]">
                  Less planning.
                  <br />
                  More exploring.
                </h2>
                <p className="text-[0.88rem] text-[#5b4b34]">
                  Keep the practical details close, then spend your energy imagining the
                  places and moments ahead.
                </p>
              </div>
            </article>
          </div>
        </Shell>

        {/* ========================= TRAVEL INSPIRATION ==================== */}
        <Shell className="pb-24 sm:pb-36">
          <div data-reveal>
            <CenterHeading eyebrow="A FEW THOUGHTS FOR THE ROAD" title="Make room for the journey." />
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3" data-reveal-stagger>
            {TRAVEL_NOTES.map((note) => (
              <article
                key={note.title}
                className="lift min-h-[180px] rounded-3xl border border-line bg-white px-7 py-7"
              >
                <Icon name="auto_awesome" className="text-[22px] text-yellow" />
                <h3 className="mt-5 font-display text-[1.05rem]">{note.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">{note.body}</p>
              </article>
            ))}
          </div>
        </Shell>

        {/* ============================== TEAM ============================= */}
        <Shell className="pb-24 sm:pb-36">
          <div id="team" className="scroll-mt-24" data-reveal>
            <CenterHeading
              eyebrow="MEET THE TEAM"
              title="Meet the people behind Tripweave"
              sub="We believe trip planning should feel clear and personal, leaving you more time to look forward to the journey."
            />
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2" data-reveal-stagger>
            {TEAM.map((m) => (
              <Link
                key={m.slug}
                href={`/team#${m.slug}`}
                className="lift group block rounded-3xl border border-line bg-white px-6 pb-8 pt-10 text-center shadow-[0_18px_42px_rgba(12,43,97,0.06)]"
              >
                <TeamAvatar initials={m.initials} className={m.avatar} />
                <span className="mt-5 inline-flex min-h-6 items-center rounded-full bg-blue-soft px-3 text-[0.72rem] font-black text-blue">
                  {m.role}
                </span>
                <h3 className="mt-3 font-display text-[1.2rem] text-navy">{m.name}</h3>
                <p className="mt-1 text-[0.82rem] font-bold text-ink-soft">{m.title}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-[0.84rem] font-extrabold text-blue">
                  View profile
                  <Icon name="arrow_forward" className="text-[17px] transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex justify-center" data-reveal>
            <Link
              href="/team"
              className="btn-shine inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-7 text-[0.92rem] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-ink"
            >
              Meet the whole team
              <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          </div>

          <article data-reveal className="mt-24 grid items-center gap-8 rounded-[2rem] border border-line bg-white px-8 py-10 shadow-[0_18px_42px_rgba(12,43,97,0.08)] sm:px-12 md:grid-cols-[1.25fr_0.75fr]">
            <div>
              <span className="text-[0.68rem] font-black text-blue">CONNECT WITH US</span>
              <h3 className="mb-2 mt-1 font-display text-[1.35rem]">
                Have a trip in mind?
              </h3>
              <p className="text-ink-soft">
                Start with a destination, a few dates, or even just the feeling you want your next trip to have.
              </p>
            </div>
            <div className="grid justify-items-start gap-3 md:justify-items-end">
              <a
                href="/plan"
                className="inline-flex items-center gap-2 text-[0.9rem] font-extrabold text-blue"
              >
                <Icon name="travel_explore" className="text-[17px]" />
                Start planning
              </a>
            </div>
          </article>
        </Shell>

        {/* =========================== FAQ + CTA =========================== */}
        <Shell className="grid gap-10 pb-28 sm:pb-40 lg:grid-cols-2" data-reveal-stagger>
          <article id="faqs" className="min-h-[262px] scroll-mt-24 rounded-[2rem] border border-line bg-white px-8 py-9 sm:px-10">
            <span className="text-[0.68rem] font-black text-blue">FAQS</span>
            <h2 className="mb-6 mt-2 font-display text-[1.5rem] leading-[1.08]">
              Frequently asked questions
            </h2>
            <Faq />
          </article>

          <article className="relative grid min-h-[300px] place-items-center overflow-hidden rounded-[2rem] bg-navy text-center text-white">
            <Image
              src="/assets/cta-bg.jpg"
              alt=""
              fill
              className="slow-zoom object-cover opacity-[0.58]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,16,34,0.62),rgba(4,16,34,0.92))]" />
            <div className="relative z-10 w-[min(100%-48px,520px)] py-8">
              <h2 className="font-display text-[1.8rem] leading-[1.08]">
                Ready for Your Next Adventure?
              </h2>
              <p className="mx-auto mb-5 mt-3.5 max-w-[390px] text-[0.9rem] text-white/[0.88]">
                Bring your ideas together, make the budget work for you, and start looking
                forward to the places ahead.
              </p>
              <div className="mb-3 flex flex-col justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/plan"
                  className="btn-shine inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue px-7 font-extrabold text-white shadow-[0_12px_28px_rgba(197,139,38,0.22)] transition hover:-translate-y-0.5 hover:bg-blue-dark"
                >
                  <Icon name="auto_awesome" className="text-[17px]" />
                  Plan My Trip
                </Link>
                <Link
                  href={user ? "/trips" : "/register"}
                  className="inline-flex min-h-12 min-w-[156px] items-center justify-center rounded-full border border-white/75 bg-white/[0.04] px-6 font-extrabold text-white transition hover:-translate-y-px hover:bg-white/10"
                >
                  {user ? "My Trips" : "See a Demo"}
                </Link>
              </div>
              <small className="text-[0.75rem] text-white/[0.72]">
                No credit card required. Free to try.
              </small>
            </div>
          </article>
        </Shell>
      </main>
    </div>
  );
}
