export interface Env {
  /** Holds the X posts and pictures from the admin page, the chatbot's knowledge, and the last good copy of each feed. */
  SITE_KV?: KVNamespace;
  /** The files of this deployment, provided by Cloudflare Pages. */
  ASSETS: { fetch: typeof fetch };
  /** Such as https://example.cloudflareaccess.com */
  ACCESS_TEAM_DOMAIN?: string;
  /** The Application Audience (AUD) tag of the Access application that covers /admin. */
  ACCESS_AUD?: string;
}

export const X_POSTS_KEY = "x-posts";
export const CHAT_KEY = "chat-knowledge";
export const X_IMAGE_PATH = "/api/x-image/";
export const imageKey = (id: string) => `x-image:${id}`;
