# Egbe landing and blog

`egbe.ai` uses Next.js App Router with static export. It does not need a Next.js
server in production. The homepage, blog hub and articles are generated as HTML
before deployment. While GitHub Pages still serves the repository root, keep
the existing site intact there. The build reuses its standalone documents,
tracker scripts and static assets at their original URLs.

## Shared navigation

Edit the links once in `components/site-header.tsx`. The Solutions menu shows
the short selection in `menuGroups` (`lib/solutions.ts`) and links to the full
directory and the free tools. Other homepage sections are linked in the footer.
On the homepage, section links keep the current query string. On other pages they lead to the corresponding homepage section, with
Pricing linking to the full pricing page.

Use `SiteFooter` from `components/site-footer.tsx` on every new page. The three
solution columns list every entry of `lib/solutions.ts`. Each link is in the
exported HTML. On phones the script adds keyboard-accessible controls for
the six groups. Without it, all links remain visible. Article search reads
headings from the main content only. Preserve the blog's scan campaign when
editing the shared resource links.

Next routes and the standalone copies use the same header, footer, install
dialog and browser scripts. Before development and export, `scripts/prepare-public.mjs`
uses `scripts/static-shell.mjs` to render them into the copies of pricing, legal,
careers and logo pages. The settings-only option lets visitors open cookie
preferences on untracked pages. `scripts/finalize-export.mjs` applies the same
layout to the GitHub Pages 404. Original documents and redirects stay in place.
Restart the dev server to regenerate standalone copies after changing the
shared components or styles.

## Run locally

Requires Node.js 22+.

```sh
npm ci
npm run dev
```

To preview the production output, including the GitHub Pages fallback for
`/p/<code>` and the `/iia/`, `/research/`, `/g/`, `/i/`, `/t/`, `/x/` and `/y/` redirects:

```sh
npm run build
npm run preview
```

Open [the export preview](http://127.0.0.1:4173/). `PORT` can override the default.

```sh
npm test
npx playwright install chromium
npm run test:browser
```

Browser tests stub analytics, session recording, fonts, and Dashboard
navigation; they do not send analytics events or start a real sign-up.

Website and Docs use the same attribution script. When a new consent window
records a first public entry, the shared cookie includes its canonical path
and bounded Website or Docs surface. The original entry survives navigation
between the hosts and is read by Dashboard at sign-in.

## Verify a free editorial placement

Use a unique opaque `editorial_` identifier followed by 8–24 lowercase ASCII
letters or digits. An eligible publisher link points directly to a canonical
public article or the Google Ads budget calculator, with no query and the
fragment `#egbe-editorial=<id>`.

1. Confirm the placement is unpaid and already public over HTTPS. Inspect the published
   anchor and follow the actual link to verify the direct destination. A
   wrapper, shared redirect host or unclear chain leaves the placement
   unverified. Record the publisher hostname, canonical destination, identifier,
   verified UTC time and approval reference. Keep full referring URLs and
   personal data out of the approval list and weekly export.
2. Add the same unique ID, `landingPath`, normalized `publisherHost` (lowercase,
   without `www.`) and `verifiedFrom` to the Dashboard and Website approval
   lists. The path in each list has no trailing slash. Check that the sitemap
   contains the public destination. Release Dashboard first and confirm that the
   current GTM reader accepts the aggregate before activating Website capture.
3. Use a fresh consenting browser to confirm the published link has the
   expected first-entry label. Recheck if the source changes the link. To stop
   future attribution, set matching `verifiedUntil` timestamps and retain the
   historical tuple. One approved ID belongs to one publisher link. The browser
   can reject visible redirects or a missing publisher referrer. Some
   cross-origin redirects omit timing data, so verify the link chain at review.

The production list starts empty. Use fixture publishers for release tests.

## Solution pages

- Add a stable ID, category, name and short benefit to `lib/solutions.ts`.
  The footer, directory and sitemap use this list. Each entry opens its own
  static URL. Add the ID to `menuGroups` only if it belongs in the short menu.
  Add the matching SVG to `public/solutions/icons/`.
- Create a typed story in `app/(product)/solutions/stories/` and register it
  in that folder's `index.ts`. Explain what connecting Egbe adds before
  the first click. Offer distinct tasks, each with three actions,
  a concrete result and a matching prompt. Show skill and playbook names as
  plain text. Keep the references in the method registry for fact-checking
  and in the agent instructions where needed. Check account limits and
  distinguish permission to build, launch, monitor and change a campaign. Avoid made-up
  campaigns, performance figures and mandatory example walkthroughs. Use
  a dedicated route for a custom experience like Reddit Marketing.
- Review new public paths in `attribution.js` and the receiving systems.
  Test consent, direct signup, keyboard and mobile navigation, each task
  and the text-only fallback. The prompt builder runs in the browser.
  Keep visitor input out of links, analytics and session replays.
- Run `npm run build`, `npm test` and `npm run test:browser`. A local build
  with `BLOG_PREVIEW_DRAFTS=1` also shows proposed guide links. Check the
  standard build separately before release.

## Blog publishing

- Create an English article in `content/blog/` and register it in `lib/blog.ts`.
  The post record supplies the public slug, metadata, card, contents and
  sitemap. Use one stable slug and a distinct title and description.
- An article without `publishedAt` is a draft. Preview it with `npm run dev` or build a local preview with `BLOG_PREVIEW_DRAFTS=1 npm run build`.
- Date the article with its actual first-publication date. Set `modifiedAt`
  only for a meaningful editorial update. The build does not refresh dates.
- When a guide helps a founder use a particular solution, add an optional
  `solutions` field to the article entry in `lib/blog-catalog.ts`. For example,
  `solutions: { "reddit-marketing": { step: "start", relevance: "direct" } }`.
  Pick one step per solution (`start`, `apply` or `measure`). Use `direct` for
  a guide about that solution and `supporting` for a transferable method.
  Add a short `title` when the full headline needs extra context.
  The page picks one published guide per step, preferring direct matches
  and then the newest publication. General blog tags do not add links.
- For a link under editorial review, set `previewOnly: true` on that match.
  Check it locally with `BLOG_PREVIEW_DRAFTS=1 npm run build` and remove the
  flag when the link is ready for release. Leave the field off unrelated
  posts. An empty selection hides the section.
- Start with a useful answer, explain what to do next, and link to current
  first-party instructions rather than copying setup commands. Only create a
  category, search view or archive when the content and reader need justify it.
- Store the visible illustration and a 1200×630 PNG suitable for share previews
  under `public/blog-media/`. If editing the first cover SVG, regenerate its
  PNG with `node -e 'require("sharp")("public/blog-media/bring-your-own-ai-agent.svg").png().toFile("public/blog-media/bring-your-own-ai-agent.png")'`.
- Use the existing metadata helpers: canonical, Open Graph, Twitter, author,
  and `BlogPosting` and breadcrumb JSON-LD should agree with what readers see.
  The sitemap omits promo routes, verification files, and the 404. See
  [Google's AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
  and its [article markup guide](https://developers.google.com/search/docs/appearance/structured-data/article).

Consented signup attribution can retain the first canonical numbered blog page
from the Website. Page one remains /blog/. Dashboard checks numbered paths
against the Website sitemap before including them in signup reporting.

## Updating the 100-run study

The blog reads the English study tables at build time. After regenerating the
figures in [Egbe Labs](https://github.com/egbe-ai/egbe-labs), refresh the local
downloads from the same revision. From the site root, run:

```sh
study=one-plan-100-codex-runs
labs_checkout="../egbe-labs" # Adjust if your checkout is in a different location.
source_dir="$labs_checkout/studies/$study/article"
dest="public/blog-media/$study"
cp "$source_dir"/{by-draft,runs,scores,version-rules,version-rule-labels,reviewed-matches}.tsv "$dest/"
cp "$source_dir"/{growth-and-ratings,section-growth,version-mentions}.png "$dest/"
BLOG_PREVIEW_DRAFTS=1 npm run build
npm test
npm run test:browser
```

Check the article and cover against the refreshed counts. The HTML plots use
`by-draft.tsv`, the rating matrix uses `scores.tsv`, and the full-size figures
link to the PNG files. Confirm the linked study is available on the Egbe Labs
main branch before dating the article.

## GitHub Pages cutover

Merging this PR does not deploy Next.js. The Pages workflow builds and tests
PRs and pushes to `main`; the live site still comes from the unchanged files
in the repository root.

When ready to release, update the article date if needed. Someone with
repository Settings access changes **Settings → Pages → Build and deployment
→ Source** from **Deploy from a branch** to **GitHub Actions**, keeping the
`egbe.ai` custom domain and HTTPS setting. Then run **Build and deploy Egbe
Pages** manually on `main`. The artifact includes `.well-known/` and the
original `404.html` so promo links still redirect with their attribution.
While the old root site remains, restoring branch publishing from `main`
is a rollback option. Remove the old homepage only after the cutover works.

After deployment check the homepage, blog, first article, sitemap, robots, both
`.well-known/` verification paths, career/legal pages, and the existing promo
and consent behavior. Submit the canonical sitemap in existing Search Console
and Bing Webmaster Tools as appropriate; indexing and AI citations are not
guaranteed by the markup.
