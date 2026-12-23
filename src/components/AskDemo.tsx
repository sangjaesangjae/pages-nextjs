"use client";

import { useState } from "react";
import game from "@/data/game.json";
import { cn, typography } from "@/design-system";
import { Px, type ArtName } from "./Px";

const { events, says } = game;
type Option = (typeof events)[number]["options"][number];
type Verdict = keyof Option["odds"];

const PLACE = Object.fromEntries(events.map((e) => [e.place, `place-${e.art}` as ArtName]));
const RISK = ["text-ink-soft", "text-caution", "text-pen", "text-pen"];
/* 얻은 것은 초록, 잃은 것은 빨강 */
const TONE = { gain: "text-good", loss: "text-pen" };

/* 잼민이가 말하는 중(ask), 우길 수 있는 나쁜 판정(bad), 끝(done) */
type State = {
  turn: number;
  at: "ask" | "bad" | "done";
  place: string;
  line: string;
  result: string;
  tone: keyof typeof TONE;
  stamp: ArtName | null;
  face: ArtName;
  option: Option | null;
};

const deal = (turn: number): State => {
  const event = events[turn % events.length];
  return { turn, at: "ask", place: event.place, line: event.text, result: "", tone: "gain", stamp: null, face: "jaem-idle", option: null };
};

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function roll(odds: Option["odds"]): Verdict {
  const all = Object.entries(odds) as [Verdict, number][];
  let left = Math.random() * all.reduce((sum, [, n]) => sum + n, 0);
  for (const [verdict, n] of all) if ((left -= n) < 0) return verdict;
  return "good";
}

function judge(state: State, option: Option): State {
  const verdict = roll(option.odds);
  const next = { ...state, option, stamp: `stamp-${verdict}` as ArtName };
  switch (verdict) {
    case "good":
      return { ...next, at: "done", face: "jaem-shout", line: option.good, result: option.gain };
    case "gift":
      return { ...next, at: "done", face: "jaem-shout", line: pick(says.gift), result: "지우개 힘과 지우개똥을 같이 받음" };
    case "warp": {
      const place = pick(Object.keys(PLACE).filter((p) => p !== state.place));
      return { ...next, at: "done", face: "jaem-point", place, line: pick(says.warp).replace("{p}", place), result: "보상 대신 지우개똥만 조금" };
    }
    case "hurt":
      return { ...next, at: "bad", face: "jaem-point", line: option.bad, tone: "loss", result: `체력 -${option.hurt}` };
    case "ruin":
      return { ...next, at: "bad", face: "jaem-point", line: pick(says.ruin), tone: "loss", result: "지우개 힘 강화가 깎임" };
    case "nerf":
      return { ...next, at: "bad", face: "jaem-point", line: pick(says.nerf), tone: "loss", result: "지우개 힘 -20%" };
  }
}

function argue(state: State): State {
  if (Math.random() < game.argue)
    return { ...state, at: "done", stamp: "stamp-win", face: "jaem-shock", line: pick(says.yes), tone: "gain", result: `판정 취소, ${state.option?.gain}` };
  return { ...state, at: "done", stamp: "stamp-no", face: "jaem-sulk", line: pick(says.no), result: `${state.result}, 억울함 +1` };
}

/* 게임의 상황을 그대로 옮긴 맛보기: 부탁하고, 판정받고, 억울하면 한 번 우긴다 */
export function AskDemo() {
  const [state, setState] = useState(() => deal(0));
  const event = events[state.turn % events.length];

  return (
    <div className="lg:grid lg:grid-cols-[708px_1fr] lg:gap-10">
      <div className="relative pt-50 lg:pt-42">
        <Px name={state.face} className="absolute bottom-[calc(100%-13.5rem)] left-0 lg:bottom-[calc(100%-11.5rem)] lg:left-4" />
        <p
          aria-live="polite"
          className={cn(typography.body, "say absolute bottom-[calc(100%-12rem)] left-42 max-w-[calc(100%-10.5rem)] leading-7 lg:bottom-[calc(100%-10rem)] lg:left-54 lg:max-w-[calc(100%-13.5rem)]")}
        >
          {state.line}
          {state.result && <span className={cn("mt-1 block", TONE[state.tone])}>{state.result}</span>}
        </p>
        <div className="sheet relative">
          <div className="relative h-75 overflow-hidden">
            <Px name={PLACE[state.place]} className="absolute bottom-0 left-1/2 -ml-85" />
            <Px name="hero" className="absolute bottom-8 left-3 lg:left-20" />
            {state.place === event.place && <Px name={`prop-${event.art}` as ArtName} className="absolute bottom-8 right-0 lg:right-16" />}
            {state.stamp && (
              <span key={state.stamp} className="stamp absolute inset-x-0 top-2 flex justify-center">
                <Px name={state.stamp} />
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:mt-46">
        {state.at === "ask" &&
          event.options.map((option, index) => (
            <button
              key={option.t}
              type="button"
              /* 장을 넘기면 방금 누른 연필이 사라지니, 초점을 첫 쪽지로 옮긴다 */
              autoFocus={state.turn > 0 && index === 0}
              className="slip"
              onClick={() => setState(judge(state, option))}
            >
              <span className={cn(typography.heading, "block")}>{option.t}</span>
              <span className={cn(typography.note, "flex justify-between gap-4")}>
                {option.gain}
                <span className={RISK[option.risk]}>{game.risk[option.risk]}</span>
              </span>
            </button>
          ))}
        {state.at === "bad" && (
          <>
            <button type="button" autoFocus className="shout" onClick={() => setState(argue(state))}>
              <span className={cn(typography.heading, "block")}>그런 게 어딨어!</span>
              <span className={typography.note}>우겨서 통하면 판정이 취소돼요</span>
            </button>
            <button
              type="button"
              className="slip"
              onClick={() => setState({ ...state, at: "done", face: "jaem-idle", line: pick(says.cool), result: `${state.result}, 억울함 +1` })}
            >
              <span className={cn(typography.heading, "block")}>쳇, 알았어</span>
              <span className={typography.note}>억울함은 판이 끝나면 PP로 바뀌어요</span>
            </button>
          </>
        )}
        {state.at === "done" && (
          <button type="button" autoFocus className={cn(typography.heading, "pencil")} onClick={() => setState(deal(state.turn + 1))}>
            다음 장 넘기기
          </button>
        )}
      </div>
    </div>
  );
}
