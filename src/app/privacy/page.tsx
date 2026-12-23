import type { Metadata } from "next";
import NextLink from "next/link";
import { Text } from "@/design-system";
import { Body, Bullets, Paper, Section } from "@/components/Paper";
import { site } from "@/lib/site";

/* 앱이 모으거나 보내는 정보, 광고, 결제가 바뀌면 같은 날 이 문서도 고친다 */
export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: `${site.appName} 앱의 개인정보 처리방침입니다.`,
  alternates: { canonical: "/privacy" },
};

const mail = (
  <a href={`mailto:${site.supportEmail}`} className="underline underline-offset-4">
    {site.supportEmail}
  </a>
);

export default function PrivacyPage() {
  return (
    <Paper
      title="개인정보 처리방침"
      note={
        <>
          시행일: 2026년 12월 23일.{" "}
          <a href="#english" className="underline underline-offset-4">
            English below
          </a>
        </>
      }
    >
      <Section title="한 줄 요약">
        <Body>
          {site.appName}는 개인정보를 모으지 않습니다. 게임 기록은 이용자의 휴대폰 안에만 있고, 앱은 인터넷으로 아무것도 보내지
          않습니다.
        </Body>
      </Section>

      <Section title="1. 처리하는 개인정보">
        <Body>
          없습니다. 앱에는 회원 가입, 로그인, 서버, 광고, 결제, 분석 도구가 없습니다. {site.name}(이하 ‘개발자’)는 이용자의 이름,
          연락처, 기기 정보, 이용 기록을 받지 않으며 볼 수도 없습니다.
        </Body>
      </Section>

      <Section title="2. 휴대폰 안에 저장되는 것">
        <Bullets
          items={[
            "게임 기록: 모은 PP, 찍은 특성, 열린 공책, 하던 판, 설정집에 모은 항목, 마지막으로 논 날, 잼민이가 기억하는 지난 판의 일",
            "설정: 소리와 진동을 켰는지, 연습판을 했는지",
          ]}
        />
        <Body>
          휴대폰을 iCloud나 Google 계정에 백업하면 위 내용이 그 백업에 들어갈 수 있습니다. 이는 Apple과 Google의 기능이며, 개발자에게
          전달되지 않습니다.
        </Body>
      </Section>

      <Section title="3. 앱이 쓰는 기능">
        <Body>
          지울 때 손맛을 내려고 휴대폰의 진동을 씁니다. 카메라, 마이크, 사진, 위치, 연락처 권한은 요청하지 않습니다.
        </Body>
      </Section>

      <Section title="4. 제3자 제공, 처리 위탁, 국외 이전">
        <Body>없습니다. 앱이 어떤 정보도 휴대폰 밖으로 보내지 않기 때문입니다.</Body>
      </Section>

      <Section title="5. 보관과 삭제">
        <Body>
          기록은 앱을 지울 때까지 휴대폰에 남습니다. 게임 설정의 ‘기록 다 지우기’를 누르거나 앱을 지우면 함께 지워지며, 개발자는
          지워진 기록을 되살려 드릴 수 없습니다. 다만 Google 계정이나 iCloud에 백업해 두었다면, 앱을 다시 설치하거나 휴대폰을
          복원할 때 백업에 남은 기록이 돌아올 수 있습니다.
        </Body>
      </Section>

      <Section title="6. 어린이의 개인정보">
        <Body>누구에게서도 개인정보를 모으지 않으므로 만 14세 미만 어린이의 개인정보도 모으지 않습니다.</Body>
      </Section>

      <Section title="7. 이 웹페이지">
        <Body>
          방문 기록 분석 도구, 광고, 쿠키를 쓰지 않습니다. 다만 페이지를 전달하는 Cloudflare가 보안과 전송을 위해 접속 IP 주소 같은
          기록을 잠시 처리할 수 있습니다. 메일로 문의하면 보낸 주소와 내용을 답장하는 데만 쓰고, 문의가 끝나면 지웁니다.
        </Body>
      </Section>

      <Section title="8. 방침의 변경">
        <Body>
          광고나 결제처럼 정보를 다루는 기능이 생기면, 그 기능을 내기 전에 이 페이지의 내용과 시행일을 먼저 고치고 앱 업데이트 안내에도
          적습니다.
        </Body>
      </Section>

      <Section title="9. 문의">
        <Body>
          개인정보에 관한 문의는 {mail} 또는{" "}
          <NextLink href="/support" className="underline underline-offset-4">
            지원 페이지
          </NextLink>
          로 보내 주세요. 운영자는 {site.name}입니다.
        </Body>
      </Section>

      <div lang="en" id="english" className="pt-16">
        <Text as="h2" variant="heading">
          Privacy Policy
        </Text>
        <Body>Effective date: December 23, 2026.</Body>

        <Section title="In one line">
          <Body>
            Notebook RPG (공책 RPG) collects no personal data. Your game progress stays on your phone, and the app sends nothing over
            the internet.
          </Body>
        </Section>
        <Section title="What we collect">
          <Body>
            Nothing. The app has no accounts, no server, no ads, no purchases and no analytics. The developer, {site.name}, never
            receives your name, contacts, device details or usage.
          </Body>
        </Section>
        <Section title="What is stored on your phone">
          <Body>
            Game progress, the date you last played, and settings such as sound and vibration. If you back up your phone to iCloud or a Google account, this data
            may be part of that backup. Nothing is sent to the developer.
          </Body>
        </Section>
        <Section title="Permissions">
          <Body>
            The app uses vibration. It does not ask for the camera, microphone, photos, location or contacts.
          </Body>
        </Section>
        <Section title="Deleting your data">
          <Body>
            Choose “기록 다 지우기” (erase all progress) in the game settings, or delete the app. The developer cannot recover deleted
            progress. If your phone was backed up to a Google account or iCloud, progress in that backup may come back when you reinstall
            the app or restore your phone.
          </Body>
        </Section>
        <Section title="Children">
          <Body>The app collects no personal data from anyone, including children.</Body>
        </Section>
        <Section title="This website">
          <Body>
            No analytics, ads or cookies. Cloudflare, which delivers this page, may briefly process connection data such as IP addresses
            for security and delivery.
          </Body>
        </Section>
        <Section title="Changes and contact">
          <Body>
            If a future version adds ads or purchases, this page will be updated before that version is released. Questions: {mail}
          </Body>
        </Section>
      </div>
    </Paper>
  );
}
