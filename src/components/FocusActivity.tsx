"use client";

import { useEffect, useRef } from "react";
import { formatDate } from "@/lib/formatDate";
import type { ActivityDto } from "@/types/types";

type Props = {
  activity: ActivityDto;
  onClose: () => void;
};

export default function FocusActivity({ activity, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open as a real modal: darkened backdrop, focus kept inside, Esc closes it.
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // A click on the backdrop lands on the <dialog> itself, not its content.
      onClick={(e) => e.target === dialogRef.current && onClose()}
      className="m-auto w-full max-w-md rounded-lg p-0 backdrop:bg-black/50"
    >
      <div className="flex flex-col gap-4 p-6">
        <h2 className="text-2xl font-bold">{activity.name}</h2>

        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
          <dt className="font-semibold">Calendar</dt>
          <dd>{activity.fromCalendar.name}</dd>
          <dt className="font-semibold">Start</dt>
          <dd>{formatDate(activity.startingAt)}</dd>
          <dt className="font-semibold">End</dt>
          <dd>{formatDate(activity.endingAt)}</dd>
          <dt className="font-semibold">Created</dt>
          <dd>{formatDate(activity.createdAt)}</dd>
          <dt className="font-semibold">ID</dt>
          <dd className="break-all font-mono text-sm">{activity.id}</dd>
        </dl>

        <button
          type="button"
          onClick={onClose}
          className="self-end rounded-md border-2 border-gray-300 px-4 py-1 hover:bg-gray-100"
        >
          Close
        </button>
      </div>
    </dialog>
  );
}
