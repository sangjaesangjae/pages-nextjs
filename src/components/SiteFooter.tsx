import NextLink from "next/link";
import { cn, typography } from "@/design-system";
import { site } from "@/lib/site";

const links = [
  { label: "홈", href: "/" },
  { label: "이용약관", href: "/terms" },
  { label: "개인정보 처리방침", href: "/privacy" },
  { label: "지원", href: "/support" },
];

/* 책상 아래 어두운 곳 */
export function SiteFooter() {
  return (
    <footer className="bg-under text-chalk">
      <div className={cn(typography.note, "wrap flex flex-wrap items-center justify-between gap-x-8 py-6")}>
        <nav aria-label="문서" className="-ml-2 flex flex-wrap">
          {links.map((link) => (
            <NextLink key={link.href} href={link.href} className="px-2 py-3 hover:text-chalk-yellow">
              {link.label}
            </NextLink>
          ))}
        </nav>
        <span className="py-3">
          © {new Date().getFullYear()} {site.name}
        </span>
      </div>
    </footer>
  );
}
