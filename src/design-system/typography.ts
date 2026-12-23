/**
 * 도트 글꼴 셋. 크기는 글꼴마다 하나뿐이다(원래 크기의 두 배).
 * 더 큰 제목은 글꼴을 늘리지 않고 게임에서 그려 온 그림을 쓴다(components/Title).
 */
export const typography = {
  heading: "font-name text-[1.5rem] font-bold leading-8",
  body: "font-body text-[1.25rem] leading-8",
  note: "font-note text-[1rem] leading-6",
} as const;

export type TypographyToken = keyof typeof typography;
