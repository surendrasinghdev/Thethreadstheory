import type { Metadata } from "next";
import { Suspense } from "react";
import { Shop } from "@/components/shop";

export const metadata: Metadata = { title: "Shop" };
export default function Page() {
  return <Suspense fallback={<div className="min-h-dvh" />}><Shop /></Suspense>;
}
