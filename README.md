# Welcome to my personal webpage

## Project info

Describes about my work & projects

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

## YouTube, Substack and X rows

The homepage asks `/api/latest` (a Cloudflare Pages Function in `functions/`) for the newest posts.

- **YouTube and Substack** come from their public feeds, checked at most every half hour.
- **X** posts are chosen on the admin page at `/admin`.

If something can't be loaded, the lists in `src/content/latest.ts` and `src/content/x-posts.ts` show instead.

### Settings the admin page needs

The page stays closed until all of these are set in Cloudflare.

1. A KV namespace, bound to the Pages project as `SITE_KV`.
2. A self-hosted Cloudflare Access application for the path `admin` on the site's domain, with a policy that allows only the owner's email address.
3. Two variables on the Pages project: `ACCESS_TEAM_DOMAIN` (such as `https://example.cloudflareaccess.com`) and `ACCESS_AUD` (the application's Audience tag).

Deploy again after changing them. To test on a branch address, add its hostname to the Access application and set the same binding and variables for the preview environment.
