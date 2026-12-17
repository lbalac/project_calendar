"use client";

import { type SyntheticEvent, useEffect, useRef, useState, useTransition } from "react";
import { createActivity } from "@/lib/actions/createActivity";
import { DAYS, END_HOURS, MONTHS, START_HOURS, YEARS } from "@/lib/activityOptions";
import type { Uuid } from "@/types/types";

type Props = {
  calendarId: Uuid;
  onClose: () => void;
};

const formatHour = (hour: number) => `${String(hour).padStart(2, "0")}:00`;

/** Initial form values: today, for one hour starting at the next full hour. */
const getInitialValues = () => {
  const now = new Date();
  const startHour = Math.min(Math.max(now.getHours() + 1, START_HOURS[0]), 23);

  return {
    name: "",
    day: now.getDate(),
    month: now.getMonth() + 1,
    year: YEARS.includes(now.getFullYear()) ? now.getFullYear() : YEARS[0],
    startHour,
    endHour: startHour + 1,
  };
};

type SelectProps = {
  label: string;
  value: number;
  options: number[];
  onChange: (value: number) => void;
  format?: (value: number) => string;
};

function NumberSelect({ label, value, options, onChange, format = String }: SelectProps) {
  return (
    <label className="flex flex-1 flex-col gap-1 font-semibold">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="rounded-md border-2 border-gray-300 px-2 py-1 font-normal"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {format(option)}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function AddActivity({ calendarId, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [values, setValues] = useState(getInitialValues);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const update = (changes: Partial<typeof values>) =>
    setValues((current) => ({ ...current, ...changes }));

  // Open as a real modal: darkened backdrop, focus kept inside, Esc closes it.
  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await createActivity(calendarId, values);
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
        <h2 className="text-2xl font-bold">New Activity</h2>

        <label className="flex flex-col gap-1 font-semibold">
          Name
          <input
            type="text"
            required
            maxLength={100}
            value={values.name}
            onChange={(e) => update({ name: e.target.value })}
            className="rounded-md border-2 border-gray-300 px-3 py-1 font-normal"
          />
        </label>

        <div className="flex gap-3">
          <NumberSelect
            label="Day"
            value={values.day}
            options={DAYS}
            onChange={(day) => update({ day })}
          />
          <NumberSelect
            label="Month"
            value={values.month}
            options={MONTHS}
            onChange={(month) => update({ month })}
          />
          <NumberSelect
            label="Year"
            value={values.year}
            options={YEARS}
            onChange={(year) => update({ year })}
          />
        </div>

        <div className="flex gap-3">
          <NumberSelect
            label="Start time"
            value={values.startHour}
            options={START_HOURS}
            format={formatHour}
            onChange={(startHour) => update({ startHour })}
          />
          <NumberSelect
            label="End time"
            value={values.endHour}
            options={END_HOURS}
            format={formatHour}
            onChange={(endHour) => update({ endHour })}
          />
        </div>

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
            {isPending ? "Saving..." : "Submit"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
