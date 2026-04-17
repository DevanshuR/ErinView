import { IngestionPanel } from "@/components/ingestion-panel";
import { IngestionWorkbench } from "@/components/ingestion-workbench";

export default function IngestionPage() {
  return (
    <div className="stackLg">
      <section className="heroPanel">
        <div className="heroText">
          <p className="eyebrow">Normalization Workflow</p>
          <h1>Messy portfolio uploads, standardized into one operating view</h1>
          <p className="lede">
            The ingestion layer demonstrates how inconsistent company reporting can still feed a usable portfolio operating system.
          </p>
        </div>
      </section>
      <IngestionWorkbench />
      <IngestionPanel />
    </div>
  );
}
