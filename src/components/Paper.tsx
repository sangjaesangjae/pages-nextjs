import type { ReactNode } from "react";
import { Text } from "@/design-system";
import { SiteHeader } from "./SiteHeader";
import { Title } from "./Title";

/* 글이 주인공인 문서: 책상 위 줄 공책 한 장 */
export function Paper({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="board">
        <SiteHeader />
        <div className="h-6" />
        <div className="tray" />
      </div>
      <main className="wood flex-1 py-6 sm:py-10">
        <div className="wrap max-w-[832px]">
          <div className="sheet">
            <div className="lined px-2 pb-8 sm:px-8">
              <Title as="h1" className="flex min-h-24 items-end pt-4">
                {title}
              </Title>
              {note && <Text variant="body">{note}</Text>}
              {children}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pt-8">
      <Text as="h2" variant="heading">
        {title}
      </Text>
      {children}
    </section>
  );
}

export function Body({ children }: { children: ReactNode }) {
  return <Text variant="body">{children}</Text>;
}

/* 글머리표 대신 연필로 찍은 네모 점 */
export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul>
      {items.map((item, index) => (
        <Text
          as="li"
          variant="body"
          key={index}
          className="relative pl-6 before:absolute before:left-1 before:top-3 before:size-2 before:bg-ink"
        >
          {item}
        </Text>
      ))}
    </ul>
  );
}
