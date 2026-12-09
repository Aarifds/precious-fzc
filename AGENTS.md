<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project structure

- Framework is TanStack Start, not Next.js (Lovable cannot run Next.js). Never add `next/*` imports, `"use client"`, `app/` or `pages/` folders.
- Components are `.jsx` files, one folder per component: `src/components/<group>/<Name>/<Name>.jsx`, with `<Name>.css` beside it when the component has styles of its own. Why: the owner wants JSX components with separate CSS files. Groups: `layout`, `common`, `home` (home page sections), `pages` (one component per page), `cookies`.
- Route files in `src/routes/` stay thin `.tsx`: they set `head()`, read URL params/search and render a page component from `src/components/pages`. Why: the router requires them there; page markup lives with the components.
- Styling is plain CSS with `pgt-` class names, no Tailwind classes in components. Styles shared by several pages live in `src/styles/*.css`. Why: the site was written in plain CSS and Tailwind's reset is switched off in `src/styles.css`.
- Every CSS file is registered with an `@import` in `src/styles.css`; components do not import CSS themselves. Why: this puts all styles in the page head so server-rendered pages never flash unstyled.
- Site content (categories, industries, images, page titles) lives in `src/data/*.js`; shared state lives in `src/context/`.
- In-app links use `<PageLink page="...">` (`src/components/common/PageLink`), with page names mapped to URLs in `src/lib/pages.js`. Why: one place to change a URL.
- `tsconfig.json` has `allowJs` on and `checkJs` off so `.tsx` routes can import `.jsx` components and the `@/` alias works in JS files.
