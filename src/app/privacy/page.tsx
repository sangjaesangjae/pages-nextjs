import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Text } from "@/design-system";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: `${site.appName} 앱의 개인정보 처리방침입니다.`,
  alternates: { canonical: "/privacy" },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <Text as="h2" variant="heading-sm" className="text-ink">
        {title}
      </Text>
      <div className="mt-2 flex flex-col gap-2">{children}</div>
    </section>
  );
}

function Body({ children }: { children: ReactNode }) {
  return (
    <Text variant="body-md" className="text-body">
      {children}
    </Text>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1 pl-5">
      {items.map((item, index) => (
        <Text as="li" variant="body-md" className="text-body" key={index}>
          {item}
        </Text>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Text as="h1" variant="display-lg" className="text-ink">
        개인정보 처리방침
      </Text>
      <Text variant="body-sm" className="mt-2 text-mute">
        시행일: 2026년 12월 24일
      </Text>

      <Section title="1. 총칙">
        <Body>
          {site.name}(이하 &ldquo;개발자&rdquo;)는 모바일 퍼즐 게임
          &lsquo;{site.appName}&rsquo;(이하 &ldquo;앱&rdquo;) 이용자의
          개인정보를 소중히 여기며, 「개인정보 보호법」 등 관련 법령을
          준수합니다. 본 방침은 앱 이용 과정에서 어떤 정보가 처리되는지, 그
          목적과 보관 방식, 그리고 이용자가 행사할 수 있는 권리를 설명합니다.
        </Body>
      </Section>

      <Section title="2. 개발자가 처리하는 정보 (계정과 게임 기록)">
        <Body>
          앱은 회원가입이나 로그인 없이 이용할 수 있습니다. 앱을 다시 설치해도
          기록을 이어 갈 수 있도록 앱을 처음 실행할 때 무작위 식별자로 된 익명
          계정이 자동으로 만들어지고, 아래 정보가 이 계정에 저장됩니다. 이메일
          주소는 이용자가 Apple 계정을 연결한 경우에만 받습니다.
        </Body>
        <Bullets
          items={[
            "계정 식별자(무작위로 만들어진 값. Apple 계정을 연결하면 Apple이 제공하는 이용자 식별자가 더해집니다)",
            "이메일 주소(Apple 계정을 연결한 경우에만. “나의 이메일 가리기”를 고르면 가린 주소)",
            "닉네임(직접 정하지 않으면 무작위 기본 이름)",
            "퍼즐별 클리어 여부와 최고 기록, 레벨 진행도, 연속 플레이 기록과 달력, 메달 점수, 게임 통계, 업적·이벤트·승급전·주간 토너먼트 기록",
            "보유·사용한 잎과 힌트 수, 보유·착용한 캐릭터·테두리·테마",
            "친구 초대 코드와 초대 관계(코드를 넣은 경우)",
            "처음 결제한 날짜(결제한 경우에만. 상품·금액·카드 정보는 저장하지 않습니다)",
            "이름 신고 기록(랭킹에서 다른 이용자의 이름을 신고한 경우에만. 신고한 계정과 신고된 계정의 식별자, 그때 보이던 이름, 신고한 때이며 둘 중 한쪽이 계정을 삭제하면 지워집니다)",
          ]}
        />
        <Body>
          이 정보는 기록 백업과 기기 이전, 랭킹 표시와 부적절한 이름 숨기기, 초대
          보상, 결제 혜택(광고 제거) 유지에만 쓰입니다. 닉네임, 착용한 캐릭터·테두리, 순위에 쓰이는
          점수와 기록은 다른 이용자에게 보이며, 이메일 주소와 결제 날짜를 비롯한
          그 밖의 정보는 본인만 볼 수 있습니다. 앱 설정 값은 이용자 기기에만
          저장됩니다.
        </Body>
      </Section>

      <Section title="3. 사용 기록과 오류 기록 (Google Firebase)">
        <Body>
          앱을 개선하고 오류를 고치기 위해 아래 정보를 Google Firebase로
          수집합니다. 닉네임, 이메일 주소, 계정 식별자, 초대 코드, 직접 만든
          퍼즐의 제목은 보내지 않으며, 광고 식별자(IDFA)도 여기에는 쓰지
          않습니다.
        </Body>
        <Bullets
          items={[
            "앱 사용 기록: 판의 시작과 끝(모드·크기·난이도·결과·걸린 시간), 기능을 처음 연 때, 힌트·광고 이용, 결제가 일어났는지 (14개월 보관)",
            "기기 정보: 기종, 운영체제 버전, 언어, 국가 수준의 위치 (14개월 보관)",
            "앱 설치마다 임의로 만들어지는 설치 식별자 (14개월 보관)",
            "오류 기록: 앱이 멈췄을 때의 오류 내용과 그 직전 화면 이름 (90일 보관)",
          ]}
        />
        <Body>
          앱의 설정 → 데이터 → &lsquo;사용 통계 보내기&rsquo;를 끄면 더 이상 보내지
          않습니다. 유럽경제지역·영국·스위스 등 동의가 필요한 지역에서는 동의하기
          전에 사용 기록을 보내지 않습니다.
        </Body>
      </Section>

      <Section title="4. 광고 서비스를 통해 자동으로 수집되는 정보 (Google AdMob)">
        <Body>
          앱은 무료 서비스 제공을 위해 Google AdMob 광고를 표시합니다. 광고가
          게재되는 과정에서 Google은 다음과 같은 정보를 자동으로 수집할 수
          있습니다.
        </Body>
        <Bullets
          items={[
            "광고 식별자(IDFA) 또는 기기 식별자(IDFV)",
            "IP 주소 및 이를 통한 대략적인 위치 정보",
            "기기 모델, 운영체제 버전, 언어 설정 등 기기 정보",
            "광고 조회·클릭 등 광고와의 상호작용 기록",
          ]}
        />
        <Body>
          이 정보는 광고 게재와 게재 빈도 제한, 광고 성과 측정, 부정 클릭
          방지, 그리고 이용자가 추적에 동의한 경우 맞춤형 광고 제공을 위해
          사용됩니다. 자세한 내용은{" "}
          <a
            href="https://policies.google.com/privacy"
            className="text-ink underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google 개인정보처리방침
          </a>
          과{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            className="text-ink underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google 광고 기술 정책
          </a>
          을 참고해 주세요.
        </Body>
      </Section>

      <Section title="5. 앱 추적 투명성(ATT) 권한">
        <Body>
          앱은 iOS 정책에 따라 맞춤형 광고를 위한 추적을 시작하기 전에 Apple의
          앱 추적 투명성(App Tracking Transparency) 권한을 요청합니다. 추적을
          거부하더라도 앱의 모든 기능을 동일하게 이용할 수 있으며, 이 경우
          맞춤형이 아닌 일반 광고가 표시됩니다.
        </Body>
      </Section>

      <Section title="6. 처리 위탁, 제3자 제공 및 국외 이전">
        <Body>
          개발자는 이용자의 정보를 제3자에게 제공하거나 판매하지 않습니다.
          다만 서비스 운영을 위해 아래와 같이 처리를 맡기고 있습니다.
        </Body>
        <Bullets
          items={[
            <>
              <strong>Supabase Inc.(미국):</strong> 2항의 계정과 게임 기록
              저장, 랭킹을 위한 서버 운영. 정보는 대한민국(서울) 리전 서버에
              저장됩니다.
            </>,
            <>
              <strong>Google LLC(미국):</strong> 3항의 사용 기록·오류 기록
              수집(Firebase Analytics, Crashlytics)과 앱 설정 값 내려받기(Remote
              Config), 4항의 광고 게재. Google이 수집하는
              정보는 Google의 개인정보처리방침을 따르며, Google의 서버는 국외(미국
              등)에 위치할 수 있어 해당 정보는 국외에서 처리될 수 있습니다.
            </>,
          ]}
        />
      </Section>

      <Section title="7. 개인정보의 보유 및 파기">
        <Body>
          2항의 정보는 이용자가 계정을 삭제하거나 서비스가 종료될 때까지
          보관하며, 그 뒤에는 지체 없이 복구할 수 없는 방법으로 파기합니다. 앱의
          설정 → 계정 → &lsquo;계정 삭제&rsquo;를 누르면 서버에 저장된 정보가 바로
          삭제됩니다. 앱만 지우면 서버에 저장된 기록은 남아 있습니다. 기기에
          저장된 데이터는 앱을 삭제하면 함께 삭제됩니다. 3항의 정보는 표시한
          기간이 지나면 삭제됩니다.
        </Body>
      </Section>

      <Section title="8. 이용자의 권리와 행사 방법">
        <Bullets
          items={[
            <>
              <strong>추적 거부:</strong> 설정 → 개인정보 보호 및 보안 → 추적
              → &lsquo;{site.appName}&rsquo; 허용 끄기
            </>,
            <>
              <strong>맞춤형 광고 제한:</strong> 설정 → 개인정보 보호 및 보안
              → Apple 광고 → 맞춤형 광고 끄기
            </>,
            <>
              <strong>Google 광고 개인화 설정:</strong>{" "}
              <a
                href="https://adssettings.google.com"
                className="text-ink underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                adssettings.google.com
              </a>
              에서 관리
            </>,
            <>
              <strong>계정과 기록 삭제:</strong> 앱의 설정 → 계정 →
              &lsquo;계정 삭제&rsquo;에서 바로 지울 수 있습니다. 앱을 쓸 수 없는
              경우에는 11항의 이메일로 닉네임과 함께 요청해 주세요
            </>,
            <>
              <strong>사용 통계 보내기 끄기:</strong> 앱의 설정 → 데이터 →
              &lsquo;사용 통계 보내기&rsquo;
            </>,
            <>
              <strong>열람·정정:</strong> 닉네임은 앱의 설정에서 언제든 바꿀 수
              있습니다. 그 밖의 요청은 11항의 이메일로 보내 주시면 지체 없이
              처리합니다
            </>,
          ]}
        />
      </Section>

      <Section title="9. 아동의 개인정보">
        <Body>
          앱은 아동을 주된 이용 대상으로 하지 않으며, 아동의 개인정보를 인지한
          상태로 수집하지 않습니다.
        </Body>
      </Section>

      <Section title="10. 처리방침의 변경">
        <Body>
          법령이나 서비스 내용의 변경에 따라 본 방침이 수정될 수 있습니다.
          변경 시 이 페이지에 게시하고 상단의 시행일을 갱신하며, 중요한 변경이
          있는 경우 앱 업데이트 안내 등을 통해 함께 알립니다.
        </Body>
      </Section>

      <Section title="11. 문의처">
        <Body>
          개인정보 관련 문의, 의견, 권리 행사 요청은 아래로 연락해 주세요.
        </Body>
        <Bullets
          items={[
            <>운영자: {site.name}</>,
            <>
              이메일:{" "}
              <a
                href={`mailto:${site.supportEmail}`}
                className="text-ink underline"
              >
                {site.supportEmail}
              </a>
            </>,
          ]}
        />
      </Section>

      <Section title="English summary">
        <Body>
          You can play without signing up. The first launch creates an anonymous
          account, and your game progress, nickname and rankings are backed up to
          it. If you link your Apple Account, we receive the email address Apple
          shares with us and store it with that account so you can move to another
          device. If you make a purchase we store only the date of your first
          purchase, so ads stay off after a reinstall. We never see your payment
          details. Your nickname, equipped character and scores are visible to
          other players on leaderboards. If you report another player&rsquo;s name,
          we store both account numbers and that name so we can hide it. You can
          delete the account and all of this data in Settings &gt; Account &gt;
          Delete account.
        </Body>
        <Body>
          We use Google Firebase (Analytics, Crashlytics, Remote Config) to
          understand how the app is used and to fix crashes. We collect usage
          events, device information (model, OS version, language, country), a
          random app-installation ID (kept for 14 months) and crash logs (kept for
          90 days). We do not send your nickname, email, account ID or the
          advertising identifier to analytics. You can turn this off at any time
          in Settings &gt; Data &gt; Send usage statistics.
        </Body>
        <Body>
          Ads are served by Google AdMob, which may use device identifiers,
          approximate location derived from your IP address and ad interactions.
          Personalized ads are shown only if you allow tracking. Game data is
          stored by Supabase Inc. in Seoul, South Korea; Google may process data in
          the United States and other countries. Questions: {site.supportEmail}
        </Body>
      </Section>
    </main>
  );
}
