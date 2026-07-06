import { MAILTO } from "@/lib/constants";

type CTAButtonProps = {
  className?: string;
  variant?: "primary" | "secondary";
};

export function CTAButton({
  className = "",
  variant = "primary",
}: CTAButtonProps) {
  return (
    <a
      href={MAILTO}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
        variant === "primary"
          ? "bg-teal-400 text-zinc-950 hover:bg-teal-300 hover:shadow-[0_0_32px_rgba(45,212,191,0.35)]"
          : "border border-white/15 bg-white/5 text-zinc-100 hover:border-teal-400/40 hover:bg-white/10"
      } ${className}`}
    >
      Schedule a Conversation
    </a>
  );
}
