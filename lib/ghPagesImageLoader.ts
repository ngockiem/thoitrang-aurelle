import type { ImageLoaderProps } from "next/image";

export default function ghPagesImageLoader({ src }: ImageLoaderProps): string {
  return src;
}
