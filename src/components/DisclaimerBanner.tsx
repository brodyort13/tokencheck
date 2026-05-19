import { DISCLAIMER_TEXT } from "@/lib/constants";

export default function DisclaimerBanner() {
  return (
    <aside className="border border-borderLight bg-background px-4 py-4 sm:px-5">
      <p className="text-[13px] italic leading-relaxed text-mutedForeground">
        {DISCLAIMER_TEXT}
      </p>
    </aside>
  );
}
