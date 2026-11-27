import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

/** Renders only the links that have been configured. */
export default function ProfileLinks({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const items = [
    { href: site.links.github, label: "GitHub", Icon: Github },
    { href: site.links.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: site.links.email ? `mailto:${site.links.email}` : "", label: "Email", Icon: Mail },
  ].filter((i) => i.href);

  if (items.length === 0) return null;
  const color = tone === "dark" ? "bg-white/10 text-powder hover:bg-white/20" : "bg-white text-navy hover:bg-powder";
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            className={`flex h-10 w-10 items-center justify-center rounded-full border border-powder/60 transition-colors ${color}`}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
