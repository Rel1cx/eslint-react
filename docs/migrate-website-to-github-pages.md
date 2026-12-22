# Migrate `apps/website` to GitHub Pages

This document is the reviewed migration plan for moving the documentation site in `apps/website` from Vercel to GitHub Pages, with Cloudflare (already authoritative for `eslint-react.xyz`) handling DNS, proxying, redirects, and Markdown content negotiation.

## 1. Context and verified facts

Facts below were checked against the repository, local build runs, GitHub API (`gh`), and vendor documentation during planning.

- **Legacy Vercel production state before migration (now replaced).** Requests to `https://eslint-react.xyz/` (and subpaths) returned `HTTP 402` with `x-vercel-error: DEPLOYMENT_DISABLED`. The `"git": { "deploymentEnabled": false }` setting in the former `apps/website/vercel.json` only disabled automatic deployments on Git pushes; it did not make an existing deployment return 402. Community reports of `402 DEPLOYMENT_DISABLED` on Vercel Hobby typically involve account or team suspension after quota exhaustion, fair-use enforcement, or automated abuse checks, which require unpause or a support appeal in Vercel.
- **DNS is already on Cloudflare.** The nameservers for `eslint-react.xyz` are Cloudflare nameservers (`stevie.ns.cloudflare.com`, `wilson.ns.cloudflare.com`), and responses from `eslint-react.xyz` pass through Cloudflare (`server: cloudflare`, `cf-ray`, `cf-cache-status: DYNAMIC`).
- **GitHub Pages is already enabled on this repository.** `gh api repos/Rel1cx/eslint-react/pages` returns:
  - `build_type: "workflow"` (publishing source is already **GitHub Actions**).
  - `cname: null`, `status: null`, `custom_404: false`, `https_enforced: true`.
  - `html_url: "https://rel1cx.github.io/eslint-react/"` (currently returns 404; nothing has been published).
- **Repository owner and branch**: owner `Rel1cx` has `type: "User"` (personal account, not an organization); default branch is `main`. The `github-pages` Actions environment does not exist yet; `deploy-pages` creates it on first deployment with a default branch protection rule allowing `main`.
- **Legacy Vercel build pipeline** (before migration, configured in the removed `apps/website/vercel.json`):
  - Install: `cd ../.. && pnpm install` (triggers root `prepare`: `node --run update:all && node --run build`).
  - Build: `cd ../.. && node --run build && node --run update:website && pnpm -F "./apps/website" run build`.
  - Why the workspace build matters: `source.config.ts` enables `transformerTwoslash()`, which type-checks ` ```ts twoslash ` MDX code blocks at build time. Blocks import `@eslint-react/eslint-plugin` and `@eslint-react/kit`, whose `exports.types` point to `./dist/index.d.ts`. Those `dist` directories are gitignored and must be built before `next build`. `scripts/12-update-website.ts` (`update:website`) also copies rule `.mdx` files into `apps/website/content/docs/rules/` — `apps/website/content/docs/rules/.gitignore` ignores `*.mdx` there, so a fresh clone lacks rule pages until `update:website` runs.
  - `scripts/10-update-version.ts` reads the committed `VERSION` file (currently `5.30.9`), not git tags, so shallow CI checkouts are safe.
- **Local static export experiment (Next.js `16.5.3`, Turbopack)**:
  - With `output: "export"`, `images.unoptimized: true`, and `/api/search` changed to `export const dynamic = "force-static"` with `staticGET: GET`, `next build` succeeded in about 22 seconds (~16 s compile, ~4.3 s static generation of 393 entries).
  - Every route prerendered statically (`○` or `●`): `/`, 129 `/docs/...` pages, 129 `/og/docs/.../image.webp` outputs, 129 `/llms.mdx/docs/.../content.md` outputs, `/llms.txt`, `/llms-full.txt`, and `/api/search`. `proxy.ts` and `redirects()` produced warnings only and were not applied to static output (verified in `next/dist/esm/export/index.js` and local build output).
  - Output directory `apps/website/out` was about **98 MB across 1,055 files**. Largest file: the extensionless search index (`out/api/search`, 5,186,030 bytes ≈ 5.19 MB uncompressed). `out/404.html` was generated. GitHub Pages limits: 1 GB maximum published site size, 100 GB/month soft bandwidth limit, 10-minute Pages deployment timeout (custom GitHub Actions publishing is exempt from the 10 builds/hour branch limit).
- **Build-time network dependencies that can affect `next build`**:
  - `components/GitHubRepo.tsx` wraps `GithubInfo` from `fumadocs-ui/components/github-info`. It fetches `https://api.github.com/repos/<owner>/<repo>` in a server component during rendering and throws on non-OK responses. A local build without `GITHUB_TOKEN` failed prerendering `/docs/community` with GitHub API `API rate limit exceeded`. Used in `content/docs/community.mdx` and `content/docs/third-party-plugins.mdx` via `GitHubRepoGrid`. Its default `fetchOptions` uses `next: { revalidate: 60 }` (ISR on Vercel, build-time snapshot when statically exported).
  - `components/BskyPost.tsx` wraps `bsky-react-post`, whose `react-server` export fetches `https://public.api.bsky.app` at render time and catches errors internally (rendering a fallback card on failure rather than failing the build). Used in `community.mdx` and `packages/kit.mdx`.

## 2. Target architecture and trade-offs

### Request flow

```text
Visitor requests https://eslint-react.xyz/...
  -> Cloudflare edge (Proxied / orange cloud, SSL mode Full (strict), Always Use HTTPS)
       1. Single Redirects (4 wildcard rules: .md/.mdx strip, /rules/*, /presets/*)
       2. URL Rewrite Rules (1 rule: Accept-based Markdown rewrite for /docs/*)
       3. Bulk Redirects (1 rule bound to a list of 11 exact 308 redirects)
       4. Proxied to origin (GitHub Pages, Host: eslint-react.xyz)
  -> GitHub Pages serving apps/website/out built and published by GitHub Actions
```

Cloudflare evaluates redirect and transform phases in a fixed order: **Single Redirects → URL Rewrite Rules → Bulk Redirects**. This order is the reason Section 5.4 excludes legacy redirect sources from the URL Rewrite filter (Bulk Redirects would otherwise run after the rewrite).

### Behavior changes and trade-offs

| Area                                                                            | After migration                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Documentation pages, OG `image.webp`, `llms.txt`, `llms-full.txt`, `content.md` | Served as static files on GitHub Pages (no per-request compute).                                                                                                                                                                   |
| 307/308 redirects and `#fragment` destinations                                  | Preserved via Cloudflare Single Redirects and Bulk Redirects. Requires Cloudflare proxying (orange cloud) enabled on `eslint-react.xyz`.                                                                                           |
| `Accept: text/markdown` in-place rewrite (`proxy.ts` behavior)                  | Preserved via 1 Cloudflare URL Rewrite Rule, with a documented approximation of `isMarkdownPreferred` q-value logic (Section 5.4).                                                                                                 |
| Search (`/api/search`)                                                          | Changes from server-side zbsearch queries to client-side static search: build-time exported index at `/api/search.json`, searched in the browser by Fumadocs `staticClient`. Browser downloads the index JSON on first search use. |
| GitHub stars/forks and Bluesky embeds                                           | Become build-time snapshots instead of `revalidate: 60` ISR. A daily scheduled rebuild keeps them fresh.                                                                                                                           |
| Pull request previews                                                           | GitHub Pages publishes one site per repository and has no per-PR preview URLs. Pull requests run the full static build as a CI check without deploying; production deploys run only from `main`.                                   |
| Local development (`next dev`)                                                  | Unchanged. `next.config.ts` `redirects()` and `proxy.ts` remain in place for local dev, though in production they are not executed (mirrored by Cloudflare rules).                                                                 |

### Platform cost summary

- GitHub Pages on public repositories: **$0/month** (1 GB published site limit; site is well under this limit).
- GitHub Actions on public repositories: standard hosted runners are free with no minute quota cap; build workflow runs do not incur GitHub Pages build limits (publishing uses `deploy-pages`).
- Cloudflare zone on Free plan: static redirects and URL Rewrite rules used here all fit inside Free quotas (Section 5) at **$0/month**.
- Domain `eslint-react.xyz` registration cost is unchanged.

## 3. Step 1 — Repository changes

### 3.1 `apps/website/next.config.ts`

Add `output: "export"` and `images.unoptimized: true`. Keep `redirects()` as-is so local `next dev` keeps working.

```ts
const config = {
  reactStrictMode: true,
  output: "export",

  typescript: {
    ignoreBuildErrors: true,
  },
  serverExternalPackages: [
    "twoslash",
    "typescript",
  ],

  images: {
    unoptimized: true,
    qualities: [100],
  },
  async redirects() {
    // Keep the existing redirects list unchanged.
    return [
      // ... existing entries ...
    ];
  },
} as const satisfies NextConfig;
```

Notes:

- `images.unoptimized: true` is required because `app/layout.config.tsx` imports `next/image`. Next throws on static export when `next/image` is imported with the default loader and `unoptimized` is false, even for a local SVG. With `unoptimized: true`, the logo renders directly from `/_next/static/media/...svg` (verified in the experiment).
- Leave `apps/website/proxy.ts` in the repository. During static export Next logs a middleware warning and does not execute it at runtime.

### 3.2 Static search endpoint at a `.json` path

Rename the directory `apps/website/app/api/search` to `apps/website/app/api/search.json` so the route file is `apps/website/app/api/search.json/route.ts` (served at `/api/search.json`). Replace its contents with:

```ts
import { source } from "@/lib/source";
import { createFromSource } from "fumadocs-core/search/server";

export const dynamic = "force-static";

export const { staticGET: GET } = createFromSource(source, {
  language: "english",
});
```

Why the `.json` segment matters:

- Next static export writes an App Route Handler response verbatim to `out/<route-path>` without appending `.html` (`next/dist/esm/export/index.js`). With `/api/search` the output file is `out/api/search` with no extension; GitHub Pages does not infer `application/json` for extensionless files and CDN compression behavior is less predictable.
- With `search.json`, the exported file is `out/api/search.json`, so GitHub Pages serves it with a `.json` MIME type and standard compression.
- `output: "export"` also requires explicit static configuration on route handlers: leaving the default `GET(request)` (which reads `request.url`) fails page data collection with `export const dynamic = "force-static"/export const revalidate not configured on route ...`. The `force-static` + `staticGET` combination above succeeded in the local experiment.
- No file in `app/`, `components/`, or `lib/` hardcodes the string `/api/search` (checked with grep). The Fumadocs client below is given `/api/search.json` explicitly.

### 3.3 Search UI in `apps/website/app/layout.tsx`

Choose **Option A** (minimal diff, recommended) or **Option B** (avoids the upstream `type: "static"` deprecation warning entirely).

#### Option A (recommended, minimal diff): built-in dialog with `type: "static"`

In `apps/website/app/layout.tsx`, pass search options to `RootProvider`:

```tsx
<RootProvider theme={theme} search={{ options: { type: "static", api: "/api/search.json" } }}>
```

- Fumadocs `DefaultSearchDialog` (`fumadocs-ui/components/dialog/search-default`) supports `type?: "static"` and `api?: string`. It lazy-loads `fumadocs-core/search/client/orama-static` through `use(import(...))` and uses `staticClient({ from: api, locale, tag })`, preserving upstream code-splitting and preload behavior.
- In `fumadocs-ui@16.20.6` the `type` prop is annotated `@deprecated` in JSDoc but is fully implemented. Passing `type: "static"` produces 1 `@typescript-eslint/no-deprecated` **warning** (0 errors) if website ESLint is run locally; `tsc --noEmit` passes. Root `eslint .` in `check.yml` ignores the `apps` directory (see root `eslint.config.ts` `buildIgnoreConfig(..., ["apps", ...])`), so this warning does not run in CI lint.

#### Option B (zero deprecation warnings): custom `StaticSearchDialog` using `useStaticSearch`

Use the non-deprecated `useStaticSearch` hook exported directly from `fumadocs-core/search/client`.

Create `apps/website/components/StaticSearchDialog.tsx` with the following content (verified locally against `apps/website` with both `tsc --noEmit` and `eslint` — 0 errors, 0 warnings):

```tsx
"use client";

import { useStaticSearch } from "fumadocs-core/search/client";
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
} from "fumadocs-ui/components/dialog/search";
import type { DefaultSearchDialogProps } from "fumadocs-ui/components/dialog/search-default";

export default function StaticSearchDialog({ open, api = "/api/search.json", onOpenChange }: DefaultSearchDialogProps) {
  const search = useStaticSearch({ from: api });

  return (
    <SearchDialog {...search} onOpenChange={onOpenChange} open={open}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
      </SearchDialogContent>
    </SearchDialog>
  );
}
```

Then update `apps/website/app/layout.tsx`:

```tsx
import StaticSearchDialog from "@/components/StaticSearchDialog";
// ... other imports ...

// inside Layout:
<RootProvider theme={theme} search={{ SearchDialog: StaticSearchDialog }}>
```

Note for Option B: `SearchDialog` is a direct key of `RootProvider`'s `search` prop, not nested under `options`. `useStaticSearch` is imported statically from `fumadocs-core/search/client`, so the search engine code is part of that client module graph rather than dynamically imported on dialog render as in Option A. Choose Option A if preserving lazy loading of the search engine on first paint matters most; choose Option B for zero deprecation annotations.

### 3.4 `apps/website/lib/metadata.ts` (`metadataBase`)

Current file falls back to `http://localhost:3000` whenever `VERCEL_URL` is unset. On GitHub Pages builds `VERCEL_URL` is absent, which would emit localhost OG image and canonical base URLs. Replace with:

```ts
export const baseUrl = process.env.NODE_ENV === "development"
  ? new URL("http://localhost:3000")
  : new URL(process.env["SITE_URL"] ?? "https://eslint-react.xyz");
```

`lib/metadata.ts` is imported only by `app/layout.tsx` (server-side `metadata` object), so `SITE_URL` needs no `NEXT_PUBLIC_` prefix and is read at build time during static export. The default `https://eslint-react.xyz` works without setting extra workflow variables.

### 3.5 `apps/website/public/.nojekyll`

Create an empty file at `apps/website/public/.nojekyll` (it is copied into `out/.nojekyll` during `next build`).

- In Actions publishing mode (`build_type: "workflow"`), GitHub Pages serves the uploaded artifact directly and does not run Jekyll. Keeping `.nojekyll` is defense-in-depth in case publishing mode is ever changed or tooling inspects the directory; it also prevents Jekyll from ignoring underscore-prefixed directories such as `_next` or parsing `{{` inside MDX code samples.
- `actions/upload-pages-artifact@v5.0.1` defaults `include-hidden-files` to `false` and passes `--exclude=.[^/]*` to `tar`, which strips `.nojekyll` from the uploaded tarball. The workflow in Section 4 sets `include-hidden-files: true` so `.nojekyll` is actually included.

Do **not** rely on `public/CNAME`: per GitHub Pages documentation, when publishing from a custom GitHub Actions workflow GitHub creates no `CNAME` file and ignores any existing one. Custom domain binding is stored in GitHub Pages settings (Step 3).

### 3.6 Optional: resilience of `components/GitHubRepo.tsx`

CI builds pass `GITHUB_TOKEN` (Section 4), which authenticates build-time `api.github.com` requests and avoids the anonymous 60-requests-per-hour-per-IP limit. No code change to `GitHubRepo.tsx` is required for CI.

Be aware of two side effects:

1. Local `pnpm -F "./apps/website" run build` outside GitHub Actions still fails prerendering `community` or `third-party-plugins` if the machine's IP is rate-limited and `GITHUB_TOKEN` is not exported in the shell. Export `GITHUB_TOKEN` locally when building, or wrap repository fetching in a small server component with `try/catch` fallback later if offline tolerance is desired.
2. Stars/forks only change when the site rebuilds. Use the optional daily `schedule` trigger in the workflow to keep them reasonably fresh.

## 4. Step 2 — GitHub Actions workflow

Create `.github/workflows/deploy-website.yml`:

```yaml
name: Deploy website to GitHub Pages

on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main
  workflow_dispatch:

permissions: {}

env:
  NODE_OPTIONS: --max_old_space_size=10240

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - name: Checkout repository
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false

      - name: Setup node@26
        uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with:
          node-version: 26
          package-manager-cache: false

      - name: Setup pnpm
        uses: pnpm/action-setup@73e46992e05b19abd31f2f3c20e0e7370d762115 # v6.1.1

      - name: Install dependencies
        # Root prepare runs update:all (including update:website) and node --run build.
        # It modifies only files in the ephemeral runner workspace.
        run: pnpm install --frozen-lockfile

      - name: Build workspace packages and website content
        # Ensures dist/*.d.ts for Twoslash and generated rule MDX files exist.
        # Repeating build is fast because Nx restores cached results.
        run: |
          node --run build
          node --run update:website

      - name: Build static website
        env:
          # Authenticates build-time GitHub API requests from GithubInfo.
          GITHUB_TOKEN: ${{ github.token }}
        run: pnpm -F "./apps/website" run build

      - name: Ensure trailing-slash URLs also resolve
        # With trailingSlash: false, Next exports docs/foo.html. GitHub Pages serves
        # /docs/foo from foo.html, but /docs/foo/ looks for foo/index.html.
        run: |
          node --input-type=module <<'EOF'
          import fs from "node:fs";
          import path from "node:path";

          const outDir = path.resolve("apps/website/out");
          const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
            const full = path.join(dir, entry.name);
            return entry.isDirectory() ? walk(full) : [full];
          });

          let count = 0;
          for (const file of walk(outDir)) {
            if (!file.endsWith(".html")) continue;
            if (path.basename(file) === "404.html" || file === path.join(outDir, "index.html")) continue;
            const targetDir = file.slice(0, -".html".length);
            fs.mkdirSync(targetDir, { recursive: true });
            fs.copyFileSync(file, path.join(targetDir, "index.html"));
            count++;
          }
          console.log(`Generated ${count} trailing-slash index.html copies.`);
          EOF

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@184611a949513b20f61dfa428290541c8711cfdf # v5.0.1
        with:
          path: apps/website/out
          include-hidden-files: true
          retention-days: 1

  deploy:
    # GitHub Pages hosts one site per repository. PRs build for verification only.
    if: github.event_name != 'pull_request' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    needs: build
    permissions:
      pages: write
      id-token: write
    concurrency:
      group: pages
      cancel-in-progress: false
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5.0.1
```

### Workflow review notes

- **Pinned action SHAs** (resolved through `gh api` to the commit behind each tag):
  - `actions/checkout` v7.0.1: `3d3c42e5aac5ba805825da76410c181273ba90b1` (same as existing workflows in this repo).
  - `actions/setup-node` v7.2.0: `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` (same as existing workflows).
  - `pnpm/action-setup` v6.1.1: `73e46992e05b19abd31f2f3c20e0e7370d762115` (same as existing workflows; reads `packageManager: "pnpm@12.30.1"` from root `package.json` when no `version` input is given).
  - `actions/upload-pages-artifact` v5.0.1: `184611a949513b20f61dfa428290541c8711cfdf`.
  - `actions/deploy-pages` v5.0.1: `368f82528645a54fb793d4d04e342629a3f51346`.
- **zizmor compatibility**: `.github/workflows/zizmor.yml` runs `zizmor-action` on pushes and PRs. The workflow above uses full commit SHAs, `persist-credentials: false`, workflow-level `permissions: {}` with job-scoped permissions, and avoids `${{ ... }}` interpolation inside `run:` scripts (including inside the heredoc).
- **Node and memory**: runners match `check.yml` (Node `26`, pnpm from `packageManager`). GitHub-hosted Linux runners for public repositories have 4 vCPU and 16 GB RAM, which comfortably fits the workspace build plus `next build` with `NODE_OPTIONS: --max_old_space_size=10240` (same value as `check.yml`). GitHub Pages itself imposes no Cloudflare-style `NODE_OPTIONS=--use-openssl-ca` default that needs merging.
- **Concurrency placement**: `concurrency` is set on the `deploy` job rather than the workflow root so pull request build checks do not serialize behind production deployments. `cancel-in-progress: false` follows GitHub's recommendation to avoid interrupting an in-flight Pages deployment.
- **First deployment and environment branch policy**: `deploy-pages` uses OIDC (`id-token: write`) and `environment: github-pages`. If a first deployment fails with an environment branch protection error, open **Settings → Environments → `github-pages` → Deployment branches** and add `main`.

### Optional daily rebuild for snapshot data

After the workflow file is on `main`, add a `schedule` trigger under `on:` so build-time snapshots (GitHub stars/forks and Bluesky posts) refresh daily even without code commits:

```yaml
schedule:
  - cron: "17 3 * * *"
```

Cron runs on the default branch (`main`), in UTC (03:17 UTC is off the top-of-hour peak and equals 11:17 in Asia/Shanghai). Scheduled runs emit a `schedule` event with `github.ref == 'refs/heads/main'`, so the existing `deploy` job condition (`github.event_name != 'pull_request' && github.ref == 'refs/heads/main'`) already permits them without further edits.

## 5. Step 3 — GitHub Pages domain binding and pre-DNS verification

### 5.1 Verify domain ownership (recommended, prevents takeover)

Per GitHub's custom domain documentation, verifying the domain prevents other GitHub users from binding `eslint-react.xyz` if the Pages site is later disabled or removed.

1. Open `Rel1cx` account **Settings → Pages → Verified domains** (owner is a User, so this is the user-level Pages setting, not an organization setting).
2. Add `eslint-react.xyz` and create the TXT record GitHub provides (typically `_github-pages-challenge-Rel1cx.eslint-react.xyz`) in Cloudflare DNS (TXT records do not use proxying).
3. Click **Verify** in GitHub.

### 5.2 Bind `eslint-react.xyz` to the repository's Pages site

Do this before changing public DNS, so GitHub Pages has the domain route registered and no other account can claim it.

- In repository **Settings → Pages**:
  - Source under Build and deployment: confirm **GitHub Actions** (already set).
  - Custom domain: enter `eslint-react.xyz` and click **Save**.
  - Alternatively via CLI (`gh` already authenticated):
    ```bash
    gh api -X PUT repos/Rel1cx/eslint-react/pages -f build_type=workflow -f cname=eslint-react.xyz
    ```
- At this point GitHub's DNS check shows a warning or failure because DNS still points to Vercel. That is expected: `cname` is saved anyway. Confirm with:
  ```bash
  gh api repos/Rel1cx/eslint-react/pages --jq '{build_type, cname, status}'
  ```

### 5.3 Deploy once and verify without changing public DNS

Merge the workflow to `main` (or run it manually from `main` via `workflow_dispatch`) and wait for both `build` and `deploy` to succeed.

Because `eslint-react.xyz` is now in GitHub Pages' custom domain route table, you can preview the deployed site from your own machine before touching public DNS by mapping the domain to GitHub Pages' IP in `/etc/hosts`:

```text
185.199.108.153 eslint-react.xyz
```

Then test over **HTTP** (`http://eslint-react.xyz/`, `http://eslint-react.xyz/docs/getting-started`), because GitHub has not yet issued a TLS certificate for `eslint-react.xyz`.

- Remove the `/etc/hosts` line after previewing.
- Do not test the site in a browser at `https://rel1cx.github.io/eslint-react/` before custom domain cutover: the build uses root-relative asset paths (`/_next/...`), which do not resolve under the `/eslint-react/` repository subpath. After a custom domain is bound, GitHub automatically redirects `rel1cx.github.io/eslint-react/...` requests to `https://eslint-react.xyz/...`.

## 6. Step 4 — Cloudflare DNS, TLS, and free edge rules

All three rule types used below require Cloudflare **Proxied (orange cloud)** DNS records so traffic passes through Cloudflare's edge (verified in official docs: `rules-requirements` partial for Transform Rules and `requires-proxied-site` for Single Redirects).

### 6.1 DNS and SSL cutover sequence

Following this order avoids certificate issuance problems and HTTPS redirect loops:

1. **Replace old Vercel DNS records with GitHub Pages records in `DNS only` mode first.**
   - In Cloudflare dashboard → `eslint-react.xyz` → **DNS → Records**, record the current Vercel CNAME/A values somewhere for reference, then remove the old `eslint-react.xyz` (`@`) record.
   - Add **4 `A` records** for name `@` pointing to GitHub Pages' official IPs (from GitHub's custom domain docs), with **Proxy status = `DNS only` (grey cloud)**:
     ```text
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - Optionally add the 4 IPv6 `AAAA` records (`2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`), also `DNS only`. Keeping A-only also works.
   - Why `A` records and grey cloud first: GitHub's DNS check for apex domains checks for these GitHub A records (or ALIAS/ANAME). With grey cloud, lookups return GitHub IPs directly. (A root `CNAME` to `Rel1cx.github.io` with Cloudflare CNAME flattening also works in practice, but explicit A records match GitHub's documented setup most directly.)
   - If a `www` record exists in Cloudflare DNS and should keep working, set `CNAME` `www` → `Rel1cx.github.io` (initially `DNS only`). GitHub Pages automatically redirects between `www` and the apex custom domain once both DNS records are in place. Do not create a wildcard `*` DNS record (GitHub's docs warn of subdomain takeover risk).

2. **Wait for GitHub Pages TLS certificate issuance.**
   - Open repository **Settings → Pages** and watch the Custom domain section. Once DNS resolves to GitHub, GitHub requests a Let's Encrypt certificate (commonly 5–20 minutes; GitHub notes it can take longer).
   - Once the certificate is ready, ensure **Enforce HTTPS** is checked. (The checkbox becomes available after certificate provisioning.)

3. **Enable Cloudflare proxying and strict HTTPS.**
   - In Cloudflare **DNS → Records**, switch the `@` (and `www`, if configured) records from `DNS only` to **Proxied (orange cloud)**.
   - Open **SSL/TLS → Overview**: set encryption mode to **Full (strict)**. Never use Flexible (Flexible causes an infinite HTTPS redirect loop because Cloudflare connects to origin over HTTP while GitHub redirects HTTP to HTTPS). Full (strict) also verifies GitHub's Let's Encrypt certificate on origin pulls.
   - Open **SSL/TLS → Edge Certificates**: enable **Always Use HTTPS**. (Single Redirect wildcard patterns below start with `https://`, which relies on Always Use HTTPS moving `http://` requests to `https://` first. If you omit Always Use HTTPS and use `http*://` in patterns, note that the `*` in `http*` counts as `${1}`, shifting path capture to `${2}`.)

### 6.2 Rule set A — Single Redirects (4 wildcard rules)

Go to **Rules → Overview → Create rule → Redirect Rule** (or **Rules → Redirect Rules**). For each rule choose **Wildcard pattern** and fill Request URL, Target URL, status code, and **Preserve query string** per the table. Keep them in the exact order shown (Cloudflare Single Redirects run top-down and only the first matching rule applies).

| Order | Request URL                           | Target URL                                   | Status code | Preserve query string |
| ----- | ------------------------------------- | -------------------------------------------- | ----------- | --------------------- |
| 1     | `https://eslint-react.xyz/docs/*.md`  | `https://eslint-react.xyz/docs/${1}`         | `307`       | Enabled               |
| 2     | `https://eslint-react.xyz/docs/*.mdx` | `https://eslint-react.xyz/docs/${1}`         | `307`       | Enabled               |
| 3     | `https://eslint-react.xyz/rules/*`    | `https://eslint-react.xyz/docs/rules/${1}`   | `308`       | Enabled               |
| 4     | `https://eslint-react.xyz/presets/*`  | `https://eslint-react.xyz/docs/presets/${1}` | `308`       | Enabled               |

Review notes:

- Rows 1 and 2 are intentionally scoped to `/docs/` rather than the root `https://eslint-react.xyz/*.md` wildcard in `next.config.ts`. During live verification, the root wildcard also matched `/llms.mdx/.../content.md` and stripped `.md` from direct Markdown links. Scoping to `/docs/` avoids that collision and matches the `/docs` (`docsRoute`) scope of `proxy.ts`. (Local `next dev` still applies `next.config.ts` `redirects` as written.)
- Patterns use `https://` (no `*` in the scheme), so the path `*` is `${1}`.
- Status codes match Next's mapping: `permanent: false` is `307` and `permanent: true` is `308` in Next (`getRedirectStatus`).
- Free plan quota for Single Redirects is 10 rules with wildcard support (regex is Pro/Business and above; these rules use wildcards only). Using 4 leaves headroom. See [URL forwarding availability](https://developers.cloudflare.com/rules/url-forwarding/).
- Single Redirects execute **before** URL Rewrite Rules, so `.md` and `.mdx` requests redirect to extensionless paths before any Markdown negotiation happens (mirroring Next 16 where `next.config.ts` `redirects` run before `proxy.ts`).
- Wildcard `*` can match across `/`, which handles nested doc paths (`/docs/rules/foo.md` → `/docs/rules/foo`) as well as single-level paths.
- If you later observe unexpected behavior on URLs with query strings inside the matched wildcard capture, switch that rule from Wildcard pattern to Custom filter expression (`ends_with(http.request.uri.path, ".md")`) with a dynamic target URL expression built from `http.request.uri.path`.

### 6.3 Rule set B — Bulk Redirects (11 exact 308 redirects)

Go to account-level **Bulk redirects** (`/bulk-redirects`, also linked from zone **Rules → Settings → Bulk Redirects**). In the current dashboard this page stacks two sections vertically: **Bulk Redirect rules** on top and **Bulk Redirect Lists** below (labels are localized in non-English UI locales). Both a list and a rule referencing it are required — a list on its own shows an inactive status and matches nothing.

1. In the **Bulk Redirect Lists** section, create a list named `legacy-docs-redirects` and import the following CSV file (save as `redirects.csv`, no header row).
   Format: `<SOURCE_URL>,<TARGET_URL>,<STATUS_CODE>,<PRESERVE_QUERY_STRING>`. Remaining boolean columns (`INCLUDE_SUBDOMAINS`, `SUBPATH_MATCHING`, `PRESERVE_PATH_SUFFIX`) default to `FALSE`. Do not enable `SUBPATH_MATCHING` (leaving it `FALSE` prevents `/docs` from matching and rewriting every `/docs/...` subpath).

```csv
eslint-react.xyz/docs,https://eslint-react.xyz/docs/getting-started,308,TRUE
eslint-react.xyz/docs/rules/jsx-no-duplicate-props,https://eslint-react.xyz/docs/removed#rules,308,TRUE
eslint-react.xyz/docs/rules/jsx-no-iife,https://eslint-react.xyz/docs/rules/unsupported-syntax#rules,308,TRUE
eslint-react.xyz/docs/rules/jsx-no-undef,https://eslint-react.xyz/docs/removed#rules,308,TRUE
eslint-react.xyz/docs/rules/jsx-uses-react,https://eslint-react.xyz/docs/removed#rules,308,TRUE
eslint-react.xyz/docs/rules/jsx-uses-vars,https://eslint-react.xyz/docs/removed#rules,308,TRUE
eslint-react.xyz/docs/rules/no-useless-forward-ref,https://eslint-react.xyz/docs/rules/no-forward-ref,308,TRUE
eslint-react.xyz/docs/rules/hooks-extra-no-direct-set-state-in-use-effect,https://eslint-react.xyz/docs/rules/set-state-in-effect,308,TRUE
eslint-react.xyz/docs/rules/no-useless-fragment,https://eslint-react.xyz/docs/rules/jsx-no-useless-fragment,308,TRUE
eslint-react.xyz/docs/rules/overview,https://eslint-react.xyz/docs/rules,308,TRUE
eslint-react.xyz/faq,https://eslint-react.xyz/docs/faq,308,TRUE
```

2. Back on the `/bulk-redirects` page, click the dropdown arrow of the blue **Create** split button and choose **Bulk Redirect rule** — do not choose **Bulk Redirect list**, which creates another list. Name the rule `legacy-docs-redirects-rule`, select the list above in the list dropdown, and click **Save and Deploy** (not Save as Draft). Confirm the top **Bulk Redirect rules** section now shows 1 rule and the list status changes to **Active**.
   - Bulk Redirects support status codes `301`, `302`, `307`, and `308` (`308` used here).
   - Targets include fragments such as `#rules`. The fragment is returned in the `Location` header; browsers apply the fragment after following the redirect.
   - Free plan quota: 15 Bulk Redirect rules, 5 lists, and 10,000 URLs across lists. This uses 1 rule and 11 URLs. CSV format and status codes verified against Cloudflare's Bulk Redirect reference docs.

### 6.4 Rule set C — URL Rewrite Rule for `proxy.ts` Markdown content negotiation

This rule preserves the behavior where clients asking for Markdown on `/docs/...` receive Markdown at the original URL (no browser redirect).

Go to **Rules → Overview → Create rule → URL Rewrite Rule** (or **Rules → Transform Rules → URL Rewrite**):

1. **When incoming requests match**: choose **Custom filter expression → Edit expression** and paste:

```txt
starts_with(http.request.uri.path, "/docs/") and not ends_with(http.request.uri.path, "/") and not ends_with(http.request.uri.path, ".md") and not ends_with(http.request.uri.path, ".mdx") and http.request.uri.path ne "/docs/rules/jsx-no-duplicate-props" and http.request.uri.path ne "/docs/rules/jsx-no-iife" and http.request.uri.path ne "/docs/rules/jsx-no-undef" and http.request.uri.path ne "/docs/rules/jsx-uses-react" and http.request.uri.path ne "/docs/rules/jsx-uses-vars" and http.request.uri.path ne "/docs/rules/no-useless-forward-ref" and http.request.uri.path ne "/docs/rules/hooks-extra-no-direct-set-state-in-use-effect" and http.request.uri.path ne "/docs/rules/no-useless-fragment" and http.request.uri.path ne "/docs/rules/overview" and (http.request.headers["accept"][0] contains "text/markdown" or http.request.headers["accept"][0] contains "text/x-markdown")
```

2. **Then**: select **URL Rewrite** action and choose **Dynamic** rewrite:
   - Path expression (`uri.path`):

     ```txt
     concat("/llms.mdx", http.request.uri.path, "/content.md")
     ```

   - Leave query string unchanged (omit `query` in the API payload or leave query fields unset in the dashboard).
   - Click **Deploy**.

How it works and why each clause is there:

- When matched, Cloudflare rewrites the origin request path in place before contacting GitHub Pages. A request for `/docs/getting-started` is fetched from origin as `/llms.mdx/docs/getting-started/content.md` (which exists in `out/llms.mdx/docs/getting-started/content.md` for every doc page — 129 pages and 129 `content.md` files matched in the local experiment). Browser address bar stays `/docs/getting-started` and status is `200`.
- `concat("/llms.mdx", http.request.uri.path, "/content.md")`: since `http.request.uri.path` starts with `/docs/...`, prepending `/llms.mdx` gives `/llms.mdx/docs/...` and appending `/content.md` completes the exact path used by `getPageMarkdownUrl` in `lib/source.ts`.
- The 9 excluded `/docs/rules/...` paths are the legacy doc paths that have exact 308 redirects in Bulk Redirects. Because Bulk Redirects run **after** URL Rewrite Rules, leaving them in the filter would let Markdown negotiation rewrite them to non-existent `content.md` paths (404) instead of letting their 308 redirects fire. `/docs` (exact) and `/faq` are outside the `starts_with(..., "/docs/")` prefix and need no exclusion; `/rules/*` and `/presets/*` also do not start with `/docs/`.
- `.md` and `.mdx` suffix exclusions ensure any `.md` URL that did not match Single Redirects is never rewritten into `/llms.mdx/...md/content.md`. Trailing-slash paths are excluded to avoid `//content.md` double slashes (see trade-off below).
- Header name in expressions must be lowercase: `http.request.headers["accept"]` (official URL Rewrite field reference note), indexed with `[0]` for the first header value.

Known approximations and limits of this rule:

- **q-value approximation**: `proxy.ts` uses `fumadocs-core/negotiation` `isMarkdownPreferred`, which parses `Accept` media types and `q` weights over `text/plain`, `text/markdown`, and `text/x-markdown` and compares them with `text/html`/`text/*`/`*/*` (`markdown > 0 && markdown >= html`). Cloudflare Free filter expressions do not parse `q` parameters cleanly, so the filter approximates with `contains "text/markdown"` or `contains "text/x-markdown"`. Chrome, Firefox, and Safari `Accept` headers do not include `text/markdown` or `text/x-markdown`, and `curl` defaults to `*/*`, so normal browser/HTML traffic is unaffected. Unusual custom `Accept` headers with specific `q` orderings can differ slightly.
- `text/plain` is in Fumadocs's default markdown media types but omitted above to avoid catching generic text requests. To include it too, add `or http.request.headers["accept"][0] contains "text/plain"` inside the final parenthesized group.
- Requests with a trailing slash such as `/docs/getting-started/` serve static HTML even with `Accept: text/markdown` (documented minor difference from `proxy.ts`).
- Non-existent `/docs/...` paths that do not match the filter (or have no `content.md`) return 404; GitHub Pages serves `out/404.html` for 404 responses and reports `custom_404: true` once it detects root `404.html`.

Quota and regex compliance:

- Transform Rules are available on the Free plan. The official table lists `Active Transform Rules` Free quota as 10 and `Regex support` Free as `No`. This uses 1 URL Rewrite rule and uses only non-regex operators/functions (`starts_with`, `ends_with`, `ne`, `contains`, `concat`) — no `matches` and no `regex_replace` — so it fits Free plan capabilities. Verified in `cloudflare-docs` `rules/transform/index.mdx`, `url-rewrite/reference`, and `ruleset-engine/rules-language/functions.mdx` (`concat` has no plan restriction note).

Caching caution (important to avoid HTML/Markdown mix-ups):

- By default Cloudflare does not cache extensionless HTML page routes (the current zone responses already show `cf-cache-status: DYNAMIC`), and `text/markdown` / `.md` responses on rewritten paths are not cached under the original `/docs/...` HTML cache entry. Each negotiated request therefore fetches the rewritten asset from origin cleanly, and GitHub Pages' own CDN caches by the rewritten origin path.
- Do **not** create a Cache Rule with **Cache Everything** on `/docs/*` for these pages. Free-plan Cloudflare cannot set a custom cache key including the `Accept` header; caching full pages by URL alone would risk serving a cached Markdown body to a browser asking for HTML. If HTML caching is ever desired, revisit cache keys on a plan that supports them or drop Accept-based negotiation.

### 6.5 Optional rule — Pin `Content-Type` on Markdown responses

The original `llms.mdx` route handler explicitly returned `Content-Type: text/markdown`. GitHub Pages normally serves `.md` files as `text/markdown`, so check actual headers in Step 6 first.

If you want to pin it explicitly, add 1 **Response Header Transform Rule** (free plan includes 10 Response Header Transform rules, separate from URL Rewrite rules) under **Rules → Transform Rules → Response Header Modification**:

- Filter expression:
  ```txt
  ends_with(http.request.uri.path, "content.md") or (starts_with(http.request.uri.path, "/docs/") and http.request.headers["accept"][0] contains "text/markdown")
  ```
- Action: **Set static**, header name `Content-Type`, value `text/markdown; charset=utf-8` (overwrites any existing value).

## 7. Step 5 — Acceptance checks

Run these after DNS cutover (orange cloud, Full (strict), Always Use HTTPS) and after publishing the Cloudflare rules.

### 7.1 Pages, HTTPS, and redirects

```bash
# 200 HTML on root and a nested doc page
curl -sI https://eslint-react.xyz/ | head -n 6
curl -sI https://eslint-react.xyz/docs/getting-started | head -n 6

# HTTP -> HTTPS
curl -sI http://eslint-react.xyz/ | grep -iE "HTTP/|location"

# 308 exact redirects
curl -sI https://eslint-react.xyz/docs | grep -iE "HTTP/|location"
# expected: 308, location ends with /docs/getting-started

curl -sI https://eslint-react.xyz/faq | grep -iE "HTTP/|location"
# expected: 308, location ends with /docs/faq

curl -sI https://eslint-react.xyz/docs/rules/jsx-no-duplicate-props | grep -iE "HTTP/|location"
# expected: 308, location is https://eslint-react.xyz/docs/removed#rules

# 308 wildcard redirects
curl -sI https://eslint-react.xyz/rules/some-rule | grep -iE "HTTP/|location"
# expected: 308 -> https://eslint-react.xyz/docs/rules/some-rule
curl -sI https://eslint-react.xyz/presets/strict | grep -iE "HTTP/|location"
# expected: 308 -> https://eslint-react.xyz/docs/presets/strict

# 307 extension stripping
curl -sI https://eslint-react.xyz/docs/getting-started.md | grep -iE "HTTP/|location"   # 307 -> /docs/getting-started
curl -sI https://eslint-react.xyz/docs/getting-started.mdx | grep -iE "HTTP/|location" # 307 -> /docs/getting-started
```

### 7.2 Markdown content negotiation

```bash
# Should return 200 with text/markdown body
curl -s -o /dev/null -w "%{http_code} %{content_type}\n" -H "Accept: text/markdown" https://eslint-react.xyz/docs/getting-started
curl -s -H "Accept: text/markdown" https://eslint-react.xyz/docs/getting-started | head -n 5

# Browser-like Accept header should return HTML
curl -s -H "Accept: text/html,application/xhtml+xml,*/*;q=0.8" https://eslint-react.xyz/docs/getting-started | head -c 80

# Legacy redirect URL with Accept: text/markdown must still redirect (308), not 404
curl -sI -H "Accept: text/markdown" https://eslint-react.xyz/docs/rules/jsx-no-duplicate-props | grep -iE "HTTP/|location"

# Direct static markdown URLs work
curl -sI https://eslint-react.xyz/llms.mdx/docs/getting-started/content.md | head -n 6
curl -sI https://eslint-react.xyz/llms.txt | head -n 6
curl -sI https://eslint-react.xyz/llms-full.txt | head -n 6
```

### 7.3 OG metadata, trailing slashes, and 404

```bash
# OG image URL in page HTML uses eslint-react.xyz (not localhost) and returns image/webp
curl -s https://eslint-react.xyz/docs/getting-started | grep -oE 'property="og:image"[^>]*'
OG_URL=$(curl -s https://eslint-react.xyz/docs/getting-started | sed -n 's/.*property="og:image" content="\([^"]*\)".*/\1/p' | head -n 1)
echo "$OG_URL"
curl -sI "$OG_URL" | head -n 6

# Trailing slash also returns 200 (post-build index.html copies)
curl -sI https://eslint-react.xyz/docs/getting-started/ | head -n 5

# Unknown path returns 404 and renders the custom 404 page
curl -s -o /dev/null -w "%{http_code}\n" https://eslint-react.xyz/definitely-not-a-real-page
curl -s https://eslint-react.xyz/definitely-not-a-real-page | head -c 200
```

### 7.4 Browser checks (important for Next client navigation)

Static asset checks with `curl` alone do not exercise Next's RSC payload fetching. Open `https://eslint-react.xyz/` in a browser and verify:

1. No 404s for `/_next/static/` JS/CSS files (confirms `_next` is served).
2. Click through several nested documentation pages in the sidebar, then use browser Back and Forward. Watch the Network panel: Next 16 static exports emit RSC payloads such as `foo.txt` and segment files under `foo/__next...txt` (filenames include characters like `$`, `!`, `(` , `)`). Confirm those payload requests return `200` and client transitions do not fall back to full reload errors.
3. Press `Cmd+K` (or `Ctrl+K`) to open search, type `effect` or `jsx`, and confirm:
   - A request to `/api/search.json` returns `200` with `Content-Type: application/json` (and compressed transfer via `content-encoding` such as gzip/br where applicable).
   - Results appear and clicking a result navigates to the doc page.
4. View source on a doc page and confirm `og:image` and favicon URLs reference `https://eslint-react.xyz` (not `http://localhost:3000`).
5. Optional GitHub Pages API check (`custom_404` turns `true` after `404.html` is published):
   ```bash
   gh api repos/Rel1cx/eslint-react/pages --jq '{cname, status, custom_404, https_enforced, html_url}'
   ```

## 8. Rollback, cleanup, and ongoing maintenance

### Rollback on GitHub Pages

- Normal rollback: revert the breaking commit on `main` through a pull request. Merging to `main` runs `.github/workflows/deploy-website.yml` and publishes a fresh build to GitHub Pages.
- Immediate redeploy of an earlier commit: open the last known-good `Deploy website to GitHub Pages` workflow run in GitHub Actions and choose **Re-run all jobs** (or run `gh run rerun <run-id> --repo Rel1cx/eslint-react`). A full rerun rebuilds from that run's original commit SHA and publishes it; avoid **Re-run failed jobs** because uploaded artifacts expire after 1 day (`retention-days: 1`).
- Vercel is retired as a hosting target: production DNS points to GitHub Pages through Cloudflare, and the legacy `apps/website/vercel.json` configuration has been removed from the repository. Rolling back to Vercel is no longer a supported path.

### Legacy Vercel account cleanup (outside this repository)

- In-repository Vercel deployment files are removed (`apps/website/vercel.json` and the `.vercel` line in `apps/website/.gitignore`).
- Remaining manual cleanup in external dashboards:
  - In Vercel, remove `eslint-react.xyz` (and `www` if present) from the Vercel project's Domains settings, disconnect the project's Git integration, and delete unused Vercel Deploy Hooks.
  - In GitHub repository settings, check **Secrets and variables → Actions** (and **Dependabot**), **Environments** secrets/variables, and **Webhooks** for legacy Vercel deploy hook URLs (`api.vercel.com/v1/integrations/deploy/...`) or `VERCEL_*` credentials left over from earlier workflows, and remove any that are no longer used.

### Maintaining rules alongside `next.config.ts` and `proxy.ts`

- In production GitHub Pages, `redirects()` in `next.config.ts` and `proxy.ts` are **not executed**. They still apply in local `next dev`, so editing only `next.config.ts` will pass local testing and diverge in production.
- When adding or changing redirects in `next.config.ts` or path conventions in `proxy.ts`, update the corresponding Cloudflare Single Redirects, Bulk Redirect list, and URL Rewrite filter.
- Add a one-line comment at the top of `apps/website/next.config.ts` and `apps/website/proxy.ts` pointing to `docs/migrate-website-to-github-pages.md` so future contributors see the coupling. (`next.config.ts` already starts with an eslint-disable comment; place a normal comment line next to it.)

### Optional follow-ups (not required for cutover)

- Canonical URLs: `app/docs/[[...slug]]/page.tsx` `generateMetadata` currently sets only `title`, `description`, and `openGraph.images`. With static export producing both `foo.html` and copied `foo/index.html`, GitHub Pages can serve the same HTML at `/docs/foo` and `/docs/foo.html`. Adding `alternates: { canonical: ... }` helps search engines consolidate on the canonical URL.
- `robots.txt` and `sitemap.xml`: the site currently has neither. They can be added later via `public/robots.txt` or static metadata route files (`app/sitemap.ts` with `export const dynamic = "force-static"` if a route handler is used).

## 9. Verification performed during planning

- **Local builds in `apps/website` (Next `16.5.3`, Turbopack)**:
  - Default `next build` failed on `/docs/community` prerender with GitHub API `API rate limit exceeded` when `GITHUB_TOKEN` was unset — root cause of the build-time token requirement documented above.
  - With `output: "export"`, `images.unoptimized: true`, `staticGET` + `dynamic = "force-static"` at `/api/search`, and static search options, `next build` succeeded (~22 s) with all routes static (`○`/`●`). Output measured ~98 MB / 1,055 files / max file 5.19 MB, OG `.webp` and `content.md` files at exact extension-bearing paths, and zero `/_next/image` URLs in `index.html`.
  - An intermediate test using `staticGET: GET` without `dynamic = "force-static"` failed page data collection as documented, confirming `force-static` is required for the search route.
- **Search component checks**: `StaticSearchDialog.tsx` using `useStaticSearch` (Section 3.3 Option B) passed `tsc --noEmit` (0 errors) and `eslint` under `apps/website/eslint.config.ts` (0 warnings, 0 errors). An earlier draft using `useDocsSearch` produced a deprecation warning because `useDocsSearch` itself is deprecated in `fumadocs-core`.
- **Repository state queries via `gh`**: confirmed Pages `build_type: "workflow"`, `cname: null`, owner `type: "User"`, `default_branch: "main"`, and resolved commit SHAs for `actions/upload-pages-artifact@v5.0.1` and `actions/deploy-pages@v5.0.1`. Inspected `upload-pages-artifact@v5.0.1` `action.yml` to confirm default `include-hidden-files: false` tar exclusion and default `retention-days: "1"`.
- **External documentation sources checked**:
  - GitHub Pages limits: <https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>
  - GitHub Pages custom domain configuration: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>
  - Cloudflare Bulk Redirect CSV format: <https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/reference/csv-file-format/>
  - Cloudflare redirect quotas and execution order: <https://developers.cloudflare.com/rules/url-forwarding/>
  - Cloudflare Transform Rules availability and quotas: <https://developers.cloudflare.com/rules/transform/>
  - Cloudflare URL Rewrite reference: <https://developers.cloudflare.com/rules/transform/url-rewrite/reference/>
  - Cloudflare Ruleset Engine wildcard and function semantics: <https://developers.cloudflare.com/ruleset-engine/rules-language/operators/> and <https://developers.cloudflare.com/ruleset-engine/rules-language/functions/>
  - Cloudflare Snippets (not used because unavailable on Free plan): <https://developers.cloudflare.com/rules/snippets/>

All temporary files created during local experiments were removed and the working tree was left clean of source modifications.
