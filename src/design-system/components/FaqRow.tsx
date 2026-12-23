import type { ReactNode } from "react";
import { Text } from "./Text";

export function FaqRow({ question, answer }: { question: ReactNode; answer: ReactNode }) {
  return (
    <div className="pb-8">
      <Text variant="heading">{question}</Text>
      <Text variant="body">{answer}</Text>
    </div>
  );
}
