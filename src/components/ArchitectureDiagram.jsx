import "./ArchitectureDiagram.scss";

const serverPath = [
  { system: "Next.js 16", purpose: "Browser UI · Netlify" },
  { system: "Express", purpose: "Idempotent job start · Render" },
  { system: "Redis", purpose: "Queue and job state" },
  { system: "Workers", purpose: "Conversion and cleanup" },
];

function ArchitectureDiagram() {
  return (
    <figure className="arch" aria-labelledby="pdflines-arch-title">
      <figcaption id="pdflines-arch-title" className="eyebrow">
        PDFLines request path
      </figcaption>
      <ol className="arch__flow" role="list" aria-label="Server processing path">
        {serverPath.map(({ system, purpose }) => (
          <li className="arch__node" key={system}>
            <strong>{system}</strong>
            <span>{purpose}</span>
          </li>
        ))}
      </ol>
      <dl className="arch__branches">
        <div>
          <dt>On-device path</dt>
          <dd>Eligible images convert to PDF in the browser.</dd>
        </div>
        <div>
          <dt>Progress stream</dt>
          <dd>Express → browser via server-sent events.</dd>
        </div>
        <div>
          <dt>Office export</dt>
          <dd>Workers → Adobe PDF Services for Word, PowerPoint, and Excel.</dd>
        </div>
      </dl>
    </figure>
  );
}

export default ArchitectureDiagram;
