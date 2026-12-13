"use client";

import { useState } from "react";
import FocusActivity from "@/components/FocusActivity";
import type { ActivityDto } from "@/types/types";

type Props = {
  activity: ActivityDto;
  /** Distance from the top of the day column, in rem. */
  top: number;
  /** Block height, in rem. */
  height: number;
  /** Time range shown in the block, formatted on the server. */
  timeLabel: string;
};

export default function ActivityBlock({ activity, top, height, timeLabel }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        style={{ top: `${top}rem`, height: `${height}rem` }}
        className="absolute inset-x-1 overflow-hidden rounded-md bg-blue-500 p-1 text-left text-xs text-white transition hover:bg-blue-600"
      >
        <span className="block font-semibold">{activity.name}</span>
        <span className="block">{timeLabel}</span>
      </button>

      {isOpen && (
        <FocusActivity activity={activity} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
