import { createRemoteJWKSet, jwtVerify } from "jose";
import type { Env } from "../_env";

const refuse = (message: string) =>
  new Response(message, { status: 403, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

let keys: { team: string; set: ReturnType<typeof createRemoteJWKSet> } | undefined;

/**
 * Guards /admin and everything under it. Cloudflare Access does the sign-in and adds a signed token to
 * each request. The token is checked here too, so an address that Access doesn't cover (such as a
 * pages.dev one) stays shut. Without the settings, nobody gets in.
 */
export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  const { ACCESS_TEAM_DOMAIN: team, ACCESS_AUD: audience } = env;
  if (!team || !audience) return refuse("The admin page isn't set up yet.");

  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token) return refuse("Sign in to open this page.");
  try {
    if (keys?.team !== team) keys = { team, set: createRemoteJWKSet(new URL("/cdn-cgi/access/certs", team)) };
    await jwtVerify(token, keys.set, { issuer: team, audience, algorithms: ["RS256"] });
  } catch {
    return refuse("Sign in again to open this page.");
  }

  // Another website must not be able to make changes with the signed-in browser.
  const changes = !["GET", "HEAD"].includes(request.method);
  if (changes && request.headers.get("Origin") !== new URL(request.url).origin) return refuse("Open the admin page to make changes.");

  const response = await next();
  const guarded = new Response(response.body, response);
  guarded.headers.set("Cache-Control", "no-store");
  guarded.headers.set("X-Robots-Tag", "noindex");
  guarded.headers.set("X-Frame-Options", "DENY");
  return guarded;
};
