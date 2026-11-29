/**
 * Sistem pemanggilan aset terpusat.
 * File lokal berada di /public/assets/. Nilai berupa URL penuh
 * (mis. dari Sanity) dipakai apa adanya.
 */

export const ASSET_ROOT = "/assets";

type ImageGroup =
  | "logo"
  | "hero"
  | "about"
  | "services"
  | "portfolio"
  | "team"
  | "clients"
  | "insights";

type VideoGroup = "hero" | "showreel" | "portfolio";

const isRemote = (value: string) => /^https?:\/\//i.test(value);

export const imagePath = (group: ImageGroup, file: string) =>
  isRemote(file) ? file : `${ASSET_ROOT}/images/${group}/${file}`;

export const videoPath = (group: VideoGroup, file: string) =>
  isRemote(file) ? file : `${ASSET_ROOT}/videos/${group}/${file}`;

export const iconPath = (file: string) => `${ASSET_ROOT}/icons/${file}`;