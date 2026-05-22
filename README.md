
  # Portfolio website design

  This is a code bundle for Portfolio website design. The original project is available at https://www.figma.com/design/4fN0HgAcT9GBFU02fqIBe0/Portfolio-website-design.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

## Engineering diary admin

This repo now includes a Decap CMS admin at `/admin` with content stored in `content/diary`.

### Important for Vercel

`/admin` will load, but GitHub login requires an OAuth callback endpoint at `/api/auth`.
Configure that endpoint before production editing.

### Local quick start

- Run `npm run dev`
- Open `http://localhost:5173/admin/` (with trailing slash)

Compatibility note: Decap may request `/config.yml` on some hosts/redirect flows, so this repo also includes `public/config.yml` as a mirror of `public/admin/config.yml`.

Diary entries are stored as markdown in `content/diary`.


### GitHub OAuth setup (required for login)

For Vercel deployments, `/api/auth` and `/api/callback` are provided by this repo, but you must configure a GitHub OAuth App and Vercel env vars:

1. In GitHub Developer Settings, create an OAuth App.
2. Set **Authorization callback URL** to `https://dboreyko.com/api/callback` (or your preview domain callback for testing).
3. In Vercel project settings, add:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
4. Redeploy, then open `/admin/` and click **Login with GitHub**.

