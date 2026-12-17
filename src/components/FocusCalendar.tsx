"use client";

import { type SyntheticEvent, useEffect, useRef, useState, useTransition } from "react";
import { createCalendar } from "@/lib/actions/createCalendar";
import { CALENDAR_COLORS } from "@/lib/calendarColors";

type Props = {
  onClose: () => void;
};

export default function FocusCalendar({ onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [color, setColor] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Open as a real modal: darkened backdrop, focus kept inside, Esc closes it.
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await createCalendar(name, color);
      if (result) setError(result);
      else onClose();
    });
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // Mouse down rather than click, so that selecting the input's text and
      // releasing the mouse over the backdrop doesn't close the dialog.
      onMouseDown={(e) => e.target === dialogRef.current && onClose()}
      className="m-auto w-full max-w-md rounded-lg p-0 backdrop:bg-black/50"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
        <h2 className="text-2xl font-bold">New Calendar</h2>

        <label className="flex flex-col gap-1 font-semibold">
          Name
          <input
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-md border-2 border-gray-300 px-3 py-1 font-normal"
          />
        </label>

        <fieldset>
          <legend className="mb-1 font-semibold">Color</legend>
          <div className="flex flex-wrap gap-3">
            {CALENDAR_COLORS.map(({ name: colorName, hex }) => (
              <input
                key={hex}
                type="radio"
                name="color"
                value={hex}
                aria-label={colorName}
                title={colorName}
                checked={color === hex}
                onChange={() => setColor(hex)}
                style={{ backgroundColor: hex }}
                className="h-8 w-8 cursor-pointer appearance-none rounded-full outline-offset-2 checked:outline-2 checked:outline-black focus-visible:outline-2 focus-visible:outline-gray-500"
              />
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border-2 border-gray-300 px-4 py-1 hover:bg-gray-100"
          >
            Close
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="rounded-md border-2 border-black bg-black px-4 py-1 text-white hover:bg-gray-800 disabled:opacity-60"
          >
            {isPending ? "Creating..." : "Confirm"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
