import React from "react";

interface SemvoraLogoProps {
  variant?: "emblem" | "horizontal" | "primary";
  tone?: "default" | "light" | "mono-dark" | "mono-light";
  className?: string;
  showTagline?: boolean;
}

export function SemvoraEmblem({
  tone = "default",
  className = "w-10 h-10",
}: {
  tone?: "default" | "light" | "mono-dark" | "mono-light";
  className?: string;
}) {
  const frameColor =
    tone === "mono-dark"
      ? "#111111"
      : tone === "mono-light"
      ? "#FFFFFF"
      : "#C6A15B";

  const sColor =
    tone === "light"
      ? "#F4EFE5"
      : tone === "mono-dark"
      ? "#111111"
      : tone === "mono-light"
      ? "#FFFFFF"
      : "#382319";

  const grainColor =
    tone === "mono-dark"
      ? "#111111"
      : tone === "mono-light"
      ? "#FFFFFF"
      : "#C6A15B";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="SEMVORA Emblem"
    >
      <path
        d="M36 10H84L110 36V84L84 110H36L10 84V36L36 10Z"
        stroke={frameColor}
        strokeWidth="2.6"
      />
      <path
        d="M40 16H80L104 40V80L80 104H40L16 80V40L40 16Z"
        stroke={frameColor}
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <path
        d="M76 34C76 26.8 68.5 23 59 23C47.5 23 39 29.8 39 39.5C39 49.5 48.5 53.5 60 57.5C71.5 61.5 81 65.5 81 76.5C81 87.5 71 95 58.5 95C46.5 95 38.5 89.5 38 82"
        stroke={sColor}
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        d="M68 35C68 31.2 63.8 29.5 58.5 29.5C51.5 29.5 46.5 33.5 46.5 39C46.5 44.5 52 47.5 59.5 50"
        stroke={grainColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M60.5 67C68 69.5 73.5 72.5 73.5 78C73.5 84 67.5 88.5 59 88.5C52 88.5 47 85.5 46 81.5"
        stroke={grainColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="60" cy="59" r="2.2" fill={grainColor} />
    </svg>
  );
}

export default function SemvoraLogo({
  variant = "horizontal",
  tone = "default",
  className = "",
  showTagline = false,
}: SemvoraLogoProps) {
  if (variant === "emblem") {
    return <SemvoraEmblem tone={tone} className={className || "w-11 h-11"} />;
  }

  const textColor =
    tone === "light" || tone === "mono-light"
      ? "text-ivory"
      : tone === "mono-dark"
      ? "text-black"
      : "text-walnut";

  const taglineColor =
    tone === "mono-light"
      ? "text-white/75"
      : tone === "mono-dark"
      ? "text-black/70"
      : "text-gold";

  if (variant === "primary") {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <SemvoraEmblem tone={tone} className="w-16 h-16 mb-3" />
        <span
          className={`font-serif text-2xl sm:text-3xl font-semibold tracking-[0.28em] uppercase leading-none ${textColor}`}
        >
          SEMVORA
        </span>
        {showTagline && (
          <span
            className={`mt-2 text-[10px] font-medium tracking-[0.3em] uppercase ${taglineColor}`}
          >
            Excellence Rooted in Heritage
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <SemvoraEmblem tone={tone} className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
      <div className="flex flex-col">
        <span
          className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.26em] uppercase leading-none ${textColor}`}
        >
          SEMVORA
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[9px] font-medium tracking-[0.26em] uppercase ${taglineColor}`}
          >
            Excellence Rooted in Heritage
          </span>
        )}
      </div>
    </div>
  );
}
