export const siteData = {
  name: "Asylbek Ibrakhimov",
  location: "Chicago, Illinois",
  line: "Full-stack software engineer with 6+ years of experience building enterprise applications and independent products, from the interfaces people use to the systems that keep them running.",
  email: "asylbek.ibrahimov@gmail.com",
  emailHref: "mailto:asylbek.ibrahimov@gmail.com",
  url: "https://asylbek.dev/",
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/asylbek-ibrakhimov",
  },
  github: {
    label: "GitHub",
    href: "https://github.com/asyke",
  },
  gitlab: {
    label: "GitLab",
    href: "https://gitlab.com/asyke",
  },
  experience: {
    heading: "Professional Experience",
    tenure: "6+ years in software engineering",
    description:
      "Experience across enterprise applications, full-stack development, cloud infrastructure, and independent product engineering.",
    selectedHeading: "Selected Recent Roles",
    earlier: "Earlier experience includes frontend engineering and web application development.",
    roles: [
      {
        company: "Eidra",
        title: "Web Developer",
        dates: "2025–Present",
        summary:
          "At Eidra I build and maintain enterprise Next.js and TypeScript applications, working across backend service integrations and cloud migrations. Day to day that includes authentication and session management, automated testing and CI/CD improvements, plus production reliability work that keeps systems steady after release.",
        tech: [
          "Next.js",
          "TypeScript",
          "Backend integrations",
          "Auth · sessions",
          "CI/CD",
          "Cloud migrations",
        ],
      },
      {
        company: "Genpact",
        title: "Software Engineer",
        dates: "2023–2025",
        summary:
          "At Genpact I worked on enterprise insurance applications with Angular, TypeScript, Node.js, and Go. The role centered on application security and complex technical problem-solving, while also supporting cloud infrastructure and the software delivery practices used across the broader engineering organization.",
        tech: ["Angular", "TypeScript", "Node.js", "Go", "Application security", "Cloud delivery"],
      },
    ],
  },
  background:
    "Alongside my professional roles, I build and ship independent products end to end. My work spans interfaces, APIs, cloud delivery, code review, and production troubleshooting.",
  products: [
    {
      id: "pdflines",
      name: "PDFLines",
      href: "https://www.pdflines.com",
      flagship: true,
      lead:
        "Free tools to merge, convert, compress, and sign PDFs without an account or a watermark. Files that need server processing show progress as the job runs.",
      owned:
        "I designed and built PDFLines end to end, including the conversion interface, the processing API, and the job lifecycle.",
      story:
        "Redis-backed jobs report progress over server-sent events. Working uploads are removed when processing finishes, server outputs are kept for about an hour, and signed download links expire after 15 minutes. The interface is available in English, Spanish, Russian, and Hindi.",
      architecture: [
        "The Next.js 16 interface runs on Netlify. Server-bound files upload over HTTPS to the Express API on Render.",
        "Redis stores job state and the processing queue. Workers claim jobs and recover stuck work.",
        "Progress reaches the browser through SSE at /v1/jobs/:id/stream, with EventSource on the client.",
        "Job starts are idempotent. A PENDING job moves to QUEUED once, and duplicate start requests return its current status.",
        "Eligible images can convert to PDF on the device. Other conversions run on the server.",
        "Office export uses Adobe PDF Services for Word, PowerPoint, and Excel.",
      ],
      imageKey: "pdflines",
      imageAlt:
        "PDFLines homepage showing free online PDF tools with no signup required",
    },
    {
      id: "whatismyiper",
      name: "WhatIsMyIPer",
      href: "https://whatismyiper.com",
      lead:
        "An edge-rendered IP and network checker. Cloudflare Workers serve the page and API, with plain-text and JSON responses for the command line.",
      owned:
        "I built the current production path as two Cloudflare Workers: one serves the site, one serves /api/*, with shared core logic and a plain-text curl surface.",
      story:
        "The address comes from Cloudflare’s CF-Connecting-IP header and is present in the HTML before any script runs. City, region, ASN, and related fields come from Cloudflare request data and are labeled approximate. Privacy checks compare Tor exits, Apple Private Relay ranges, and datacenter lists, so the result depends on coverage of those lists.",
      architecture: [
        "whatismyiper-web Worker serves pages and assets at the edge.",
        "The ip-address-api Worker handles /api/*. The web Worker can forward requests through a service binding.",
        "The curl command returns the address as plain text. Add ?format=json for structured fields.",
        "Optional browser checks for the other IP family time out after three seconds instead of blocking the page.",
      ],
      curl: "curl https://whatismyiper.com",
      imageKey: "whatismyiper",
      imageAlt:
        "WhatIsMyIPer showing the documentation IPv4 address 203.0.113.42 with location data unavailable",
    },
    {
      id: "math-ort",
      name: "Math ORT",
      href: "https://math-ort.netlify.app/?lang=en",
      lead:
        "Math practice for students preparing for Kyrgyzstan’s university entrance exam. The English release includes an interactive assessment and sample lessons.",
      repo: {
        label: "GitLab repo",
        href: "https://gitlab.com/math-ort/ort",
      },
      owned:
        "I built the React client, Node.js API, account flows, and GitLab CI deployment for the original platform.",
      story:
        "The original platform supported video lessons, a question bank, timed practice, and post-test analytics. The current public release focuses on a guest practice assessment with answer review and sample lessons.",
      architecture: [
        "React frontend with a Node.js API and MongoDB.",
        "Email-backed auth flows with SendGrid.",
        "GitLab CI for build and deploy to Netlify-hosted environments.",
      ],
      imageKey: "mathOrt",
      imageAlt:
        "Math ORT’s English homepage with the practice assessment and sample topics",
    },
  ],
  stack: [
    {
      label: "Frontend",
      items: ["React", "Next.js", "Angular", "TypeScript"],
      note: "PDFLines uses Next.js 16 and Math ORT uses React. Angular and TypeScript also appear in professional work.",
    },
    {
      label: "Backend",
      items: ["Node.js", "Express", "Go", "REST APIs"],
      note: "PDFLines’ API is Express with Redis-backed jobs. Go and broader API design come from professional systems work.",
    },
    {
      label: "Data",
      items: ["MongoDB", "Redis"],
      note: "Redis powers PDFLines jobs and queues. MongoDB powers Math ORT.",
    },
    {
      label: "Cloud and delivery",
      items: [
        "GCP",
        "Docker",
        "Kubernetes",
        "Cloudflare Workers",
        "Netlify",
        "Render",
        "GitHub Actions",
        "GitLab CI/CD",
      ],
      note: "Featured products sit on Netlify, Render, and Cloudflare Workers; containers and GCP appear in professional delivery work.",
    },
    {
      label: "Quality and practices",
      items: [
        "Playwright",
        "Authentication · OAuth · OIDC",
        "Caching",
        "Async processing · SSE",
        "Production reliability",
      ],
      note: "Practices across products and production systems. PDFLines uses SSE for live job progress.",
    },
  ],
};
