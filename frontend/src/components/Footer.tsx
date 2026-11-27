import { site } from "@/data/site";
import ProfileLinks from "./ProfileLinks";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-page flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-slate">
          {site.name}. Built with Next.js and Django.
        </p>
        <ProfileLinks />
      </div>
    </footer>
  );
}
