interface PmcgLogoProps {
  className?: string;
  showText?: boolean;
  light?: boolean;
  iconOnly?: boolean;
}

export default function PmcgLogo({
  className = "h-9",
  showText = true,
  light = false,
  iconOnly = false,
}: PmcgLogoProps) {
  const textColor = light ? "text-white" : "text-[#102C3A]";
  const subTextColor = light ? "text-cyan-300" : "text-[#028FCF]";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* PMCG 4-Loop Symbol */}
      <svg
        viewBox="0 0 100 100"
        className="h-full w-auto aspect-square shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Prime Medical Casualty Group Logo"
      >
        {/* Top Loop - Blue */}
        <path
          d="M 50 15 C 38 15, 35 32, 50 42 C 65 32, 62 15, 50 15 Z"
          fill="#028FCF"
          opacity="0.95"
        />
        {/* Right Loop - Green */}
        <path
          d="M 85 50 C 85 38, 68 35, 58 50 C 68 65, 85 62, 85 50 Z"
          fill="#79B947"
          opacity="0.95"
        />
        {/* Bottom Loop - Pink / Magenta */}
        <path
          d="M 50 85 C 62 85, 65 68, 50 58 C 35 68, 38 85, 50 85 Z"
          fill="#DF007F"
          opacity="0.95"
        />
        {/* Left Loop - Orange */}
        <path
          d="M 15 50 C 15 62, 32 65, 42 50 C 32 35, 15 38, 15 50 Z"
          fill="#F29B01"
          opacity="0.95"
        />

        {/* Interlocking rounded outer loops overlay */}
        <path
          d="M 50 12 C 30 12, 12 30, 12 50 C 12 70, 30 88, 50 88 C 70 88, 88 70, 88 50 C 88 30, 70 12, 50 12 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-gray-200/20"
        />
      </svg>

      {showText && !iconOnly && (
        <div className="flex flex-col justify-center leading-none select-none">
          <span className={`font-semibold tracking-tight text-[1.05rem] ${textColor}`}>
            Prime Medical
          </span>
          <span className={`text-[0.625rem] font-bold tracking-[0.2em] uppercase mt-0.5 ${subTextColor}`}>
            Casualty Group
          </span>
        </div>
      )}
    </div>
  );
}
