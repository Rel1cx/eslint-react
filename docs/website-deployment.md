# Website deployment: GitHub Pages and Cloudflare

`apps/website` is deployed as a static Next.js export to GitHub Pages. Cloudflare provides DNS, HTTPS, redirects, and Markdown content negotiation for `https://eslint-react.xyz`.

## 1. Architecture

```text
Visitor
  -> Cloudflare
       1. Single Redirects
       2. URL Rewrite Rules
       3. Bulk Redirects
       4. Proxied request to GitHub Pages
  -> Static files from apps/website/out
```

The execution order matters: legacy redirects must run before Markdown negotiation rewrites a path.

Key behavior:

- Documentation, OG images, `llms.txt`, `llms-full.txt`, and `content.md` are static files.
- Search runs in the browser with Fumadocs static search and `/api/search.json`.
- GitHub repository data and Bluesky embeds are build-time snapshots.
- Pull requests run the production build without deploying. GitHub Pages has no per-PR preview site.
- `next.config.ts` redirects and `proxy.ts` apply to local development. Production mirrors them in Cloudflare.

## 2. Repository configuration

| File                                        | Purpose                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `apps/website/next.config.ts`               | Uses `output: "export"` and `images.unoptimized: true`; retains redirects for local development. |
| `apps/website/app/api/search.json/route.ts` | Exports the static search index with `dynamic = "force-static"` and `staticGET`.                 |
| `apps/website/app/layout.tsx`               | Configures static search at `/api/search.json`.                                                  |
| `apps/website/lib/metadata.ts`              | Uses `https://eslint-react.xyz` outside development unless `SITE_URL` is set.                    |
| `apps/website/public/.nojekyll`             | Prevents Jekyll processing if the publishing method changes.                                     |
| `.github/workflows/deploy-website.yml`      | Builds, uploads, and deploys the site.                                                           |

A fresh build needs workspace package declarations and generated rule documentation:

```bash
node --run build
node --run update:website
```

Twoslash type-checks MDX examples against package `dist` declarations. `update:website` generates ignored rule MDX files under `apps/website/content/docs/rules/`.

The workflow runs on pushes to `main`, pull requests targeting `main`, and manual dispatch. Its build job:

1. Installs dependencies with the locked pnpm version.
2. Builds workspace packages and generated documentation.
3. Runs the static export with `GITHUB_TOKEN` for build-time GitHub API requests.
4. Copies each exported `foo.html` to `foo/index.html`, so both `/foo` and `/foo/` resolve.
5. Uploads `apps/website/out` with hidden files included and one-day artifact retention.

The deploy job runs only for non-PR events on `main`, using the `github-pages` environment and OIDC. Actions are pinned to full commit SHAs.

For a local production build, export a GitHub token if anonymous API requests are rate-limited:

```bash
GITHUB_TOKEN="$(gh auth token)" node --run build:website
```

## 3. GitHub Pages and DNS

Repository Pages settings:

- Source: **GitHub Actions**.
- Custom domain: `eslint-react.xyz`.
- Enforce HTTPS: enabled.
- Verified domain: recommended to prevent another account from claiming the hostname.

Cloudflare DNS and TLS:

- Apex `A` records point to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.
- Records are **Proxied** so Cloudflare rules execute.
- SSL/TLS mode is **Full (strict)**.
- **Always Use HTTPS** is enabled.
- If `www` is used, point its `CNAME` to `Rel1cx.github.io` and proxy it. Do not create a wildcard DNS record.

The export uses root-relative asset paths. Verify production through the custom domain rather than the `/eslint-react/` repository subpath on `rel1cx.github.io`.

## 4. Cloudflare rules

### 4.1 Single Redirects

Keep these rules in the listed order. All preserve the query string.

#### 1. Strip `.md` — 307

Use **Custom filter expression**:

```txt
http.host eq "eslint-react.xyz" and starts_with(http.request.uri.path, "/docs/") and ends_with(http.request.uri.path, ".md")
```

Use a dynamic target URL:

```txt
concat("https://eslint-react.xyz", substring(http.request.uri.path, 0, -3))
```

#### 2. Strip `.mdx` — 307

Use **Custom filter expression**:

```txt
http.host eq "eslint-react.xyz" and starts_with(http.request.uri.path, "/docs/") and ends_with(http.request.uri.path, ".mdx")
```

Use a dynamic target URL:

```txt
concat("https://eslint-react.xyz", substring(http.request.uri.path, 0, -4))
```

Matching `http.request.uri.path` instead of the full URL keeps these rules working with query strings. Negative `substring()` indexes remove the extension without regular expressions.

#### 3. Legacy rule paths — 308

```text
Request URL: https://eslint-react.xyz/rules/*
Target URL:  https://eslint-react.xyz/docs/rules/${1}
Type:        Wildcard pattern
```

#### 4. Legacy preset paths — 308

```text
Request URL: https://eslint-react.xyz/presets/*
Target URL:  https://eslint-react.xyz/docs/presets/${1}
Type:        Wildcard pattern
```

The `.md` and `.mdx` rules are scoped to `/docs/`. A root-level wildcard would also match generated `/llms.mdx/.../content.md` files.

### 4.2 Bulk Redirects

Create a list named `legacy-docs-redirects` and a deployed Bulk Redirect rule that references it. A list without a rule does not match requests.

Import these 11 exact redirects. Leave subpath matching disabled.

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

CSV columns are source URL, target URL, status code, and preserve-query-string.

### 4.3 Markdown URL Rewrite

Create one URL Rewrite Rule with this filter:

```txt
starts_with(http.request.uri.path, "/docs/") and not ends_with(http.request.uri.path, "/") and not ends_with(http.request.uri.path, ".md") and not ends_with(http.request.uri.path, ".mdx") and http.request.uri.path ne "/docs/rules/jsx-no-duplicate-props" and http.request.uri.path ne "/docs/rules/jsx-no-iife" and http.request.uri.path ne "/docs/rules/jsx-no-undef" and http.request.uri.path ne "/docs/rules/jsx-uses-react" and http.request.uri.path ne "/docs/rules/jsx-uses-vars" and http.request.uri.path ne "/docs/rules/no-useless-forward-ref" and http.request.uri.path ne "/docs/rules/hooks-extra-no-direct-set-state-in-use-effect" and http.request.uri.path ne "/docs/rules/no-useless-fragment" and http.request.uri.path ne "/docs/rules/overview" and (http.request.headers["accept"][0] contains "text/markdown" or http.request.headers["accept"][0] contains "text/x-markdown")
```

Set a dynamic path rewrite and leave the query unchanged:

```txt
concat("/llms.mdx", http.request.uri.path, "/content.md")
```

For example, a Markdown request for `/docs/getting-started` is served from `/llms.mdx/docs/getting-started/content.md` without changing the browser URL. The legacy paths are excluded because Bulk Redirects execute after URL Rewrite Rules.

Differences from `proxy.ts`:

- Cloudflare checks for Markdown media types without parsing `q` weights.
- `text/plain` is not treated as a Markdown request.
- A trailing-slash documentation URL serves HTML even when Markdown is requested.

Do not add a **Cache Everything** rule for `/docs/*` unless the cache key distinguishes HTML from Markdown. Mixing those representations under one cache entry can return the wrong content type.

## 5. Acceptance checks

### 5.1 Build and CI

```bash
pnpm -F "./apps/website" run types:check
GITHUB_TOKEN="$(gh auth token)" node --run build:website
```

The export must contain at least:

```text
apps/website/out/index.html
apps/website/out/404.html
apps/website/out/.nojekyll
apps/website/out/api/search.json
apps/website/out/docs/getting-started.html
apps/website/out/og/docs/getting-started/image.webp
apps/website/out/llms.mdx/docs/getting-started/content.md
apps/website/out/llms.txt
apps/website/out/llms-full.txt
```

Confirm the `Deploy website to GitHub Pages` workflow completes both `build` and `deploy` on `main`.

### 5.2 Redirects

Use `curl -sI` and check status plus `Location`:

```bash
# HTTP -> HTTPS: 301
curl -sI 'http://eslint-react.xyz/'

# Exact redirects: 308
curl -sI 'https://eslint-react.xyz/docs?x=1'
curl -sI 'https://eslint-react.xyz/faq'
curl -sI 'https://eslint-react.xyz/docs/rules/jsx-no-duplicate-props'
curl -sI 'https://eslint-react.xyz/docs/rules/jsx-no-iife'

# Wildcard redirects: 308
curl -sI 'https://eslint-react.xyz/rules/some-rule?x=1'
curl -sI 'https://eslint-react.xyz/presets/strict'

# Extension stripping: 307, including query preservation
curl -sI 'https://eslint-react.xyz/docs/getting-started.md?x=1'
curl -sI 'https://eslint-react.xyz/docs/getting-started.mdx?x=1'
curl -sI 'https://eslint-react.xyz/docs/rules/no-forward-ref.md?x=1'

# No-query regression: 307
curl -sI 'https://eslint-react.xyz/docs/getting-started.md'
curl -sI 'https://eslint-react.xyz/docs/getting-started.mdx'
```

Expected extension-stripping targets are the same paths without `.md` or `.mdx`; query strings must remain unchanged.

### 5.3 Content and static assets

```bash
# HTML and Markdown at the same URL
curl -sI 'https://eslint-react.xyz/docs/getting-started'
curl -sI -H 'Accept: text/markdown' 'https://eslint-react.xyz/docs/getting-started'

# Legacy redirect still wins during Markdown negotiation: 308
curl -sI -H 'Accept: text/markdown' 'https://eslint-react.xyz/docs/rules/jsx-no-duplicate-props'

# Static files: 200
curl -sI 'https://eslint-react.xyz/llms.mdx/docs/getting-started/content.md'
curl -sI 'https://eslint-react.xyz/llms.txt'
curl -sI 'https://eslint-react.xyz/llms-full.txt'
curl -sI 'https://eslint-react.xyz/api/search.json'
curl -sI 'https://eslint-react.xyz/docs/getting-started/'
curl -sI 'https://eslint-react.xyz/og/docs/getting-started/image.webp'

# Unknown path: 404
curl -sI 'https://eslint-react.xyz/definitely-not-a-real-page'
```

Check a documentation page's HTML for an absolute `og:image` URL on `eslint-react.xyz`; it must not contain `localhost:3000`.

### 5.4 Browser

1. Open the site and confirm `/_next/static/` JavaScript and CSS requests return 200.
2. Navigate through nested documentation links and use Back/Forward. RSC `.txt` and `__next...txt` requests must return 200.
3. Open search with Cmd+K or Ctrl+K, search for `effect`, and click a result. `/api/search.json` must return JSON and the selected page must load.
4. Confirm the favicon and OG image URLs use `https://eslint-react.xyz`.

## 6. Maintenance and rollback

- When changing redirects in `next.config.ts`, update Cloudflare Single Redirects and the Bulk Redirect list in the same change.
- When changing documentation paths or `proxy.ts`, update the URL Rewrite filter and target.
- Rebuild with `workflow_dispatch` to refresh build-time GitHub and Bluesky data.
- Roll back by reverting the breaking commit on `main`, or use **Re-run all jobs** on a known-good deployment run. Do not use **Re-run failed jobs** after the one-day artifact retention expires.
- The legacy Vercel configuration has been removed. Production rollback uses a previous GitHub Pages deployment.

## 7. Verification record

Verified on 2026-12-23:

- Website type checking and static export passed with 393 static page entries.
- The latest `main` build and deployment workflow, repository checks, and `zizmor` passed.
- Pages domain verification, HTTPS certificate, and forced HTTPS were active.
- Exact, wildcard, extension, and query-preserving redirects passed.
- HTML/Markdown negotiation, static search, OG images, trailing slashes, and custom 404 responses passed.
- Headless Chrome confirmed static assets, RSC navigation, Back/Forward, search results, and result navigation without browser errors.
