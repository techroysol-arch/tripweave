/**
 * The Tripweave team, shared by the homepage preview and /team.
 */
export const TEAM = [
  {
    slug: "ema",
    initials: "EO",
    name: "Emmanuel Olasiku",
    role: "Founder",
    title: "Founder & Product Visionary",
    linkedin: "https://www.linkedin.com/in/emmanuel-o-adelani-b6099a3a7/",
    avatar: "bg-[linear-gradient(135deg,rgba(197,139,38,0.92),rgba(16,185,129,0.82))]",
    bio: "Ema shapes the Tripweave experience around real travel needs, bringing trip ideas, practical choices, and clear next steps into one place.",
    focus: ["Product vision", "User experience", "Partnerships"],
  },
  {
    slug: "gideon",
    initials: "AS",
    name: "Ayodele Solomon",
    role: "Lead Developer",
    title: "Lead Software Engineer & AI Systems Developer",
    linkedin: "https://www.linkedin.com/in/ayooluwa-gideon-oloyede-a85028290/",
    avatar: "bg-[linear-gradient(135deg,rgba(148,101,22,0.94),rgba(223,165,47,0.88))]",
    bio: "Gideon builds the systems behind Tripweave, helping turn a traveler’s plans into a useful, organized itinerary that is easy to revisit.",
    focus: ["AI systems", "Platform engineering", "Web & mobile"],
  },
] as const;

export type TeamMember = (typeof TEAM)[number];
