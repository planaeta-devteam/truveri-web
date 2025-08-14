import { CheckedData } from "@/types/shareCard";

export const setArtworkSize = (size?: CheckedData["size"]) => {
  if (!size) return undefined;
  if (size.etc) return size.etc;
  if (size.depth) return `${size.width}cm x ${size.height}cm x ${size.depth}cm`;
  return `${size.width}cm x ${size.height}cm`;
};
