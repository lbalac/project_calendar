import Link from "next/link";
import type { Uuid } from "@/types/types";

type View = "list" | "week";

type Props = {
  calendarId: Uuid;
  /** The view currently shown; its half of the toggle is highlighted. */
  active: View;
};

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
} as const;

const CheckIcon = () => (
  <svg {...iconProps}>
    <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
  </svg>
);

const ListIcon = () => (
  <svg {...iconProps}>
    <path d="M3 5h18v2H3zm0 6h18v2H3zm0 6h18v2H3z" />
  </svg>
);

const GridIcon = () => (
  <svg {...iconProps}>
    <path d="M3 3h8v8H3zm2 2v4h4V5zm8-2h8v8h-8zm2 2v4h4V5zM3 13h8v8H3zm2 2v4h4v-4zm8-2h8v8h-8zm2 2v4h4v-4z" />
  </svg>
);

const views: { view: View; label: string; href: (id: Uuid) => string; Icon: () => React.JSX.Element }[] = [
  { view: "list", label: "List view", href: (id) => `/calendar?id=${id}`, Icon: ListIcon },
  { view: "week", label: "Week view", href: (id) => `/calendar/table?id=${id}`, Icon: GridIcon },
];

/** Segmented two-button toggle between the list and week views of a calendar. */
export default function ViewToggle({ calendarId, active }: Props) {
  return (
    <div className="inline-flex overflow-hidden rounded-full border border-gray-400">
      {views.map(({ view, label, href, Icon }, i) => {
        const isActive = view === active;
        return (
          <Link
            key={view}
            href={href(calendarId)}
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
            title={label}
            className={`flex items-center gap-1 px-4 py-1.5 transition ${
              i > 0 ? "border-l border-gray-400" : ""
            } ${isActive ? "bg-blue-100 text-blue-900" : "text-gray-700 hover:bg-gray-100"}`}
          >
            {isActive && <CheckIcon />}
            <Icon />
          </Link>
        );
      })}
    </div>
  );
}
