import type { Metadata } from "next";
import NextLink from "next/link";
import { Body, Bullets, Paper, Section } from "@/components/Paper";
import { site } from "@/lib/site";

/* 광고나 결제가 생기면 같은 날 제4조를 고치고 조항을 더한다 */
export const metadata: Metadata = {
  title: "이용약관",
  description: `${site.appName} 앱의 이용약관입니다.`,
  alternates: { canonical: "/terms" },
};

const privacy = (
  <NextLink href="/privacy" className="underline underline-offset-4">
    개인정보 처리방침
  </NextLink>
);

export default function TermsPage() {
  return (
    <Paper title="이용약관" note="시행일: 2026년 12월 23일">
      <Section title="제1조 (목적)">
        <Body>
          이 약관은 {site.name}(이하 ‘개발자’)가 제공하는 모바일 게임 ‘{site.appName}’(이하 ‘서비스’)의 이용 조건과 절차, 개발자와
          이용자의 권리, 의무, 책임을 정하는 것을 목적으로 합니다.
        </Body>
      </Section>

      <Section title="제2조 (정의)">
        <Bullets
          items={[
            `서비스: 개발자가 iOS와 안드로이드 앱으로 제공하는 ${site.appName}와 그에 딸린 기능 전부`,
            "이용자: 이 약관에 따라 서비스를 이용하는 사람",
            "앱 데이터: 서비스를 이용하는 동안 생겨 이용자의 휴대폰에 저장되는 게임 기록(PP, 특성, 열린 공책, 하던 판 등)과 설정",
          ]}
        />
      </Section>

      <Section title="제3조 (약관의 효력과 변경)">
        <Body>
          이 약관은 이 페이지에 올리는 때부터 효력이 생깁니다. 개발자는 관련 법령을 어기지 않는 범위에서 약관을 바꿀 수 있으며, 바꿀 때는
          적용일과 이유를 적어 적용일 7일 전부터 알립니다. 이용자에게 불리한 변경은 30일 전에 알립니다.
        </Body>
      </Section>

      <Section title="제4조 (서비스의 내용)">
        <Bullets
          items={[
            "공책에 그린 낙서를 지우고, 상황에 답하고, 보스를 물리치는 1인용 게임",
            "판마다 모은 PP로 특성을 찍어 다음 판에 이어 가는 성장 기능",
            "서비스는 무료이며, 회원 가입과 인터넷 연결 없이 이용할 수 있습니다",
          ]}
        />
      </Section>

      <Section title="제5조 (앱 데이터의 저장과 한계)">
        <Body>
          앱 데이터는 이용자의 휴대폰에만 저장되며 개발자의 서버로 보내지 않습니다. 앱을 지우거나 휴대폰을 초기화하면 앱 데이터도
          지워지고, 개발자는 지워진 데이터를 되살려 드릴 수 없습니다.
        </Body>
      </Section>

      <Section title="제6조 (지식재산권)">
        <Body>
          서비스에 든 그림, 소리, 글의 저작권과 지식재산권은 개발자 또는 정당한 권리자에게 있습니다. 게임 화면을 찍은 사진과 영상은
          자유롭게 올릴 수 있습니다. 그 밖에 개발자의 동의 없이 서비스의 내용을 복제하거나 배포하거나 고쳐서 쓸 수 없습니다.
        </Body>
      </Section>

      <Section title="제7조 (이용자의 의무)">
        <Body>이용자는 다음 행위를 해서는 안 됩니다.</Body>
        <Bullets
          items={[
            "앱을 역설계하거나 분해하거나 소스 코드를 뽑아내려는 행위. 다만 법령이 허용하는 경우는 예외로 합니다",
            "서비스의 이름과 그림을 이용해 개발자인 것처럼 속이는 행위",
            "관련 법령이나 이 약관을 어기는 행위",
          ]}
        />
      </Section>

      <Section title="제8조 (미성년자의 이용)">
        <Body>서비스는 회원 가입과 결제가 없어 나이에 상관없이 이용할 수 있습니다. 앱 마켓에 표시된 이용 등급을 확인해 주세요.</Body>
      </Section>

      <Section title="제9조 (개인정보 보호)">
        <Body>개발자는 서비스에서 개인정보를 모으지 않습니다. 자세한 내용은 {privacy}에 있습니다.</Body>
      </Section>

      <Section title="제10조 (서비스의 변경과 중단)">
        <Body>
          개발자는 서비스를 고치거나 바꿀 수 있습니다. 서비스 전부를 그만둘 때는 30일 전까지 앱이나 이 웹페이지에서 알립니다. 이미 설치한
          앱은 그 뒤에도 인터넷 없이 이용할 수 있습니다.
        </Body>
      </Section>

      <Section title="제11조 (책임의 제한)">
        <Body>
          개발자는 다음 손해에 책임을 지지 않습니다. 다만 개발자의 고의나 중대한 과실로 생긴 손해는 그렇지 않습니다.
        </Body>
        <Bullets
          items={[
            "천재지변처럼 개발자가 어찌할 수 없는 일로 생긴 손해",
            "휴대폰의 고장, 분실, 초기화로 앱 데이터가 사라진 손해",
            "이용자가 이 약관을 어겨 생긴 손해",
          ]}
        />
      </Section>

      <Section title="제12조 (준거법과 분쟁 해결)">
        <Body>
          이 약관은 대한민국 법령에 따라 해석하며, 서비스 이용과 관련한 분쟁은 민사소송법에 따른 관할 법원에서 해결합니다.
        </Body>
      </Section>

      <Section title="제13조 (문의)">
        <Body>
          이 약관에 관한 문의는{" "}
          <a href={`mailto:${site.supportEmail}`} className="underline underline-offset-4">
            {site.supportEmail}
          </a>
          로 보내 주세요.
        </Body>
      </Section>
    </Paper>
  );
}
