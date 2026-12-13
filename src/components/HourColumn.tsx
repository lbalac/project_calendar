type Props = {
  /** Hours to label, e.g. [6, 7, ..., 23]. */
  hours: number[];
};

/** Left column of the week table with one label per hour row. */
export default function HourColumn({ hours }: Props) {
  return (
    <div>
      {hours.map((hour) => (
        <div key={hour} className="h-8 border-b border-r border-gray-300 pr-1 text-right text-xs text-gray-500">
          {String(hour).padStart(2, "0")}:00
        </div>
      ))}
    </div>
  );
}
