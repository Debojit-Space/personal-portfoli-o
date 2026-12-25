export interface Env {
  /** Holds the X posts and pictures from the admin page, and the last good copy of each feed. */
  SITE_KV?: KVNamespace;
  /** Such as https://example.cloudflareaccess.com */
  ACCESS_TEAM_DOMAIN?: string;
  /** The Application Audience (AUD) tag of the Access application that covers /admin. */
  ACCESS_AUD?: string;
}

export const X_POSTS_KEY = "x-posts";
export const X_IMAGE_PATH = "/api/x-image/";
export const imageKey = (id: string) => `x-image:${id}`;
