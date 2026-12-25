import { useQuery } from "@tanstack/react-query";
import { substackPosts, videos } from "@/content/latest";
import type { Latest } from "@/content/post-types";
import { defaultXPosts, SHOWN, sortXPosts } from "@/content/x-posts";

const fetchLatest = async (): Promise<Latest> => {
  const response = await fetch("/api/latest");
  if (!response.ok || !response.headers.get("content-type")?.includes("json")) throw new Error("No latest posts");
  return response.json();
};

const withKnown = <T extends { href: string }>(latest: T[] | null | undefined, known: T[]) =>
  latest?.length ? latest.map((post) => known.find(({ href }) => href === post.href) ?? post) : known;

/** The posts for the three rows on the homepage. Starts with the built-in lists. */
export const useLatest = () => {
  const { data } = useQuery({ queryKey: ["latest"], queryFn: fetchLatest, retry: false, staleTime: 5 * 60_000 });
  return {
    videos: withKnown(data?.videos, videos),
    substackPosts: withKnown(data?.substackPosts, substackPosts),
    xPosts: sortXPosts(data?.xPosts ?? defaultXPosts).slice(0, SHOWN),
  };
};
