import type { Metadata } from "next";
import Image from "next/image";
import NextLink from "next/link";
import { FaqRow, Text, cn, typography } from "@/design-system";
import game from "@/data/game.json";
import { AskDemo } from "@/components/AskDemo";
import { EraseDemo } from "@/components/EraseDemo";
import { Px, type ArtName } from "@/components/Px";
import { SiteHeader } from "@/components/SiteHeader";
import { Title } from "@/components/Title";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/* 칠판과 책상으로 이어지는 교실 하나:
 * ① 문질러 지우는 공책 ② 하는 법 ③ 게임 화면 ④ 칠판 위 세 가지
 * ⑤ 부탁해 보기 ⑥ 판정 도장 ⑦ 자주 묻는 말 ⑧ 마무리 */

const { counts, moods, books, stamps } = game;

const steps: { art: ArtName; title: string; text: string }[] = [
  {
    art: "fade",
    title: "지운다",
    text: "잼민이가 그린 낙서를 지우개로 문질러 지워요. 모인 지우개똥으로 지우개를 더 세게 만들어요.",
  },
  {
    art: "stamp-good",
    title: "부탁한다",
    text: "장을 넘기다 보면 엉뚱한 일이 생겨요. 쪽지를 골라 부탁하면, 들어줄지 부술지는 잼민이 마음이에요.",
  },
  {
    art: "ruler",
    title: "우긴다",
    text: "억울하면 “그런 게 어딨어!” 하고 우겨요. 연필이 초록 칸에 멈추면 판정이 취소돼요.",
  },
];

/* 도구가 게임 화면을 5분의 1로 줄여 도트 그대로 옮긴 사진 */
const screens = [
  { src: "erase", title: "낙서 지우기", text: "가까이 대고 문질러요", drop: "lg:mt-0" },
  { src: "argue", title: "억울한 판정", text: "꽝이 나오면 우겨 봐요", drop: "lg:mt-10" },
  { src: "boss", title: "보스의 억지", text: "맞는 말로 받아쳐요", drop: "lg:mt-4" },
  { src: "tree", title: "특성 칠판", text: "PP로 찍으면 계속 남아요", drop: "lg:mt-14" },
];

const faqs = [
  {
    q: "언제 나와요?",
    a: "만드는 중이라 날짜는 아직 없어요. 아이폰과 안드로이드에 같이 내고, 정해지면 이 페이지에 적을게요.",
  },
  {
    q: "무료인가요?",
    a: "무료예요. 첫 버전에는 광고도 결제도 없어요.",
  },
  {
    q: "인터넷이 없어도 되나요?",
    a: "돼요. 게임이 앱 안에 통째로 들어 있어서 지하철이나 비행기에서도 할 수 있어요.",
  },
  {
    q: "엔딩이 있나요?",
    a: "있어요. 공책 다섯 권을 다 깨면 끝나고, 여섯 시간쯤 걸리게 만들고 있어요.",
  },
  {
    q: "잼민이가 지우개를 부수면 어떡해요?",
    a: "그 판에서만 약해지고 다음 판에는 돌아와요. 억울한 일은 억울함으로 쌓였다가 판이 끝나면 PP로 바뀌어요.",
  },
  {
    q: "기록은 어디에 저장돼요?",
    a: "휴대폰 안에만 저장돼요. 앱을 지우면 기록도 같이 지워지고, 개발자가 되살려 드릴 수는 없어요. Google 계정이나 iCloud에 백업해 두었다면 돌아올 수도 있어요.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* ① 첫 화면 */}
      <section>
        <div className="board">
          <SiteHeader home />
          <div className="wrap pb-30 pt-6 lg:pb-16 lg:pt-8">
            <h1>
              <span className="sr-only">공책 RPG</span>
              <Px name="logo" eager className="lg:hidden" />
              <Px name="logo-big" eager className="hidden lg:block" />
            </h1>
            <Text variant="heading" className="mt-4 max-w-120 lg:mt-6">
              친구가 마스터, 나는 용사. 공책에 그린 괴물은 지우개로 지우고, 억지 판정은 우겨서 이겨요.
            </Text>
          </div>
          <div className="tray" />
        </div>

        <div className="wood">
          <div className="wrap relative pb-20 pt-2 lg:h-60 lg:pb-0">
            <EraseDemo className="lg:absolute lg:-top-110 lg:right-3 lg:w-140" />
            <div className="mt-6 flex items-end gap-6 lg:mt-0 lg:pt-8">
              <p className={cn(typography.body, "memo w-52 shrink-0 leading-7")}>
                아이폰과 안드로이드에 같이 낼 준비를 하고 있어요.
              </p>
              <div aria-hidden className="flex flex-wrap items-end gap-x-5 gap-y-4 pb-3">
                <Px name="milk" />
                <Px name="car" />
                <Px name="tama" className="hidden sm:block" />
                <span className="flex items-end gap-2">
                  <Px name="gonggi-1" />
                  <Px name="gonggi-2" className="mb-4" />
                  <Px name="gonggi-3" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wood">
        {/* ② 하는 법: 여백 선 왼쪽에 번호를 적은 필기 */}
        <section id="how" className="pb-20">
          <div className="wrap">
            <div className="sheet">
              <div className="lined relative px-2 pb-8 md:pl-34 md:pr-8">
                <span aria-hidden className="absolute inset-y-0 left-28 hidden w-1.5 border-x-2 border-margin md:block" />
                <Title className="flex min-h-24 items-end">하는 법</Title>
                <ol>
                  {steps.map((step, index) => (
                    <li key={step.title} className="relative gap-x-10 pt-8 md:flex md:items-center">
                      <div className="md:flex-1">
                        <Px name={`num-${index + 1}` as ArtName} className="float-right -mt-3 mb-3 ml-3 md:absolute md:-left-30 md:top-6 md:m-0" />
                        <Text variant="heading">{step.title}</Text>
                        <Text variant="body" className="md:max-w-120">
                          {step.text}
                        </Text>
                      </div>
                      <div className="flex h-32 items-center md:w-75 md:justify-center">
                        <Px name={step.art} />
                      </div>
                    </li>
                  ))}
                </ol>
                <Text variant="heading" className="pt-8">
                  한 판은 열세 장이에요
                </Text>
                <div className="flex h-16 items-center">
                  <Px name="road" className="hidden md:block" />
                  <Px name="road-s" className="md:hidden" />
                </div>
                <Text variant="body" className="max-w-160">
                  네모는 지우기, 동그라미는 상황, 왕관은 보스예요. 져도 PP가 남고, 그걸로 특성을 찍으면 다음 판이 쉬워져요.
                </Text>
              </div>
            </div>
          </div>
        </section>

        {/* ③ 게임 화면: 책상에 늘어놓은 사진 */}
        <section id="screens" className="pb-16">
          <div className="wrap">
            <Title tone="wood">게임 화면</Title>
          </div>
          <ul className="wrap flex snap-x items-start gap-6 overflow-x-auto pb-6 pt-6 lg:justify-between lg:overflow-visible">
            {screens.map((screen) => (
              <li key={screen.src} className={cn("shrink-0 snap-center", screen.drop)}>
                <figure className="print">
                  <Image
                    src={`/images/screens/${screen.src}.png`}
                    width={234}
                    height={506}
                    alt={`${screen.title} 화면`}
                    className="px"
                  />
                  <figcaption className="pb-1 pt-2">
                    <span className={cn(typography.body, "block leading-7")}>{screen.title}</span>
                    <span className={cn(typography.note, "block text-ink-soft")}>{screen.text}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* ④ 칠판 위 세 가지 */}
      <div className="board">
        <div className="rail" />
        <section className="wrap pb-20 pt-12">
          <Title tone="chalk">잼민이 기분</Title>
          <Text variant="body" className="mt-3 max-w-160">
            판마다 기분이 달라져요. 신나면 부탁을 제일 잘 들어주고, 삐지면 꽝이 늘어요. 얼굴부터 보고 부탁해요.
          </Text>
          <ul className="mt-8 grid gap-x-8 gap-y-4 lg:grid-cols-5">
            {[...moods].reverse().map((mood, index) => (
              <li key={mood.name} className="flex items-center gap-4 lg:block">
                <Px name={`mood-${4 - index}` as ArtName} />
                <div className="lg:mt-3">
                  <Text variant="heading" className="text-chalk-yellow">
                    {mood.name}
                  </Text>
                  <Text variant="body" className="leading-7">
                    {mood.line}
                  </Text>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap grid items-center gap-x-16 gap-y-6 pb-20 lg:grid-cols-[1.35fr_1fr]">
          {/* 휴대폰에서는 화면 밖까지 이어지는 칠판처럼 양옆을 흘려보낸다 */}
          <div className="order-2 -mx-3 flex justify-center overflow-hidden lg:order-1">
            <Px name="tree" alt="칠판에 분필로 그린 특성 그림. 가운데 주인공에서 네 갈래로 뻗어 나간다" />
          </div>
          <div className="order-1 lg:order-2">
            <Title tone="chalk">특성 칠판</Title>
            <Text variant="body" className="mt-3 max-w-110">
              판이 끝나면 PP를 받아요. 칠판에 특성을 찍으면 다음 판부터 계속 세져요. 특성은 {counts.nodes}개고, 마음이 바뀌면 PP를 전부 돌려받아 다시 찍어요.
            </Text>
          </div>
        </section>

        <section>
          <div className="wrap">
            <Title tone="chalk">공책 다섯 권</Title>
            <Text variant="body" className="mt-3 max-w-160">
              보스를 이기면 다음 공책이 열려요. 마지막 보스는 잼민이가 절대 못 깬다고 했어요.
            </Text>
          </div>
          <ul className="wrap mt-8 flex snap-x gap-4 overflow-x-auto lg:justify-between lg:overflow-visible">
            {books.map((book, index) => (
              <li key={book.name} className="flex w-52 shrink-0 snap-center flex-col justify-end">
                <span className={cn(typography.heading, "block")}>{book.name}</span>
                <span className={cn(typography.note, "mb-3 mt-1 block min-h-12 text-chalk-soft")}>{book.rule}</span>
                <Px name={`book-${index + 1}` as ArtName} alt={`표지에 보스 ${book.boss}`} />
              </li>
            ))}
          </ul>
        </section>
        <div className="tray" />
      </div>

      <div className="wood">
        {/* ⑤ 부탁해 보기 */}
        <section id="ask" className="pb-20 pt-12">
          <div className="wrap">
            <Title tone="wood">부탁해 보기</Title>
            <p className={cn(typography.body, "memo mt-3 max-w-110 leading-7")}>
              게임에 나오는 상황 {counts.events}개 중에 여섯 개예요. 판정 확률도 게임에서 쓰는 그대로예요.
            </p>
            <AskDemo />
          </div>
        </section>

        <div className="wrap grid items-start gap-x-6 gap-y-16 pb-20 lg:grid-cols-[388px_1fr]">
          {/* ⑥ 판정 도장 */}
          <section className="sheet">
            <div className="px-2 pb-4">
              <Title className="pt-4">판정 도장</Title>
              <Text variant="body" className="mt-3">
                부탁하면 잼민이가 여섯 가지 도장 중 하나를 쾅 찍어요.
              </Text>
              <dl className="mt-4 flex flex-col gap-4">
                {Object.entries(stamps).map(([key, stamp]) => (
                  <div key={key} className="flex items-center gap-4">
                    <dt className="flex w-46 shrink-0">
                      <Px name={`stamp-${key}-s` as ArtName} alt={stamp.name} />
                    </dt>
                    <dd className={cn(typography.body, "text-balance leading-7")}>{stamp.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* ⑦ 자주 묻는 말 */}
          <section id="faq" className="sheet lg:mt-10">
            <div className="lined px-2 sm:px-8">
              <Title className="mb-8 flex min-h-24 items-end">자주 묻는 말</Title>
              {faqs.map((faq) => (
                <FaqRow key={faq.q} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* ⑧ 마무리 */}
      <section className="board overflow-hidden">
        <div className="rail" />
        <div className="wrap flex flex-col gap-x-16 pt-12 lg:flex-row lg:items-end">
          <div className="lg:flex-1 lg:pb-20">
            <Title tone="chalk">한 판만 더</Title>
            <Text variant="body" className="mt-3 max-w-120">
              아이폰과 안드로이드 앱을 같이 만들고 있어요. 나오는 날이 정해지면 여기에 적을게요. 궁금한 게 있으면{" "}
              <NextLink href="/support" className="text-chalk-yellow underline underline-offset-4">
                지원 페이지
              </NextLink>
              에서 메일을 보내 주세요.
            </Text>
          </div>
          <div className="relative mt-8 h-84 w-96 max-w-full lg:mr-16">
            <Px name="jaem-big" alt="두 손을 번쩍 든 잼민이" className="absolute bottom-0 left-1/2 -ml-48" />
          </div>
        </div>
        <div className="tray relative" />
      </section>
    </main>
  );
}
