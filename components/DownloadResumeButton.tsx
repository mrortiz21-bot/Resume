import { RESUME_PDF } from "@/lib/constants";

type DownloadResumeButtonProps = {
  className?: string;
};

export function DownloadResumeButton({ className = "" }: DownloadResumeButtonProps) {
  return (
    <a
      href={RESUME_PDF.href}
      download={RESUME_PDF.filename}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-zinc-100 transition-all duration-300 hover:border-teal-400/40 hover:bg-white/10 ${className}`}
    >
      <svg
        className="h-3.5 w-3.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
        />
      </svg>
      Download Resume
    </a>
  );
}
