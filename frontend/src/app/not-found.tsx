import Link from "next/link";
import { btnPrimary } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-5 py-24">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p className="mt-4 text-slate">The page you are looking for does not exist or has moved.</p>
      <Link href="/projects" className={`${btnPrimary} mt-8`}>Browse projects</Link>
    </div>
  );
}
