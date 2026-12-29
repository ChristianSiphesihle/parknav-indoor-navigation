import { File, Paths } from "expo-file-system";
import Storage from "expo-sqlite/kv-store";

export type ParkingSpot = { floor: string; bay: string; savedAt: string; photoName?: string };

const KEY = "current-parking-spot";

export function getPhotoUri(photoName: string) {
  return new File(Paths.document, photoName).uri;
}

export async function loadSpot(): Promise<ParkingSpot | null> {
  const value = await Storage.getItem(KEY);
  return value ? (JSON.parse(value) as ParkingSpot) : null;
}

export async function saveSpot(floor: string, bay: string, tempPhotoUri: string | null) {
  const spot: ParkingSpot = { floor, bay, savedAt: new Date().toISOString() };
  if (tempPhotoUri) {
    spot.photoName = `spot-${Date.now()}.jpg`;
    await new File(tempPhotoUri).copy(new File(Paths.document, spot.photoName));
  }
  await Storage.setItem(KEY, JSON.stringify(spot));
  return spot;
}

export async function clearSpot(spot: ParkingSpot) {
  await Storage.removeItem(KEY);
  if (spot.photoName) {
    const photo = new File(Paths.document, spot.photoName);
    if (photo.exists) photo.delete();
  }
}
