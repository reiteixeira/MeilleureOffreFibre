export type BoxOptionIcon =
  | "fibre"
  | "mobile"
  | "budget"
  | "tv"
  | "tv-plus"
  | "wifi";

export type BoxOptionProps = {
  icon: BoxOptionIcon;
  label: string;
};

const iconContent: Record<BoxOptionIcon, React.ReactNode> = {
  fibre: <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z" />,
  mobile: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
  budget: <><path d="M12 2v6l3-2M12 8l-3-2" /><circle cx="12" cy="15" r="6" /><path d="M12 12v3h2.5" /></>,
  tv: <><rect x="2" y="5" width="20" height="13" rx="2" /><path d="M8 21h8M12 18v3" /></>,
  "tv-plus": <><rect x="2" y="5" width="14" height="10" rx="1.5" /><path d="M6 17h6M9 15v2" /><circle cx="20" cy="12" r="3" /><path d="M20 10.5v3M18.5 12h3" /></>,
  wifi: <><path d="M2 8.82a15 15 0 0 1 20 0M5 12.86a10 10 0 0 1 14 0M8.5 16.9a5 5 0 0 1 7 0" /><circle cx="12" cy="20" r="1" fill="currentColor" /></>,
};

export const BoxOption = ({ icon, label }: BoxOptionProps) => {
  return (
    <button
      type="button"
      className="flex min-h-[104px] min-w-0 flex-col items-center justify-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-2 py-3 text-center hover:border-orange-500/50 sm:min-h-[112px] sm:px-3"
    >
      <span className="text-gray-500 block">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-9 w-9 sm:h-10 sm:w-10"
          aria-hidden="true"
        >
          {iconContent[icon]}
        </svg>
      </span>
      <span className="text-xs font-semibold leading-4 sm:text-sm sm:leading-5">
        {label}
      </span>
    </button>
  );
};
