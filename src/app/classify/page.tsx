import type { Metadata } from "next";
import Questionnaire from "@/components/Questionnaire";

export const metadata: Metadata = {
  title: "Classify Your Token — TokenCheck",
  description:
    "Answer ten questions to classify your token under the SEC and CFTC March 2026 framework.",
};

export default function ClassifyPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <Questionnaire />
    </section>
  );
}
