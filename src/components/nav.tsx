import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";
import { Icon } from "@/components/icon";

const SECTIONS = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how" },
  { label: "Budget", href: "/#budget" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Team", href: "/team" },
  { label: "FAQs", href: "/#faqs" },
];

export function Brand({
  variant = "lockup",
  className,
}: {
  variant?: "lockup" | "mark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 ${className ?? ""}`}
      aria-label="Tripweave home"
    >
      <Icon
        name="travel_explore"
        className={variant === "mark" ? "text-[28px] text-yellow" : "text-[30px] text-yellow"}
      />
      <span className="text-[1.35rem] font-black tracking-tight">Tripweave</span>
    </Link>
  );
}

export async function Nav() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-20 border-b border-line/55 bg-white/92 backdrop-blur-[18px]">
      <div className="mx-auto flex min-h-[68px] w-[min(100%-64px,1280px)] items-center justify-between gap-7">
        <Brand />

        <nav className="hidden items-center gap-10 text-[0.88rem] lg:flex" aria-label="Primary navigation">
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} className="text-[#0c1831] transition-colors hover:text-blue">
              {s.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-[0.88rem]">
          {user ? (
            <>
              <Link href="/trips" className="transition-colors hover:text-blue">
                My trips
              </Link>
              <span className="hidden max-w-32 truncate text-ink-soft sm:inline">{user.name}</span>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="hidden transition-colors hover:text-blue sm:inline">
                Sign In
              </Link>
              <Link
                href="/register"
                className="inline-flex min-h-[38px] items-center rounded-lg bg-blue px-5 text-[0.84rem] font-extrabold text-white shadow-[0_12px_28px_rgba(197,139,38,0.22)] transition hover:-translate-y-px hover:bg-blue-dark"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
