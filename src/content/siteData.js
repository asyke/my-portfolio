export const siteData = {
  name: "Asylbek Ibrakhimov",
  role: "Senior full-stack software engineer based in Chicago.",
  line: "Six years shipping production React, Angular, and Node.js systems, plus the independent products below, from the interfaces people use to the services that keep them running.",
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
  background: {
    heading: "Background",
    paragraphs: [
      "I work on enterprise web applications as a full-stack engineer: React, Angular, Next.js, and TypeScript on the client; backend services and API integrations behind them; authentication and authorization when access has to be correct; and the cloud, CI/CD, and automated end-to-end tests that keep delivery moving.",
      "That same practice shows up in products I ship myself. I own the interface, the processing path, deployment, and the privacy and reliability choices users notice. Day to day that includes production troubleshooting, cross-functional collaboration, code review, and technical decisions that have to hold after launch.",
    ],
  },
  experience: {
    heading: "Experience",
    roles: [
      {
        company: "Eidra",
        title: "Web Developer",
        location: "Chicago, IL",
        start: "Dec 2025",
        end: "Present",
        points: [
          "Ship features in a large-scale Next.js (App Router) application in TypeScript, including server actions, service-layer architecture, and caching strategy decisions.",
          "Review code and hold the line on standards — React Hook Form, Zod, component boundaries — across sprint cycles.",
          "Cut load times with SSR, SSG, and tuned data fetching; deploy through Vercel preview and production environments.",
          "Troubleshoot production issues using New Relic for monitoring and observability.",
        ],
      },
      {
        company: "Genpact",
        contractFor: "Ryan Specialty",
        title: "Software Engineer",
        location: "Chicago, IL",
        start: "Aug 2023",
        end: "Dec 2025",
        points: [
          "Led development of three production Angular applications, including a dynamic insurance quoting tool (Angular, RxJS) that processes 1,000+ transactions a day and cut quoting time 35%.",
          "Built the backend services behind them in Node.js (InversifyJS) and Go — REST APIs structured as clean service layers, with MongoDB indexing and query tuning for response time.",
          "Took CI/CD from slow and manual to 30% faster deploys; deployed to GCP and Kubernetes, including IPsec tunnels between GCP and Azure for secure inter-cloud transfer.",
          "Mentored junior engineers, cutting onboarding time by 25%.",
        ],
      },
      {
        company: "Cargo Fleet",
        title: "Frontend Developer",
        location: "Chicago, IL",
        start: "Feb 2021",
        end: "Aug 2023",
        points: [
          "Built React and TypeScript interfaces, improving load times enough to cut bounce rate 20% and lift engagement 15%.",
          "Integrated REST APIs with error handling built for resilience, working directly with backend and product teams on delivery.",
        ],
      },
      {
        company: "Vixlet",
        title: "Frontend Developer",
        location: "Los Angeles, CA",
        start: "Dec 2019",
        end: "Dec 2020",
        points: [
          "Built the UI for a sports-focused social platform in React and SASS, growing traffic 15% and engagement 10%.",
          "Built the shared component library the rest of the frontend was assembled from.",
        ],
      },
      {
        company: "ACTED",
        title: "Project Engineer",
        location: "Bishkek, Kyrgyzstan",
        start: "Nov 2016",
        end: "Aug 2019",
        points: [
          "Automated data collection and reporting with Excel macros and scripts, cutting manual reporting effort in half, and built the SQL system and dashboards that replaced it.",
        ],
      },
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
      tradeoffs: [
        "A queue instead of handling conversions inline: large files and Adobe round-trips are too slow for one request/response cycle, and a queue lets a worker recover a stuck job instead of losing it to a timeout.",
        "Claim-once idempotency instead of trusting the client: a retried request or a double click on a slow connection would otherwise enqueue, and for paid tools charge, the same job twice. The fix lives in job state, not in client-side debouncing.",
        "SSE instead of WebSockets for progress: updates are one-directional and infrequent, and SSE survives ordinary HTTP infrastructure without the connection-management cost a bidirectional channel would add.",
        "Browser-side conversion for eligible image jobs instead of routing everything through the API: it keeps those files off the server entirely, which is both the privacy promise and the cheapest way to cut load for the highest-volume job type.",
        "Adobe PDF Services for Office export instead of a homegrown converter: format fidelity for PPTX/DOCX/XLSX is hard to get right, and the tradeoff is a per-call cost and a dependency on someone else's API being up.",
      ],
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
      tradeoffs: [
        "Two Workers instead of one: the API has to stay curl-friendly, plain text, fast, no HTML, while the web Worker's job is to render a page. Splitting them let each evolve independently, connected by a service binding instead of a public round-trip.",
        "CF-Connecting-IP instead of a client-reported value: it can't be spoofed by script on the page and is available before any script runs, which matters for a product whose entire value is the address a request actually presented.",
        "Cloudflare's own request data instead of a third-party geo-IP database: no extra lookup or vendor dependency, at the cost of coarser city and region accuracy, so those fields are labeled approximate rather than exact.",
        "A three-second timeout on the optional other-IP-family check instead of waiting for it to finish: a dual-stack check can hang on some networks, and failing fast matters more here than completing every check.",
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
      tradeoffs: [
        "MongoDB instead of a relational schema: the question bank and analytics shape kept changing while iterating solo, and a flexible schema meant not writing a migration for every new question type.",
        "GitLab CI instead of manual deploys: as the only maintainer, a repeatable pipeline mattered more than deploy speed. It removes the one-off upload as a point of failure.",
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
