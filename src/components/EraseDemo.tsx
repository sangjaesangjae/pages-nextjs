"use client";

import { useEffect, useRef, useState } from "react";
import game from "@/data/game.json";
import { cn, typography } from "@/design-system";
import { EraseBoard } from "@/lib/erase";
import { Px } from "./Px";

/* 여기에는 강화가 없으니 강화 이야기는 뺀다 */
const PREP = game.says.prep.filter((line) => !line.includes("강화"));

/* 손가락으로 문질러 지우는 공책. 가만히 두면 지우개가 저절로 지운다 */
export function EraseDemo({ className }: { className?: string }) {
  const page = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  /* 짝수면 낙서가 있고 홀수면 다 지운 참이다 */
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const frame = page.current;
    const view = canvas.current;
    if (!frame || !view) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const board = new EraseBoard(view, calm, () => setTurn((n) => n + 1));
    const size = new ResizeObserver(() => board.resize(frame.clientWidth, frame.clientHeight));
    const sight = new IntersectionObserver(([entry]) => (entry.isIntersecting ? board.start() : board.stop()));
    const move = (event: PointerEvent) => {
      const at = view.getBoundingClientRect();
      board.pointer((event.clientX - at.left) / 2, (event.clientY - at.top) / 2, event.type !== "pointermove");
    };
    size.observe(frame);
    sight.observe(frame);
    for (const type of ["pointerenter", "pointerdown", "pointermove"] as const) view.addEventListener(type, move);
    return () => {
      size.disconnect();
      sight.disconnect();
      board.stop();
      for (const type of ["pointerenter", "pointerdown", "pointermove"] as const) view.removeEventListener(type, move);
    };
  }, []);

  const cleared = turn % 2 === 1;
  const lines = cleared ? game.says.clear : PREP;

  return (
    <div className={cn("relative", className)}>
      {/* 공책 너머로 고개를 내민 잼민이. 큰 화면에서는 두 배로 크게 */}
      {(["jaem-laugh", "jaem-shock"] as const).map((name) => (
        <span key={name} hidden={cleared !== (name === "jaem-shock")}>
          <Px name={name} eager className="absolute -top-23 left-2 lg:hidden" />
          <Px name={`${name}-big`} eager className="absolute -top-49 left-0 hidden lg:block" />
        </span>
      ))}
      <p
        aria-hidden
        className={cn(typography.body, "say absolute bottom-full left-46 max-w-[calc(100%-11.5rem)] leading-7 lg:bottom-[calc(100%+2rem)] lg:left-82 lg:max-w-[calc(100%-20.5rem)]")}
      >
        {lines[(turn >> 1) % lines.length]}
      </p>
      <div className="sheet relative">
        <div ref={page} className="h-80 overflow-hidden lg:h-[34rem]">
          <canvas
            ref={canvas}
            role="img"
            aria-label="잼민이가 공책에 그린 낙서를 지우개로 문질러 지우는 게임 맛보기"
            className="block touch-pan-y"
          />
        </div>
      </div>
      <Px name="hands" eager className="absolute left-2 top-1 lg:hidden" />
      <Px name="hands-big" eager className="absolute left-0 -top-1 hidden lg:block" />
    </div>
  );
}
