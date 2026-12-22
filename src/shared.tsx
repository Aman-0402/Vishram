import { ROOMS, type Room, type RoomId } from "./site";
import { skyCss } from "./home3d/sky";

export const HERO_HOUR = 19;
/** The hours the still pictures were drawn at (see home3d/stills.ts). */
export const PHOTO_HOURS = { day: 12.5, dusk: 19, night: 22 } as const;
export type PhotoTime = keyof typeof PHOTO_HOURS;

export const photo = (kind: RoomId, time: PhotoTime) => `${import.meta.env.BASE_URL}photos/${kind}-${time}.webp`;
export const nearestPhoto = (hour: number): PhotoTime => (hour >= 7 && hour < 17.3 ? "day" : hour >= 17.3 && hour < 20.6 ? "dusk" : "night");
export const photoSky = (time: PhotoTime) => skyCss(PHOTO_HOURS[time]);

export const roomOf = (id: RoomId): Room => ROOMS.find((r) => r.id === id)!;
export const fromPrice = () => Math.min(...ROOMS.map((r) => r.rate));
