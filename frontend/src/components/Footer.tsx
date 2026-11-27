import { site } from "@/data/site";
import ProfileLinks from "./ProfileLinks";

export default function Footer() {
  return (
    <footer className="mt-24 bg-navy text-powder">
      <div className="flex h-2" aria-hidden="true">
        <span className="flex-1 bg-powder" /><span className="flex-1 bg-sky" /><span className="flex-1 bg-steel" /><span className="flex-1 bg-deep" />
      </div>
      <div className="mx-auto flex max-w-page flex-col items-start justify-between gap-5 px-5 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-semibold text-white">{site.name}</p>
          <p className="text-sm">{site.role}</p>
        </div>
        <ProfileLinks tone="dark" />
      </div>
    </footer>
  );
}
