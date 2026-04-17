import { getSampleUploadResults } from "@/lib/ingestion";

export function IngestionPanel() {
  const samples = getSampleUploadResults();

  return (
    <section className="panel">
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Ingestion Engine</p>
          <h2>Standardized messy portfolio uploads</h2>
        </div>
        <p className="muted">CSV and XLSX samples are normalized into a single internal schema.</p>
      </div>
      <div className="ingestionGrid">
        {samples.map((sample) => (
          <div key={sample.filename} className="ingestionCard">
            <div className="rowBetween">
              <strong>{sample.filename}</strong>
              <span className="themeChip">{sample.schemaDetected}</span>
            </div>
            <p className="muted">{sample.companyName}</p>
            <p><strong>Standardized at:</strong> {new Date(sample.standardizedAt).toLocaleString()}</p>
            <p><strong>Mapped fields:</strong> {sample.mappings.map((mapping) => `${mapping.sourceField} → ${mapping.normalizedKey}`).join(", ")}</p>
            <p><strong>Assumptions:</strong> {sample.assumptions.join(" ") || "No major assumptions."}</p>
            <p><strong>Missing after normalization:</strong> {sample.missingFields.join(", ") || "None"}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
