type WaveDividerProps = {
  className?: string;
};

/** 水波纹 — soft wave section divider */
export function WaveDivider({ className = "" }: WaveDividerProps) {
  return (
    <div
      className={`wave-divider text-accent-blue/45 ${className}`.trim()}
      aria-hidden
    >
      <svg
        className="wave-divider__line"
        viewBox="0 0 400 20"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          d="M0 10 C50 2, 100 18, 150 10 S250 2, 300 10 S380 18, 400 10"
        />
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.55"
          d="M0 14 C50 20, 100 8, 150 14 S250 20, 300 14 S380 8, 400 14"
        />
      </svg>
    </div>
  );
}
