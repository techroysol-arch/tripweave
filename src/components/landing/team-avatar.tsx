const SIZES = {
  md: "size-24 text-[1.6rem]",
  lg: "size-36 text-[2.4rem] sm:size-40",
} as const;

export function TeamAvatar({
  initials,
  size = "md",
  className,
}: {
  initials: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto grid place-items-center rounded-full border-4 border-white font-black text-white shadow-[0_20px_45px_rgba(197,139,38,0.24)] ${SIZES[size]} ${className ?? ""}`}
    >
      {initials}
    </div>
  );
}
