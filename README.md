This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Release and distribution checks

- Use the live sitemap for canonical paths. After a meaningful release, notify participating search engines about just the changed URLs: `node scripts/indexnow.mjs --dry-run /rent/vaughan`, then change the flag to `--submit`. This does not run during a build and does not prove indexing.
- Check priority URLs in [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/) before using them in posts. The crawler should receive the page title, description, URL and image in the initial HTML.
- Tag links placed in social posts with `utm_source=instagram` or `utm_source=facebook`, `utm_medium=social` and a campaign that identifies the post topic. Use the corresponding guide as the destination. Review GA4 sessions, inquiry CTA clicks, form starts and confirmed lead events by source; reconcile actual inquiries in the CRM.
