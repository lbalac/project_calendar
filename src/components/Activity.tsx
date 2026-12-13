import type { ActivityDto } from "@/types/types";

export default function Activity({ activity }: { activity: ActivityDto }) {
  return (
    <div className="rounded-lg border-2 border-gray-300 p-4">
      <h2 className="text-lg font-semibold">{activity.name}</h2>
      <p>Start: {activity.startingAt.toLocaleString()}</p>
      <p>End: {activity.endingAt.toLocaleString()}</p>
    </div>
  );
}
