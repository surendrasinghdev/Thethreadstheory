import Link from "next/link";
import { Mark } from "@/components/logo";
export default function NotFound() {
  return <div className="wrap py-20"><Mark className="h-28" /><h1 className="mt-8 mb-6 text-5xl">We lost the thread on this one</h1><Link href="/shop" className="btn btn-ink">Back to the shop</Link></div>;
}
