# Shaham Abdulla C.P: Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide.

## Run locally
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Update content
Everything on the page comes from `data/portfolio.ts`. Add `github` there to show a GitHub link.
Replace `public/Shaham_Abdulla_CV.pdf` to update the resume download.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New > Project**, import the repo, and keep the defaults (Next.js is detected).
3. Deploy, then set `site` in `data/portfolio.ts` to your live URL for correct SEO metadata.
