import Link from "next/link";
import { MemoDraft } from "@/lib/types";

export function MemoView({ memo, companyId }: { memo: MemoDraft; companyId: string }) {
  return (
    <div className="stackLg">
      <section className="heroPanel">
        <div className="heroText">
          <p className="eyebrow">Memo Generator</p>
          <h1>{memo.title}</h1>
          <p className="lede">
            Drafted for executive review with structured sections that can drop into an operating review or IC packet.
          </p>
          <p className="muted">Generated {new Date(memo.generatedAt).toLocaleString()}</p>
        </div>
        <Link href={`/company/${companyId}`} className="secondaryButton">
          Back to Company
        </Link>
      </section>
      <section className="panel memoPanel">
        {memo.sections.map((section) => (
          <div key={section.heading} className="memoSection">
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
