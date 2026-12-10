export const site = {
  name: "Billet Raceworks",
  description:
    "CNC-milled electric raceboards engineered around karting tires, billet aluminium chassis, and motorsport-grade suspension geometry.",
  contactEmail: "sales@billetraceworks.eu",
} as const;

export function withBase(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
}
