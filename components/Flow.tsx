"use client";
import { useState } from "react";

const flows = {
  azure: {
    label: "Azure on AKS",
    note: "Simplified request path for the MAHE website: Next.js and Strapi workloads on Kubernetes.",
    nodes: [["Azure Front Door", "Entry point for the site"], ["Application Gateway", "Secure delivery into the cluster"], ["AKS Ingress", "Services, deployments, health probes"], ["Next.js and Strapi", "Containerised workloads"], ["PostgreSQL and Redis", "Flexible Server and cache"]],
  },
  aws: {
    label: "AWS serverless",
    note: "Simplified shape of the MediaEngine OTT backend, defined in Terraform.",
    nodes: [["CloudFront and WAF", "Protected entry point"], ["API Gateway", "Identity, subscriptions, commerce"], ["Lambda", "Candidate and live aliases"], ["EventBridge and SQS", "Background workers"], ["S3 and Secrets Manager", "Storage, secrets by ARN only"]],
  },
} as const;

export default function Flow() {
  const [k, setK] = useState<keyof typeof flows>("azure");
  const f = flows[k];
  return (
    <div className="rounded-lg border border-line bg-card p-5">
      <div role="tablist" aria-label="Infrastructure view" className="mb-5 flex gap-1 rounded-md bg-bg p-1 text-sm">
        {(Object.keys(flows) as (keyof typeof flows)[]).map((id) => (
          <button key={id} role="tab" aria-selected={k === id} onClick={() => setK(id)}
            className={`flex-1 rounded px-3 py-1.5 transition-colors ${k === id ? "bg-card text-fg shadow-sm" : "text-muted hover:text-fg"}`}>
            {flows[id].label}
          </button>
        ))}
      </div>
      <div key={k} className="relative">
        <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
        <span aria-hidden className="dot absolute left-[3px] h-2.5 w-2.5 rounded-full bg-accent" style={{ top: 0 }} />
        <ol className="relative space-y-4">
          {f.nodes.map(([t, d]) => (
            <li key={t} className="flex gap-4">
              <span aria-hidden className="mt-1.5 h-[15px] w-[15px] shrink-0 rounded-full border border-line bg-card" />
              <div><p className="font-medium leading-snug">{t}</p><p className="text-sm text-muted">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-5 border-t border-line pt-4 text-sm text-muted">{f.note}</p>
    </div>
  );
}
