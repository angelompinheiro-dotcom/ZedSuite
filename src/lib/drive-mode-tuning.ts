// Configuration only; does not modify firmware.
export const driveModes = ["eco", "comfort", "normal", "sport", "sport-plus", "individual", "race"] as const;
export type DriveMode = typeof driveModes[number];
export type Calibration = "original" | "custom";
export type DriveModePlan = Partial<Record<DriveMode, Calibration>>;
export const sportOnly: DriveModePlan = { eco: "original", comfort: "original", normal: "original", sport: "custom", "sport-plus": "original", individual: "original", race: "original" };
export function validateDriveModePlan(plan: DriveModePlan) {
  return { configured: Object.values(plan).includes("custom"), canApply: false, reason: "Firmware-specific drive-mode mapping and checksum validation not implemented" } as const;
}
