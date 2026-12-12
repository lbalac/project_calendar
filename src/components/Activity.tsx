"use client";

import { useState } from "react";
import FocusActivity from "@/components/FocusActivity";
import { formatDate } from "@/lib/formatDate";
import type { ActivityDto } from "@/types/types";

export default function Activity({ activity }: { activity: ActivityDto }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg border-2 border-gray-300 p-4 text-left transition hover:border-gray-500 hover:bg-gray-100"
      >
        <h2 className="text-lg font-semibold">{activity.name}</h2>
        <p>Start: {formatDate(activity.startingAt)}</p>
        <p>End: {formatDate(activity.endingAt)}</p>
      </button>

      {isOpen && (
        <FocusActivity activity={activity} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
