import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { profile } from "@/data/portfolio";
import "./globals.css";

const description = `${profile.name} is a full stack developer working with React, Node.js and PostgreSQL, and cloud engineering on Azure and AWS with Terraform, Kubernetes and CI/CD.`;
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: `${profile.name} | ${profile.title}`, template: `%s | ${profile.name}` },
  description,
  keywords: ["Full Stack Developer", "React", "Node.js", "Azure", "AWS", "Terraform", "Kubernetes", "DevOps"],
  authors: [{ name: profile.name }],
  openGraph: { title: `${profile.name} | ${profile.title}`, description, type: "website", url: profile.site },
  twitter: { card: "summary", title: `${profile.name} | ${profile.title}`, description },
};
export const viewport: Viewport = { themeColor: "#0d131c" };

const themeScript = `try{var t=localStorage.getItem('theme')||'dark';document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${GeistSans.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
