export const site = {
  name: "Billet Raceworks",
  description:
    "CNC-milled electric raceboards engineered around karting tires, billet aluminium chassis, and motorsport-grade suspension geometry.",
  // TODO: Confirm the production inbox before launch.
  contactEmail: "hello@billetraceworks.com",
} as const;

export function withBase(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
}
