"use client";
/** GitHub Pages has no image server, so every size points at the original file. */
export default function staticImage({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
