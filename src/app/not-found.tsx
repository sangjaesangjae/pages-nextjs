import type { Metadata } from "next";
import NextLink from "next/link";
import { Paper, Body } from "@/components/Paper";

export const metadata: Metadata = {
  title: "찢어진 장",
};

export default function NotFound() {
  return (
    <Paper title="찢어진 장">
      <Body>
        누가 이 장을 뜯어 갔어요. 주소를 다시 확인하거나{" "}
        <NextLink href="/" className="underline underline-offset-4">
          첫 장
        </NextLink>
        으로 돌아가 주세요.
      </Body>
    </Paper>
  );
}
