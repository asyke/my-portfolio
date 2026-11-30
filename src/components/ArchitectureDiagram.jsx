import "./ArchitectureDiagram.scss";

function ArchitectureDiagram() {
  return (
    <figure className="arch" aria-labelledby="pdflines-arch-title">
      <figcaption id="pdflines-arch-title" className="arch__caption">
        PDFLines request path
      </figcaption>
      <svg
        className="arch__svg"
        viewBox="0 0 640 220"
        role="img"
        aria-label="Browser talks to Next.js on Netlify, which calls an Express API on Render. Redis holds the job queue. Workers process files, optionally through Adobe, and progress returns over server-sent events."
      >
        <rect className="arch__box" x="16" y="24" width="120" height="52" rx="2" />
        <text className="arch__label" x="76" y="48" textAnchor="middle">
          Browser
        </text>
        <text className="arch__sub" x="76" y="66" textAnchor="middle">
          UI · EventSource
        </text>

        <line className="arch__line" x1="136" y1="50" x2="176" y2="50" />
        <polygon className="arch__arrow" points="176,50 168,46 168,54" />

        <rect className="arch__box" x="176" y="24" width="140" height="52" rx="2" />
        <text className="arch__label" x="246" y="48" textAnchor="middle">
          Next.js · Netlify
        </text>
        <text className="arch__sub" x="246" y="66" textAnchor="middle">
          Tools · i18n
        </text>

        <line className="arch__line" x1="316" y1="50" x2="356" y2="50" />
        <polygon className="arch__arrow" points="356,50 348,46 348,54" />

        <rect className="arch__box" x="356" y="24" width="140" height="52" rx="2" />
        <text className="arch__label" x="426" y="48" textAnchor="middle">
          Express · Render
        </text>
        <text className="arch__sub" x="426" y="66" textAnchor="middle">
          Jobs · SSE
        </text>

        <line className="arch__line" x1="426" y1="76" x2="426" y2="108" />
        <polygon className="arch__arrow" points="426,108 422,100 430,100" />

        <rect className="arch__box" x="356" y="108" width="140" height="52" rx="2" />
        <text className="arch__label" x="426" y="132" textAnchor="middle">
          Redis
        </text>
        <text className="arch__sub" x="426" y="150" textAnchor="middle">
          Queue · job state
        </text>

        <line className="arch__line" x1="356" y1="134" x2="316" y2="134" />
        <polygon className="arch__arrow" points="316,134 324,130 324,138" />

        <rect className="arch__box" x="176" y="108" width="140" height="52" rx="2" />
        <text className="arch__label" x="246" y="132" textAnchor="middle">
          Workers
        </text>
        <text className="arch__sub" x="246" y="150" textAnchor="middle">
          Convert · cleanup
        </text>

        <line className="arch__line" x1="246" y1="160" x2="246" y2="188" />
        <polygon className="arch__arrow" points="246,188 242,180 250,180" />

        <rect className="arch__box" x="176" y="188" width="140" height="28" rx="2" />
        <text className="arch__label" x="246" y="207" textAnchor="middle">
          Adobe when needed
        </text>

        <path
          className="arch__line"
          d="M356 50 C 520 50, 560 50, 560 134 C 560 180, 120 180, 76 180 L 76 76"
          fill="none"
        />
        <polygon className="arch__arrow" points="76,76 72,84 80,84" />
        <text className="arch__sub" x="560" y="100" textAnchor="middle">
          SSE progress
        </text>
      </svg>
    </figure>
  );
}

export default ArchitectureDiagram;
