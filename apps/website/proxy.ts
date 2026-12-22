// Production GitHub Pages serving mirrors this logic via Cloudflare rules; see docs/migrate-website-to-github-pages.md.
import { docsContentRoute, docsRoute } from "@/lib/shared";
import { isMarkdownPreferred, rewritePath } from "fumadocs-core/negotiation";
import { NextRequest, NextResponse } from "next/server";

const docsRewriter = rewritePath(
  `${docsRoute}{/*path}`,
  `${docsContentRoute}{/*path}/content.md`,
);
const suffixRewriter = rewritePath(
  `${docsRoute}{/*path}.mdx`,
  `${docsContentRoute}{/*path}/content.md`,
);

export default function proxy(request: NextRequest) {
  const result = suffixRewriter.rewrite(request.nextUrl.pathname);
  // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
  if (result) {
    return NextResponse.rewrite(new URL(result, request.nextUrl));
  }

  if (isMarkdownPreferred(request)) {
    const result = docsRewriter.rewrite(request.nextUrl.pathname);

    // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
    if (result) {
      return NextResponse.rewrite(new URL(result, request.nextUrl));
    }
  }

  return NextResponse.next();
}
