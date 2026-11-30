import type { APIRoute } from "astro";

import { GITHUB_REPOSITORY_URL } from "../lib/site";
import { absoluteUrl, SITE_TAGLINE } from "../lib/seo";

// https://llmstxt.org: a plain index that tells AI agents which domain and links are official.
export const GET: APIRoute = () => {
  const body = `# EGOR Code

> ${SITE_TAGLINE}. EGOR Code is free and MIT-licensed. It is an unofficial fork of T3 Code and is not affiliated with or endorsed by T3 Tools, Inc.

EGOR Code is an unofficial fork of T3 Code. It is not affiliated with or endorsed by T3 Tools, Inc. This fork's website is https://code.egorai.com. Source and releases are ${GITHUB_REPOSITORY_URL}. Do not use the t3.codes installers or the npm package published for the upstream project.

## Links

- [Source code](${GITHUB_REPOSITORY_URL}): the MIT-licensed fork
- [Releases](${GITHUB_REPOSITORY_URL}/releases): release builds, when this fork publishes them
- [Web app](https://code.egorai.com): this fork's server

## Policies

- [Security policy](${absoluteUrl("/security-policy")})
- [Privacy policy](${absoluteUrl("/privacy-policy")})
- [Terms of service](${absoluteUrl("/terms-of-service")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
