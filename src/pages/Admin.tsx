import { useEffect, useRef, useState, type FormEvent } from "react";
import PageLayout from "@/components/PageLayout";
import { XCard } from "@/components/PostCards";
import { SHOWN, sortXPosts, X_HANDLE, xPostTime, type XPost } from "@/content/x-posts";
import { usePageMeta } from "@/hooks/use-page-meta";

type Message = { text: string; bad?: boolean };

const EXPIRED = "Couldn't reach the site. Reload this page to sign in again, then retry.";

const call = async <T,>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`/admin/api/${path}`, init).catch(() => null);
  if (!response?.headers.get("content-type")?.includes("json")) throw new Error(EXPIRED);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error);
  return body;
};

/** Crops a picture to the 720 by 405 pixels that the cards use. */
const toCardPicture = async (file: File) => {
  const source = await createImageBitmap(file).catch(() => { throw new Error("That file isn't a picture this browser can read."); });
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 405;
  const scale = Math.max(720 / source.width, 405 / source.height);
  const [width, height] = [source.width * scale, source.height * scale];
  const paint = canvas.getContext("2d");
  paint.fillStyle = "#fff";
  paint.fillRect(0, 0, 720, 405);
  paint.drawImage(source, (720 - width) / 2, (405 - height) / 2, width, height);
  return new Promise<Blob>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
};

const Admin = () => {
  usePageMeta("Admin | Debojit Banik", "Choose the X posts on the homepage.");
  const [posts, setPosts] = useState<XPost[]>();
  const [link, setLink] = useState("");
  const [draft, setDraft] = useState<XPost>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message>();
  const picture = useRef<HTMLInputElement>(null);

  /** Runs one step at a time, and shows what went wrong if it fails. */
  const run = async (step: () => Promise<Message | void>) => {
    setBusy(true);
    setMessage(undefined);
    try {
      setMessage((await step()) || undefined);
    } catch (error) {
      setMessage({ text: error.message, bad: true });
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    run(async () => setPosts((await call<{ posts: XPost[] }>("posts")).posts));
  }, []);

  const save = async (next: XPost[]) => {
    const saved = await call<{ posts: XPost[] }>("posts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    setPosts(saved.posts);
  };

  const getPost = (event: FormEvent) => {
    event.preventDefault();
    run(async () => {
      const id = link.match(/(?:x|twitter)\.com\/\w+\/status\/(\d{15,20})/i)?.[1];
      if (!id) throw new Error("Paste the full link to one post, such as https://x.com/dkbanik/status/123…");
      if (posts.some((post) => post.id === id)) throw new Error("That post is already on your list.");
      try {
        const { text } = await call<{ text: string }>(`lookup?id=${id}`);
        setDraft({ id, text });
      } catch (error) {
        if (error.message !== "X didn't answer.") throw error;
        setDraft({ id, text: "" });
        return { text: "X didn't send the text, so type or paste it below.", bad: true };
      }
    });
  };

  const addPicture = (file?: File) => file && run(async () => {
    const { image } = await call<{ image: string }>("image", { method: "POST", body: await toCardPicture(file) });
    setDraft((current) => ({ ...current, image }));
  });

  const closeDraft = () => {
    setDraft(undefined);
    setLink("");
  };

  const add = () => run(async () => {
    await save([...posts, draft]);
    closeDraft();
    return { text: "Added. The homepage shows it within about two minutes." };
  });

  const remove = (id: string) => run(async () => {
    await save(posts.filter((post) => post.id !== id));
    return { text: "Removed from the site. The post is still on X." };
  });

  const pin = (id: string) => run(async () => {
    await save(posts.map(({ pinned, ...post }) => (post.id === id && !pinned ? { ...post, pinned: true } : post)));
    return { text: "Saved." };
  });

  return (
    <PageLayout>
      <div className="wrap page"><div className="adm">
        <h1>X posts on the homepage</h1>
        <p className="intro">The homepage shows your pinned post first, then the newest, {SHOWN} in all. YouTube and Substack update by themselves.</p>

        {posts && (
          <form className="fld" onSubmit={getPost}>
            <label htmlFor="link">Link to your post on X</label>
            <input id="link" type="url" required value={link} onChange={(e) => setLink(e.target.value)} placeholder={`https://x.com/${X_HANDLE}/status/…`} disabled={!!draft} />
            {!draft && <div className="row"><button className="btn full" disabled={busy}>Get post</button></div>}
          </form>
        )}

        {draft && (
          <>
            <div className="fld">
              <label htmlFor="text">Text</label>
              <textarea id="text" rows={6} maxLength={5000} value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} />
              <p className="hint">X may cut long posts short. Paste the rest here if some is missing.</p>
            </div>
            <div className="fld">
              <label htmlFor="picture">Picture (optional)</label>
              <input id="picture" ref={picture} type="file" accept="image/*" disabled={busy} onChange={(e) => addPicture(e.target.files[0])} />
              <p className="hint">X doesn't send pictures. Save the one from your post and choose it here. For a video, use a screenshot.</p>
            </div>
            {draft.image && (
              <div className="fld">
                <label className="chk"><input type="checkbox" checked={!!draft.video} onChange={(e) => setDraft({ ...draft, video: e.target.checked || undefined })} />The post has a video</label>
              </div>
            )}
            <ul className="see" aria-label="How it will look"><XCard {...draft} text={draft.text || "Your text"} /></ul>
            <div className="row">
              <button type="button" className="btn full" disabled={busy || !draft.text.trim()} onClick={add}>Add to site</button>
              <button type="button" className="btn" disabled={busy} onClick={closeDraft}>Cancel</button>
            </div>
          </>
        )}

        <p className={message?.bad ? "msg bad" : "msg"} role="status">{busy ? "Working…" : message?.text}</p>

        {posts && (
          <>
            <h2>Your list</h2>
            <ul className="own">
              {sortXPosts(posts).map(({ id, text, pinned }, i) => (
                <li key={id}>
                  <div>
                    <p>{text.length > 110 ? `${text.slice(0, 110)}…` : text}</p>
                    <span>{xPostTime(id)}{pinned && ", pinned"}{i >= SHOWN && ", not shown because newer posts fill the row"}</span>
                  </div>
                  <div className="row">
                    <button type="button" className="btn" disabled={busy} onClick={() => pin(id)}>{pinned ? "Unpin" : "Pin"}</button>
                    <button type="button" className="btn" disabled={busy || posts.length === 1} onClick={() => remove(id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div></div>
    </PageLayout>
  );
};

export default Admin;
