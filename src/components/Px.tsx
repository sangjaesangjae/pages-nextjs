import Image from "next/image";
import art from "@/data/art.json";
import { cn } from "@/design-system";

export type ArtName = keyof typeof art;

/* 게임에서 뽑아 온 도트 그림. 도트 한 칸을 2px 로 키운다 */
export function Px({
  name,
  alt = "",
  eager = false,
  className,
}: {
  name: ArtName;
  alt?: string;
  eager?: boolean;
  className?: string;
}) {
  const [width, height] = art[name];
  return (
    <Image
      src={`/images/art/${name}.png`}
      width={width * 2}
      height={height * 2}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      className={cn("px", className)}
    />
  );
}
