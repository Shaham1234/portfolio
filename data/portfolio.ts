// Single source of truth for all site content. Edit this file to update the portfolio.
export const profile = {
  name: "Shaham Abdulla C.P",
  title: "Full Stack Developer",
  focus: "Azure, AWS and DevOps",
  location: "Kasaragode, Kerala, India",
  email: "shahamabdulla503@gmail.com",
  linkedin: "https://linkedin.com/in/shaham-abdulla-cp-25257b210",
  github: "", // Add your GitHub profile URL here and it will appear automatically.
  resume: "/Shaham_Abdulla_CV.pdf",
  intro:
    "I build role-based web applications with React, Node.js and PostgreSQL, and I set up and look after the Azure and AWS infrastructure they run on.",
  site: "https://your-domain.vercel.app", // Update after deploying.
};

export const about = [
  "I'm a full stack developer from Kasaragode, Kerala. I joined Robosoft Technologies in Udupi as a trainee software engineer in October 2024, after finishing a B.E. in Computer Science.",
  "My work covers both sides of a release. I've built an admin portal with React, Node.js and PostgreSQL, written REST APIs in .NET Core, and configured the cloud infrastructure that runs applications: containers on Azure Kubernetes Service, and a serverless backend on AWS defined entirely in Terraform.",
  "I care about the parts of production that people only notice when they break: health probes, secrets handling, environment guardrails, and finding out why a request times out at the origin. I'm looking for roles where application code and cloud engineering sit in the same team.",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "WebSocket", "RESTful APIs", "C#", "ASP.NET Core"] },
  { group: "Databases", items: ["PostgreSQL", "Microsoft SQL Server"] },
  { group: "Azure", items: ["AKS", "Application Gateway", "Front Door", "Container Registry", "Storage Accounts", "PostgreSQL Flexible Server", "Redis", "AI Search", "Key Vault", "Azure VM"] },
  { group: "AWS", items: ["Lambda", "API Gateway", "CloudFront", "WAF", "EventBridge", "SQS", "S3", "IAM", "Secrets Manager"] },
  { group: "DevOps and infrastructure", items: ["Terraform", "Docker", "Kubernetes", "Jenkins", "Azure DevOps", "CI/CD", "CloudWatch", "SNS"] },
  { group: "Languages and tools", items: ["Java", "Python", "Git", "GitHub", "Cursor"] },
];

export const experience = {
  company: "Robosoft Technologies Private Limited",
  place: "Udupi, Karnataka",
  role: "Trainee Software Engineer",
  period: "Oct 2024 – Present",
  points: [
    "Built RESTful APIs for an e-learning platform in .NET Core, working with senior developers and the frontend team on end-to-end integration.",
    "Designed and supported Azure infrastructure for a containerised website running a Next.js frontend and Strapi backend on AKS, across SIT, UAT and Production.",
    "Configured Kubernetes Ingress, services, deployments and health probes, and connected AKS to Application Gateway and Front Door for secure delivery.",
    "Troubleshot issues across AKS, Application Gateway, Front Door, DNS, storage, CORS, caching and backend services, including origin timeouts and failing health probes.",
    "Supported CI/CD with Jenkins and Azure Container Registry: image builds, registry authentication and environment-specific releases.",
    "Developed a role-based admin portal with Maker, Checker and Admin roles using React (TypeScript), Node.js and PostgreSQL.",
  ],
};

export type Project = {
  name: string; kind: string; stack: string[]; summary: string;
  challenge: string; solution: string; highlights: string[];
};
export const projects: Project[] = [
  {
    name: "Sundaram Mutual Fund Admin Portal",
    kind: "Full stack web application",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    summary: "A role-based admin portal where data is added and changed through a stepwise approval flow.",
    challenge: "Data changes needed a controlled path from entry to approval, with different permissions for each role and tables that admins could tailor.",
    solution: "Maker, Checker and Admin roles, with approvals available per record or in bulk, and admin-defined rules for each table column.",
    highlights: [
      "Per-column validation: regex rules, text and number restrictions, special-character rules.",
      "Editable flags and column or table renaming, so table behaviour can be customised.",
      "Maker workflows to add, edit and bulk-upload data from CSV for large datasets.",
      "Single and bulk approval for Checker and Admin roles, supporting data integrity and auditability.",
    ],
  },
  {
    name: "MAHE Website on Azure",
    kind: "Cloud infrastructure and DevOps",
    stack: ["AKS", "Application Gateway", "Front Door", "Container Registry", "PostgreSQL Flexible Server", "Redis", "Key Vault", "Jenkins"],
    summary: "Azure infrastructure for a containerised website with a Next.js frontend and Strapi backend on Kubernetes.",
    challenge: "Keeping a multi-layer delivery path healthy across SIT, UAT and Production, where a fault could sit in any layer from DNS to the backend.",
    solution: "Configured Ingress, services, deployments and health probes, wired AKS to Application Gateway and Front Door, and worked through faults layer by layer.",
    highlights: [
      "Provisioned and managed AKS, networking, storage, PostgreSQL, Redis, AI Search and Key Vault.",
      "Resolved origin timeouts, health-probe failures, cached responses and media delivery issues.",
      "Supported Jenkins and Container Registry pipelines for image builds and environment-specific releases.",
    ],
  },
  {
    name: "MediaEngine OTT Platform",
    kind: "Serverless infrastructure as code",
    stack: ["AWS Lambda", "API Gateway", "CloudFront", "WAF", "EventBridge", "SQS", "S3", "Terraform"],
    summary: "AWS infrastructure for a serverless OTT backend covering identity, subscriptions and commerce APIs, with Terraform as the single source of truth.",
    challenge: "Making sure production could never run with placeholder providers, missing secrets or unprotected endpoints, and keeping releases safe.",
    solution: "Environment guardrails in Terraform, candidate and live Lambda aliases, and secrets referenced by ARN only so none end up in Terraform state.",
    highlights: [
      "Reusable Terraform modules for APIs, background workers and least-privilege execution roles.",
      "CloudFront and WAF in front of the API, with origin verification.",
      "CloudWatch alarms and SNS alerting for deployments.",
    ],
  },
];

export const education = {
  degree: "B.E in Computer Science",
  school: "AJ Institute of Engineering and Technology, Mangaluru",
  period: "2019 – 2023",
};
