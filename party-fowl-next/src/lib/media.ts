import { MediaItem } from "@/types/media";

export function getMediaUrl(media?: MediaItem) {
  return media?.url ?? "";
}

export function getMediaLabel(media?: MediaItem) {
  return media?.alt ?? media?.label ?? "";
}
