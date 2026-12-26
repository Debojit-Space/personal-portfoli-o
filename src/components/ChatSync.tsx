import { useEffect, useState } from "react";
import type { ChatStatus } from "@/content/chat-knowledge";
import { call, type Message } from "@/lib/admin-call";

/** What the chatbot says about the copy it uses. */
type Source = { source: "website"; syncedAt: string | null } | { source: "backup"; savedAt: string };

/** Asks the chatbot itself which copy it uses. Returns null if it doesn't answer. */
const askChatbot = async (): Promise<Source | null> => {
  try {
    const response = await fetch("https://chat.debojitbanik.com/api/status", { signal: AbortSignal.timeout(8000) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
};

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const SourceNote = ({ source }: { source: Source | null }) => {
  if (!source) return <p className="msg bad">Couldn't ask the chatbot which copy it is using.</p>;
  if (source.source === "backup") {
    return (
      <p className="msg bad">
        The chatbot is using its backup file, saved {when(source.savedAt)}, because it couldn't read this website.
        Newer changes are missing from its answers. Check again in a few minutes.
      </p>
    );
  }
  return (
    <p className="msg">
      {source.syncedAt ? `The chatbot is using your synced content from ${when(source.syncedAt)}.` : "The chatbot is using the live website's content."}
    </p>
  );
};

/** Shows what the chatbot is missing, and copies the website's current content to it. */
const ChatSync = () => {
  const [status, setStatus] = useState<ChatStatus>();
  const [source, setSource] = useState<Source | null>();
  const [busy, setBusy] = useState(true);
  const [message, setMessage] = useState<Message>();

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

  const load = async () => {
    const asked = askChatbot().then(setSource);
    setStatus(await call<ChatStatus>("chat-sync"));
    await asked;
  };

  const sync = () => run(async () => {
    setStatus(await call<ChatStatus>("chat-sync", { method: "POST" }));
    // A new sync takes a while to reach the chatbot, so only mention a problem.
    const asked = await askChatbot();
    setSource(asked?.source === "website" ? undefined : asked);
    return {
      text: asked?.source === "backup"
        ? "Synced. The chatbot will use the new content once it can read this website again."
        : "Synced. The chatbot uses the new content within about two minutes.",
    };
  });

  useEffect(() => { run(load); }, []);

  return (
    <div className="sync">
      <h2>Chatbot</h2>
      <p>
        Sync copies your articles, projects, games, experience, links and facts from this website to the chatbot, and
        checks YouTube and Substack for new posts. If you just changed the website, wait until the change is live first.
      </p>
      {source !== undefined && <SourceNote source={source} />}
      {status && (
        <>
          <p className="hint">
            {status.syncedAt
              ? `Last synced ${when(status.syncedAt)}: ${count(status.articles, "article")}, ${count(status.projects, "project")} and ${count(status.games, "game")}.`
              : "Not synced yet. Until the first sync, the chatbot follows the live website."}
          </p>
          {status.changes.length > 0 && (
            <>
              <p className="msg">Not in the chatbot yet:</p>
              <ul className="new">{status.changes.map((change) => <li key={change}>{change}</li>)}</ul>
            </>
          )}
          {status.syncedAt && !status.changes.length && !message && <p>Nothing new to sync.</p>}
        </>
      )}
      <div className="row">
        <button type="button" className="btn full" disabled={busy} onClick={sync}>Sync chatbot</button>
        <button type="button" className="btn" disabled={busy} onClick={() => run(load)}>Check for changes</button>
      </div>
      <p className={message?.bad ? "msg bad" : "msg"} role="status">{busy ? "Working…" : message?.text}</p>
    </div>
  );
};

export default ChatSync;
