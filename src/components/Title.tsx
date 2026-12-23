import words from "@/data/words.json";
import { cn } from "@/design-system";
import { Px, type ArtName } from "./Px";

type WordKey = keyof typeof words;

/* 큰 제목. 게임에서 그린 글자 그림을 낱말마다 한 장씩 늘어놓아 어절 단위로 줄이 바뀐다 */
export function Title({
  children,
  tone = "ink",
  as: Tag = "h2",
  className,
}: {
  children: string;
  tone?: "ink" | "wood" | "chalk";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Tag className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden className={cn("-ml-1 flex flex-wrap gap-x-2")}>
        {children.split(" ").map((word) => (
          <Px key={word} name={words[`${tone}|${word}` as WordKey] as ArtName} eager />
        ))}
      </span>
    </Tag>
  );
}
