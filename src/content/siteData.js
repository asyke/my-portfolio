export const siteData = {
  name: "Asylbek Ibrakhimov",
  role: "Full-stack software engineer based in Chicago.",
  line: "I build reliable web applications and independent products, from the interfaces people use to the services that keep them running.",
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
    heading: "Recent Experience",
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
  background: {
    heading: "Background",
    paragraphs: [
      "Alongside employer work I ship independent products end to end: the interface, the processing path, deployment, and the privacy and reliability choices users notice. That practice includes production troubleshooting, cross-functional collaboration, code review, and technical decisions that have to hold after launch.",
    ],
  },
  products: [
    {
      id: "pdflines",
      name: "PDFLines",
      href: "https://www.pdflines.com",
      flagship: true,
      problem:
        "People need to merge, convert, compress, or sign a PDF without creating an account or accepting a watermark.",
      audience:
        "Anyone who needs everyday document work done quickly, including visitors who prefer that eligible images never leave their browser.",
      owned:
        "I designed and built the product end to end: the Next.js interface, the Express processing API, Redis-backed jobs, progress streaming, Adobe integrations, internationalization, and the file lifecycle users can read in plain language.",
      story:
        "PDFLines is eighteen free tools on a Next.js 16 frontend hosted on Netlify. Eligible JPG and PNG jobs can finish entirely in the browser. Other tools upload over HTTPS to an Express API on Render. Jobs move through a Redis-backed queue, workers process them, and the browser follows status over server-sent events. Concurrent start requests claim a job once so retries and duplicate clicks do not enqueue or charge the same conversion twice. PDF to Word, PowerPoint, and Excel use Adobe PDF Services. Working uploads are removed after processing; server outputs are deleted about an hour later; download links expire after fifteen minutes. The product ships in English, Spanish, Russian, and Hindi.",
      architecture: [
        "Next.js 16 UI on Netlify talks to an Express API on Render.",
        "Redis stores job state and the processing queue; workers claim jobs and recover stuck work.",
        "Progress reaches the browser through SSE at /v1/jobs/:id/stream, with EventSource on the client.",
        "Start is idempotent: a PENDING job is claimed into QUEUED once; duplicate starts return the current status instead of running twice.",
        "Browser-side image-to-PDF for eligible files; server-side conversion for the remaining tools.",
        "Adobe PDF Services for Office export, with temporary file retention and signed download expiry.",
      ],
      diagram: true,
      facts: [
        "Next.js 16 · Netlify",
        "Express · Redis · Render",
        "SSE job progress",
        "Idempotent job start",
        "Adobe PDF Services",
        "EN · ES · RU · HI",
      ],
      imageKey: "pdflines",
      imageAlt:
        "PDFLines homepage showing free online PDF tools with no signup required",
    },
    {
      id: "whatismyiper",
      name: "WhatIsMyIPer",
      href: "https://whatismyiper.com",
      problem:
        "Most “what is my IP” pages bury the answer behind scripts, ads, or claims they cannot defend.",
      audience:
        "Developers and operators who want the address a request actually presented, plus enough network context to reason about it.",
      owned:
        "I built the current production path as two Cloudflare Workers: one serves the site, one serves /api/*, with shared core logic and a plain-text curl surface.",
      story:
        "The address comes from Cloudflare’s CF-Connecting-IP header and is present in the HTML before any script runs. City, region, ASN, and related fields come from Cloudflare request data and are labeled approximate. Privacy checks compare Tor exits, Apple Private Relay ranges, and a datacenter list; a miss is a miss, not proof someone is off a VPN. The live deploy is a web Worker with static assets plus a dedicated API Worker for /api/*.",
      architecture: [
        "whatismyiper-web Worker serves pages and assets at the edge.",
        "ip-address-api Worker handles /api/*; the web Worker can forward through a service binding.",
        "curl https://whatismyiper.com returns the address as text; ?format=json returns structured fields.",
        "Optional browser checks for the other IP family time out after three seconds instead of blocking the page.",
      ],
      facts: [
        "Cloudflare Workers",
        "Server-rendered HTML",
        "curl text and JSON",
        "Approximate geolocation",
      ],
      curl: "curl https://whatismyiper.com",
      imageKey: "whatismyiper",
      imageAlt:
        "WhatIsMyIPer homepage showing IP address, approximate location, and network details",
    },
    {
      id: "math-ort",
      name: "Math ORT",
      href: "https://math-ort.netlify.app/",
      repo: {
        label: "GitLab repo",
        href: "https://gitlab.com/math-ort/ort",
      },
      problem:
        "Students preparing for Kyrgyzstan’s national university entrance exam (ЖРТ / ORT) need lessons, practice questions, and progress feedback in one place.",
      audience:
        "Learners who want structured math preparation for the entrance exam, not a generic quiz demo.",
      owned:
        "I built the full-stack application: the React client, the Node API, authentication and email flows, and GitLab CI deployment.",
      story:
        "Math ORT combines video lessons, a question bank, timed practice, and analytics after each test. Accounts and mail run through a Node service with MongoDB and SendGrid. Environments and delivery are wired through GitLab CI so changes move through a real pipeline rather than a one-off upload.",
      architecture: [
        "React frontend with a Node.js API and MongoDB.",
        "Email-backed auth flows with SendGrid.",
        "GitLab CI for build and deploy to Netlify-hosted environments.",
      ],
      facts: [
        "React · Node.js",
        "MongoDB · SendGrid",
        "GitLab CI",
        "ЖРТ exam prep",
      ],
      imageKey: "mathOrt",
      imageAlt:
        "Math ORT homepage for Kyrgyz ЖРТ exam preparation with lessons and tests",
    },
  ],
  stack: [
    {
      label: "Frontend",
      items: ["React", "Next.js", "Angular", "TypeScript"],
      note: "PDFLines uses Next.js 16. WhatIsMyIPer and Math ORT use React. Angular and TypeScript also appear in professional work.",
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
