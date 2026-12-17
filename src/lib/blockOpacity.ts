import type { ActivityDto, Uuid } from "@/types/types";

/** Background opacities of activity blocks, ordered so that neighbors differ clearly. */
const OPACITIES = [1, 0.6, 0.85, 0.72];

/**
 * Opacity for each activity, by id. Overlapping activities get different ones,
 * unless more of them overlap at once than there are opacities.
 */
export function getBlockOpacities(activities: ActivityDto[]): Map<Uuid, number> {
  const opacities = new Map<Uuid, number>();

  activities.forEach((activity, index) => {
    const taken = activities
      .slice(0, index)
      .filter((a) => a.startingAt < activity.endingAt && a.endingAt > activity.startingAt)
      .map((a) => opacities.get(a.id));

    // Cycle through the opacities, skipping those of overlapping activities.
    const start = index % OPACITIES.length;
    const candidates = [...OPACITIES.slice(start), ...OPACITIES.slice(0, start)];
    opacities.set(activity.id, candidates.find((o) => !taken.includes(o)) ?? candidates[0]);
  });

  return opacities;
}
