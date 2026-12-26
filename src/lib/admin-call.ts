export type Message = { text: string; bad?: boolean };

const EXPIRED = "Couldn't reach the site. Reload this page to sign in again, then retry.";

/** Calls the admin page's API, and throws an error with a message to show if it fails. */
export const call = async <T,>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`/admin/api/${path}`, init).catch(() => null);
  if (!response?.headers.get("content-type")?.includes("json")) throw new Error(EXPIRED);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error);
  return body;
};
