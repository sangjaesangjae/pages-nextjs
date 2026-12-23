import NextLink from "next/link";
import { cn, typography } from "@/design-system";
import { site } from "@/lib/site";
import { Px } from "./Px";

const links = [
  { label: "하는 법", href: "/#how" },
  { label: "게임 화면", href: "/#screens", wide: true },
  { label: "부탁해 보기", href: "/#ask" },
  { label: "자주 묻는 말", href: "/#faq" },
  { label: "지원", href: "/support" },
];

/* 칠판 맨 위 줄. 첫 화면에는 큰 로고가 바로 아래 있어서 이름을 또 적지 않는다 */
export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className="wrap flex flex-wrap items-center gap-x-10 pt-2">
      {!home && (
        <NextLink href="/" className="flex items-center gap-3 py-2">
          <Px name="face-3" eager />
          <span className={typography.heading}>{site.appName}</span>
        </NextLink>
      )}
      <nav aria-label="주요 메뉴" className="-ml-2 flex">
        {links.map((link) => (
          <NextLink
            key={link.href}
            href={link.href}
            className={cn(
              typography.note,
              "px-2 py-3 hover:text-chalk-yellow sm:px-4",
              link.wide && "hidden sm:block",
            )}
          >
            {link.label}
          </NextLink>
        ))}
      </nav>
    </header>
  );
}
