import type { Metadata } from "next";
import { FaqRow, Text } from "@/design-system";
import { Body, Bullets, Paper, Section } from "@/components/Paper";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "지원",
  description: `${site.appName} 문의처와 자주 묻는 말이에요.`,
  alternates: { canonical: "/support" },
};

const faqs = [
  {
    q: "기록은 어디에 저장되나요?",
    a: "휴대폰 안에만 저장돼요. 앱을 지우거나 휴대폰을 초기화하면 기록도 지워지고, 개발자가 되살려 드릴 수는 없어요. Google 계정이나 iCloud에 백업해 두었다면 돌아올 수도 있어요.",
  },
  {
    q: "휴대폰을 바꾸면 기록을 옮길 수 있나요?",
    a: "앱 안에는 옮기는 기능이 없어요. 휴대폰을 통째로 백업해서 새 휴대폰에 되돌리면 같이 옮겨질 수 있어요.",
  },
  {
    q: "하던 판이 중간에 꺼졌어요.",
    a: "앱을 다시 열면 마지막으로 넘긴 장부터 이어서 할 수 있어요. 이어지지 않으면 어느 장이었는지 메일로 알려 주세요.",
  },
  {
    q: "소리나 진동을 끄고 싶어요.",
    a: "게임 오른쪽 위에 있는 분필 세 줄을 누르면 따로 끌 수 있어요.",
  },
  {
    q: "운석을 맞고 판이 끝났어요. 버그인가요?",
    a: "버그가 아니에요. 정말 가끔 떨어져요. 대신 억울함을 받고, 판이 끝나면 PP로 바뀌어요.",
  },
];

export default function SupportPage() {
  return (
    <Paper title="지원" note={`${site.appName}를 하다가 막히거나 이상한 게 보이면 메일로 알려 주세요.`}>
      <Section title="메일 보내기">
        <Body>
          <a
            href={`mailto:${site.supportEmail}?subject=${encodeURIComponent(`${site.appName} 문의`)}`}
            className="underline underline-offset-4"
          >
            {site.supportEmail}
          </a>
        </Body>
        <Body>버그라면 아래 내용을 함께 적어 주세요. 더 빨리 찾을 수 있어요.</Body>
        <Bullets items={["휴대폰 이름(예: 아이폰 17, 갤럭시 S26)", "iOS나 안드로이드 버전", "어느 화면에서 무엇을 하다가 생겼는지"]} />
      </Section>

      <div className="pt-8">
        <Text as="h2" variant="heading" className="pb-8">
          자주 묻는 말
        </Text>
        {faqs.map((faq) => (
          <FaqRow key={faq.q} question={faq.q} answer={faq.a} />
        ))}
      </div>
    </Paper>
  );
}
