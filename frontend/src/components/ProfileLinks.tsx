import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

/** Renders only the links that have been configured. */
export default function ProfileLinks({ className = "" }: { className?: string }) {
  const items = [
    { href: site.links.github, label: "GitHub", Icon: Github },
    { href: site.links.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: site.links.email ? `mailto:${site.links.email}` : "", label: "Email", Icon: Mail },
  ].filter((i) => i.href);

  if (items.length === 0) return null;
  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            className="text-slate transition-colors hover:text-mist"
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
