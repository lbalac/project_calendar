"use client";

import { useState } from "react";
import AddActivity from "@/components/AddActivity";
import type { Uuid } from "@/types/types";

export default function AddActivityButton({ calendarId }: { calendarId: Uuid }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="self-start rounded-md border-2 border-gray-300 px-4 py-2 font-semibold transition hover:border-gray-500 hover:bg-gray-100"
      >
        Add activity
      </button>

      {isOpen && <AddActivity calendarId={calendarId} onClose={() => setIsOpen(false)} />}
    </>
  );
}
