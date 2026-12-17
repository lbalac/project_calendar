"use client";

import { useState } from "react";
import FocusCalendar from "@/components/FocusCalendar";

export default function NewCalendarButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="self-start rounded-md border-2 border-gray-300 px-4 py-2 font-semibold transition hover:border-gray-500 hover:bg-gray-100"
      >
        New calendar
      </button>

      {isOpen && <FocusCalendar onClose={() => setIsOpen(false)} />}
    </>
  );
}
