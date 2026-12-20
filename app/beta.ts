// Only IDs recognized by the phone app may become shared starting points.
export const areas = [
  { name: "Yonkers", id: "yonkers" },
  { name: "Bronxville", id: "bronxville" },
  { name: "White Plains", id: "white_plains" },
  { name: "Smithtown", id: "smithtown" },
  { name: "Lower East Side", id: "les" },
] as const;
export type Area = (typeof areas)[number];

export function findArea(name: string): Area | undefined {
  const normalized = name.trim().replace(/\s+/g, " ").toLowerCase();
  return areas.find(area => area.name.toLowerCase() === normalized);
}
