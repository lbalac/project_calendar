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
  /** Background opacity (0-1), so that overlapping blocks can be told apart. */
  opacity: number;
  /** Time range shown in the block, formatted on the server. */
  timeLabel: string;
};

export default function ActivityBlock({ activity, top, height, opacity, timeLabel }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        style={{ top: `${top}rem`, height: `${height}rem` }}
        className="group absolute inset-x-1 flex flex-col overflow-hidden rounded-md border border-white bg-white p-1 text-left text-xs text-white"
      >
        {/* The color is a separate layer over the button's white background:
            see-through blocks would add up to the same shade where they overlap. */}
        <span
          aria-hidden
          style={{ opacity }}
          className="absolute inset-0 bg-blue-800 transition group-hover:bg-blue-950"
        />
        <span className="relative font-semibold">{activity.name}</span>
        <span className="relative">{timeLabel}</span>
      </button>

      {isOpen && (
        <FocusActivity activity={activity} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
