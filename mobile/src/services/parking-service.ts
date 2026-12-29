import Storage from "expo-sqlite/kv-store";

export type ParkingSpot = { floor: string; bay: string; savedAt: string };

const KEY = "current-parking-spot";

export async function loadSpot(): Promise<ParkingSpot | null> {
  const value = await Storage.getItem(KEY);
  return value ? (JSON.parse(value) as ParkingSpot) : null;
}

export async function saveSpot(spot: ParkingSpot) {
  await Storage.setItem(KEY, JSON.stringify(spot));
}

export async function clearSpot() {
  await Storage.removeItem(KEY);
}
