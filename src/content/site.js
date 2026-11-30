import pdflinesImg from "../assets/work/pdflines.webp";
import whatismyiperImg from "../assets/work/whatismyiper.webp";
import mathOrtImg from "../assets/work/math-ort.webp";

export const site = {
  name: "Asylbek Ibrakhimov",
  role: "Full-stack engineer in Chicago.",
  line: "I design and ship small public products, from the screen a person uses to the service that does the work.",
  email: "asylbek.ibrahimov@gmail.com",
  emailHref: "mailto:asylbek.ibrahimov@gmail.com",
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
  products: [
    {
      id: "pdflines",
      name: "PDFLines",
      href: "https://www.pdflines.com",
      audience:
        "For anyone who needs a PDF changed without making an account.",
      story:
        "Free tools to merge, split, compress, convert, and sign. Small images stay in the browser. Other files go over HTTPS and the server output is removed about an hour later. Word, PowerPoint, and Excel conversion runs through Adobe PDF Services.",
      facts: [
        "Netlify",
        "API on Render",
        "Adobe PDF Services",
        "In-browser processing for small images",
      ],
      image: pdflinesImg,
      imageAlt:
        "PDFLines homepage showing free online PDF tools with no signup required",
    },
    {
      id: "whatismyiper",
      name: "WhatIsMyIPer",
      href: "https://whatismyiper.com",
      audience:
        "Shows the address Cloudflare saw on that request, in the HTML before any script runs.",
      story:
        "curl https://whatismyiper.com returns the address as text. Location is labeled approximate. A miss on a VPN list is not treated as proof the visitor is off a VPN.",
      facts: ["Cloudflare", "Server-rendered address", "curl-friendly text API"],
      curl: "curl https://whatismyiper.com",
      image: whatismyiperImg,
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
      audience:
        "A ЖРТ prep platform for students who need lessons, practice, and progress in one place.",
      story:
        "Video lessons, a question bank, and analytics after each test. Auth and email sit on a Node service with MongoDB, SendGrid, and GitLab CI.",
      facts: ["React", "Node.js", "MongoDB", "SendGrid", "GitLab CI"],
      image: mathOrtImg,
      imageAlt:
        "Math ORT homepage for Kyrgyz ЖРТ exam preparation with lessons and tests",
    },
  ],
  stack: [
    {
      label: "Interfaces",
      items: ["React"],
    },
    {
      label: "Delivery",
      items: ["Netlify", "Render", "Cloudflare", "GitLab CI"],
    },
    {
      label: "Data and mail",
      items: ["MongoDB", "SendGrid"],
    },
  ],
};
