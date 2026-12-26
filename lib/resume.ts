export const links = {
  email: "yogeshkumar.n1234@gmail.com",
  github: "https://github.com/YOGESH-08",
  linkedin: "https://www.linkedin.com/in/yogesh-kumar-n-853084310/",
}

export const experience: { role: string; org: string; href?: string; period: string; place: string; points: string[] }[] = [
  {
    role: "Software Engineer Intern",
    org: "BlankSage",
    href: "https://www.blanksage.com/",
    period: "Mar 2026 – Jul 2026",
    place: "Remote",
    points: [
      "Engineered a queue-driven **AI evaluation microservice in Go** (Echo) for an exam platform. It runs OCR, segmentation and LLM grading at ==about 100 sheets a minute per worker==, using **AWS SQS** and concurrent goroutines.",
      "Built a **multi-provider LLM routing layer** for Gemini, OpenAI and OpenRouter, with prompt caching, token-cost optimization and real-time cost tracking in PostgreSQL on AWS RDS.",
      "Owned the **coding exam microservice** end to end across the UI, Go backend and Judge0. Reached ==90%+ unit test coverage== and maintained on-premise and AWS SaaS codebases with ==80+ authorization flags==.",
    ],
  },
  {
    role: "Board Member, Web Dev Lead",
    org: "CodeChef-VIT",
    href: "https://github.com/codeChefVIT/",
    period: "Oct 2025 – Present",
    place: "VIT, Vellore",
    points: [
      "Mentor Junior Core members on projects, and help plan and run club events.",
      "**Papers Manager** for the Papers Platform, VIT’s largest open-source previous-year question paper portal, ==used daily by thousands==.",
      "Technical and Organising Committee member for **Devsoc’26**. Contributed the portal UI, backend routes, middleware and admin controllers in **Go/Echo and Next.js**, supporting ==hundreds of concurrent participants==.",
    ],
  },
  {
    role: "Student Council Associate Member",
    org: "Vellore Institute of Technology",
    period: "Sep 2026 – Present",
    place: "Vellore, India",
    points: ["Supporting event management and technical work, including web development, for **Yantra 2027**."],
  },
  {
    role: "Frontend Intern",
    org: "Valsco Technology",
    period: "Jun 2025 – Sep 2025",
    place: "Remote",
    points: [
      "Built and owned the admin panel of a full-stack e-commerce platform using **React, Node.js, Express, TypeScript and MongoDB**.",
      "Owned the agent dashboard and integrated **Socket.IO** for live chat and real-time presence tracking.",
      "Implemented **Razorpay payments** with signature verification, automated refunds and inventory sync.",
    ],
  },
]

export const projects = [
  {
    id: "papers",
    name: "Papers",
    period: "CodeChef-VIT, open source. Dec 2025 – Present",
    points: [
      "VIT’s largest open-source question paper portal, ==used daily by thousands==. As Papers Manager I have ==27 merged pull requests==, manage the AWS Amplify deployment, and built the **duplicate-paper detection pipeline**.",
      "Built the **tag-reporting system** end to end: API, database model and modal, so students can flag incorrect tags.",
      "Added **rate limiting** to uploads, paper requests and subscriptions, **compression for uploaded papers**, and automatic syncing of upcoming exam slots.",
    ],
    tech: "Next.js, TypeScript, MongoDB, Upstash Redis, AWS Amplify",
    links: [
      ["Live site", "https://papers.codechefvit.com"],
      ["Code", "https://github.com/codeChefVIT/papers-codechef"],
      ["My pull requests", "https://github.com/codeChefVIT/papers-codechef/pulls?q=is%3Apr+is%3Amerged+author%3AYOGESH-08"],
    ],
  },
  {
    id: "mcp",
    name: "PapersMCP",
    period: "Dec 2025 – Present",
    points: [
      "A **Model Context Protocol server** in TypeScript that opens the Papers exam database to AI clients over stdio.",
      "A token bucket limiter (==30 requests a minute==) and **Zod validation** guard the database against overload and injection.",
    ],
    tech: "Node.js, TypeScript, MCP SDK, MongoDB, Zod",
    links: [],
  },
  {
    id: "jilla",
    name: "FixMyJilla",
    period: "AI-assisted civic issue reporting. Rebuilt from a first-year team project, shown with demo data.",
    points: [
      "Reporting a pothole takes ==one photo==. AI suggests the category, **finds nearby duplicates** by location and image similarity, and the city works to a public deadline. Location data is removed and detected faces are blurred before photos go public.",
      "My first model scored 0.89 F1 but had only learned that pothole photos were grey. I **rebuilt the testing on unseen photo sources**. There it is ==right at least 99.7% of the time when it answers==, and it answers 23–92% of the time, depending on the source.",
      "Handles ==1,108 requests a second== with three API replicas on one laptop, with 60 automated tests.",
    ],
    tech: "React, TypeScript, Node.js, PostgreSQL (PostGIS, pgvector), Redis, Python, FastAPI, CLIP, ONNX, Docker",
    links: [["Code", "https://github.com/YOGESH-08/ProbMap_C2C/tree/revamp/v2"]],
  },
  {
    id: "cookoff",
    name: "Cookoff Backend",
    period: "Sep 2026",
    points: [
      "An **asynchronous code-judging pipeline**. The Echo API batches testcases to Judge0, and Asynq/Redis workers process callbacks and finalize verdicts and scores transactionally. It ==scaled to 3 workers== during the live contest.",
      "Deployed on **Azure VMs** behind Nginx and Cloudflare with GitHub Actions CI/CD, using SQLC and Goose for typed queries and migrations.",
    ],
    tech: "Go, Echo, PostgreSQL, Redis, Asynq, Judge0, Docker, Azure",
    links: [["Code", "https://github.com/CodeChefVIT/cookoff-11.0-be"]],
  },
  {
    id: "ecg",
    name: "LEAP-ECG",
    period: "Oct 2026 – Present",
    points: [
      "A **federated learning pipeline**, in development, that classifies ECGs with 1D-CNN and GRU models across simulated hospitals.",
      "Implementing ==patient-level DP-SGD==, privacy accounting and membership inference attacks to weigh privacy leakage against model utility, with an adaptive controller to manage each hospital’s privacy budget.",
    ],
    tech: "Python, PyTorch, Federated Learning, Differential Privacy",
    links: [],
  },
]

export const skills = [
  ["Languages", "Go, Python, C++, Java, SQL, JavaScript, TypeScript"],
  ["Backend", "Echo (Go), Node.js/Express, REST APIs, Microservices, JWT"],
  ["Frontend", "Next.js, React, TanStack Query"],
  ["Databases", "PostgreSQL, MongoDB, Redis"],
  ["Cloud and DevOps", "AWS (EC2, ECS, S3, SQS, ECR), Azure (VMs), Docker, Nginx, GitHub Actions"],
  ["Machine learning", "PyTorch"],
  ["Tools", "Git, Swagger/OpenAPI, Postman, PostHog"],
]

export const certifications = [
  { name: "DevOps, Agile and Design Thinking", by: "IBM", date: "Jul 2026", href: "" },
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    by: "Udemy",
    date: "Sep 2025",
    href: "https://www.udemy.com/certificate/UC-204b1835-2165-40f1-9535-e8a651dc42a1",
  },
]
