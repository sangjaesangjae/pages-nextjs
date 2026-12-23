import type { Metadata } from "next";
import { FaqRow, Text, cn, typography } from "@/design-system";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "지원",
  description: `${site.appName} 앱 문의처와 자주 묻는 질문입니다.`,
  alternates: { canonical: "/support" },
};

const faqs = [
  {
    q: "퍼즐 진행 상황은 어디에 저장되나요?",
    a: "진행 상황은 기기에 저장되고, 앱이 자동으로 만든 익명 계정에 백업돼요. 같은 기기에서 앱을 다시 설치하면 백업된 기록을 다시 불러와요.",
  },
  {
    q: "기기를 바꾸면 기록을 옮길 수 있나요?",
    a: "네, 옮길 수 있어요. 지금 기기의 설정 → 계정에서 Apple 계정을 연결한 뒤, 새 기기에서 같은 Apple 계정을 연결하고 \u201c다른 기기의 기록 가져오기\u201d를 고르면 기록·잎·캐릭터가 따라와요.",
  },
  {
    q: "광고를 없앨 수 있나요?",
    a: "상점의 잎 충전 상품을 아무거나 한 번 구매하면 배너와 전면 광고가 사라져요. 힌트나 이어하기처럼 직접 골라서 보는 광고는 남아 있어요. 앱을 다시 설치한 뒤 광고가 보이면 설정의 구매 복원을 눌러 주세요.",
  },
  {
    q: "계정과 기록을 지우고 싶어요.",
    a: "앱의 설정 → 계정 → 계정 삭제를 누르면 서버에 저장된 기록이 바로 지워져요. 되돌릴 수 없으니 신중하게 골라 주세요.",
  },
  {
    q: "광고가 표시되지 않거나 앱이 느려요.",
    a: "네트워크 연결 상태를 확인한 뒤 앱을 완전히 종료하고 다시 실행해 보세요. 문제가 계속되면 이메일로 알려주세요.",
  },
  {
    q: "맞춤형 광고를 끄고 싶어요.",
    a: "iOS 설정 → 개인정보 보호 및 보안 → 추적에서 허용을 끄면 맞춤형이 아닌 일반 광고가 표시됩니다. 앱의 모든 기능은 동일하게 이용할 수 있어요.",
  },
  {
    q: "버그를 발견했어요. 어떻게 알려드리면 되나요?",
    a: "아래 이메일로 기기 모델명, iOS 버전, 문제가 발생한 상황을 함께 보내주시면 확인에 큰 도움이 됩니다.",
  },
  {
    q: "새 도안이나 기능을 제안하고 싶어요.",
    a: "언제든 환영이에요! 풀고 싶은 그림이나 있었으면 하는 기능을 이메일로 보내주시면 업데이트에 참고할게요.",
  },
];

const deletion = [
  "앱에서: 설정 → 계정 → 계정 삭제. 서버에 저장된 게임 기록·잎·캐릭터·닉네임·랭킹·초대·이름 신고 기록과 연결한 Apple 계정 정보가 바로 지워져요.",
  "앱을 이미 지웠거나 쓸 수 없다면: 아래 이메일로 랭킹에 보이던 닉네임을 적어 보내 주세요. 확인한 뒤 지워 드려요.",
  "사용 통계와 오류 기록은 계정과 연결돼 있지 않고, 각각 14개월·90일이 지나면 저절로 지워져요.",
];

export default function SupportPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Text as="h1" variant="display-lg" className="text-ink">
        지원
      </Text>
      <Text variant="body-md" className="mt-4 text-body">
        {site.appName}를 이용하다 궁금한 점이나 문제가 있으면 편하게 문의해
        주세요. 영업일 기준 1~2일 안에 답변드려요.
      </Text>

      {/* 문의 카드 */}
      <section className="mt-8 rounded-xl border border-hairline bg-paper p-6 sm:p-8">
        <Text as="h2" variant="heading-md" className="text-ink">
          이메일 문의
        </Text>
        <Text variant="body-sm" className="mt-2 text-body">
          아래 내용을 함께 보내주시면 더 빠르게 도와드릴 수 있어요.
        </Text>
        <ul className="mt-3 flex list-disc flex-col gap-1 pl-5">
          {["기기 모델명 (예: iPhone 15)", "iOS 버전", "문제가 발생한 화면과 상황"].map(
            (item) => (
              <Text as="li" variant="body-sm" className="text-body" key={item}>
                {item}
              </Text>
            ),
          )}
        </ul>
        <a
          href={`mailto:${site.supportEmail}?subject=${encodeURIComponent(
            `${site.appName} 문의`,
          )}`}
          className={cn(
            typography["button-md"],
            "mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-on-primary",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2",
          )}
        >
          {site.supportEmail}
        </a>
      </section>

      {/* 계정 삭제 — Google Play "데이터 보안" 양식에 적는 웹 주소(/support#delete-account). 앱이 없어도 요청할 수 있어야 한다. */}
      <section id="delete-account" className="mt-14 scroll-mt-20">
        <Text as="h2" variant="heading-lg" className="text-ink">
          계정과 기록 삭제
        </Text>
        <ul className="mt-4 flex list-disc flex-col gap-2 pl-5">
          {deletion.map((item) => (
            <Text as="li" variant="body-sm" className="text-body" key={item}>
              {item}
            </Text>
          ))}
        </ul>
        <a
          href={`mailto:${site.supportEmail}?subject=${encodeURIComponent(
            `${site.appName} 계정 삭제 요청 / Account deletion request`,
          )}`}
          className="mt-4 inline-block text-ink underline"
        >
          이메일로 삭제 요청하기 · Request deletion by email
        </a>
        <Text as="h3" variant="heading-md" className="mt-8 text-ink">
          Delete your Nemo Nemo account
        </Text>
        <Text variant="body-sm" className="mt-2 text-body">
          In the app, open Settings &gt; Account &gt; Delete account. Your game
          progress, leaves, characters, nickname, rankings, invites and name
          reports are erased from our server right away, along with any linked
          Apple Account. If you no longer have the app, email{" "}
          {site.supportEmail} with your nickname and we will delete it for you.
          Usage statistics and crash logs are not linked to your account and
          expire on their own (14 months and 90 days).
        </Text>
      </section>

      <section className="mt-14">
        <Text as="h2" variant="heading-lg" className="text-ink">
          자주 묻는 질문
        </Text>
        <div className="mt-4">
          {faqs.map((f) => (
            <FaqRow key={f.q} question={f.q} answer={f.a} />
          ))}
        </div>
      </section>
    </main>
  );
}
