export interface ConstellationSlot {
  id: string;
  /** Horizontal anchor, in viewport percent. */
  x: number;
  /** Vertical anchor, in viewport percent. */
  y: number;
  /** Upper size bound in px. The rendered size also respects the viewport. */
  size: number;
  /** Narrow-screen anchor overrides. */
  mobileX?: number;
  mobileY?: number;
}

/**
 * Fixed background slots. The list is intentionally larger than the three
 * constellations so a constellation never repeats in the same place twice.
 * Slots hug the viewport edges, away from the hero copy and the black hole.
 */
export const SLOTS: ConstellationSlot[] = [
  { id: "north-west", x: 16, y: 20, size: 190, mobileX: 18, mobileY: 18 },
  { id: "east-mid", x: 86, y: 46, size: 260, mobileX: 82, mobileY: 32 },
  { id: "south-east", x: 87, y: 72, size: 220, mobileX: 80, mobileY: 80 },
  { id: "south-west", x: 12, y: 88, size: 190, mobileX: 18, mobileY: 86 },
  { id: "center-east", x: 62, y: 24, size: 180, mobileX: 60, mobileY: 18 },
];
