import { useEffect, useState } from "react";
import type { ChatStatus } from "@/content/chat-knowledge";
import { call, type Message } from "@/lib/admin-call";

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Shows what the chatbot is missing, and copies the website's current content to it. */
const ChatSync = () => {
  const [status, setStatus] = useState<ChatStatus>();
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

  const load = async () => setStatus(await call<ChatStatus>("chat-sync"));

  const sync = () => run(async () => {
    setStatus(await call<ChatStatus>("chat-sync", { method: "POST" }));
    return { text: "Synced. The chatbot uses the new content within about two minutes." };
  });

  useEffect(() => { run(load); }, []);

  return (
    <div className="sync">
      <h2>Chatbot</h2>
      <p>
        Sync copies your articles, projects, games, experience, links and facts from this website to the chatbot, and
        checks YouTube and Substack for new posts. If you just changed the website, wait until the change is live first.
      </p>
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
          {status.syncedAt && !status.changes.length && !message && <p className="msg">The chatbot is up to date.</p>}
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
