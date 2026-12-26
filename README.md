# debojitbanik.com

Debojit Banik's personal website: projects, games, experience and writing.

## Run it on your computer

You need Node.js and npm ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)).

```sh
git clone https://github.com/Debojit-Space/personal-portfoli-o.git
cd personal-portfoli-o
npm install
npm run dev
```

`npm run build` makes the production version in `dist`. `npm run dev` doesn't run the code in `functions/`, so the YouTube, Substack and X rows show their saved lists there.

## Where to change things

| To change | Edit |
|---|---|
| Title, introduction and first-screen photo | `src/pages/Index.tsx` |
| Projects | `src/content/projects.ts` |
| Games | `src/content/games.ts` |
| Work experience and skills | `src/components/ExperienceSection.tsx` |
| Resume PDF | `src/content/resume/` |
| Extra facts the chatbot knows about you | `src/content/chatbot-facts.md` |
| Articles | Add a Markdown file in a folder of `src/content/`, then an entry in `src/content/articles.ts` |
| Links to X, LinkedIn, YouTube, Substack and Instagram, and the email address | `src/content/social.ts` |
| Other contact details | `src/components/ContactSection.tsx` |
| Colors, type and spacing | `src/site.css`, following the rules in [DESIGN.md](DESIGN.md) |

When you add a page or an article, add its address to `public/sitemap.xml` too.

## Deployment

The site runs on Cloudflare Pages, which is connected to this repository. A push to `main` updates the live site. A push to any other branch creates a separate preview address.

## Built with

Vite, React, TypeScript, Tailwind CSS, shadcn/ui and Cloudflare Pages Functions.

## YouTube, Substack and X rows

The homepage asks `/api/latest` (a Cloudflare Pages Function in `functions/`) for the newest posts.

- **YouTube and Substack** come from their public feeds, checked at most every half hour.
- **X** posts are chosen on the admin page at `/admin`.

If something can't be loaded, the lists in `src/content/latest.ts` and `src/content/x-posts.ts` show instead.

## Chatbot

The [chatbot](https://github.com/Debojit-Space/PortfolioChatApp) reads `/api/chat-knowledge`. After a change to articles, projects, games, experience, links or facts is live, open `/admin` and press **Sync chatbot**. The page lists what the chatbot doesn't have yet, and says if the chatbot is using its backup file because it couldn't read this website.

Each build collects that content into `/chat-knowledge.json` (`scripts/chat-knowledge.ts`), and Sync saves a copy in the `SITE_KV` storage. New YouTube, Substack and X posts reach the chatbot without a sync. Everything the chatbot knows is public.

### Settings the admin page needs

The page stays closed until all of these are set in Cloudflare.

1. A KV namespace, bound to the Pages project as `SITE_KV`.
2. A self-hosted Cloudflare Access application for the path `admin` on the site's domain, with a policy that allows only the owner's email address.
3. Two variables on the Pages project: `ACCESS_TEAM_DOMAIN` (such as `https://example.cloudflareaccess.com`) and `ACCESS_AUD` (the application's Audience tag).

Deploy again after changing them. To test on a branch address, add its hostname to the Access application and set the same binding and variables for the preview environment.
