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

## Project rules
- Lesson content, letters and makharij live as typed data in `src/lib/makharij.ts` and `src/lib/lessons.ts`; pages render from that data so content edits never touch components.
- End-of-lesson questions live on the typed lesson data; the shared quiz resets by lesson ID and scores only the first answer per question so navigation and repeated taps cannot carry or inflate results.
- Quranic verses are stored as word-level segments; highlight whole words only, because splitting inside an Arabic word breaks letter joining.
- Textbook diagrams are Lovable Assets pointers in `src/assets/book/`, resolved by key through `src/lib/book-images.ts`.
- Extracted letter recordings use asset pointer filenames matching letter IDs, so the existing media resolver associates uploads without changing lesson content.
- Lesson audio shares one playback owner per lesson and resolves isolated letter references without splitting Arabic words or verses, so recordings cannot overlap or continue after lesson navigation.
- Randomized quiz/game content is generated after hydration (in effects) so server and client markup match.
- The AI tutor (`/tutor`) builds its instructions from the textbook data in `src/lib/tutor.ts` and returns strict JSON validated there, so its answers stay within the unit and render as structured cards; students' notes are kept in the browser only (no accounts).
- Licensing, attribution, AI disclosure and audio-source facts live in `src/lib/license.ts`; the /license page and footer render from it so legal copy stays consistent.
- The home page uses two separate cover assets: the text-free artwork (`src/assets/makharij-bg.jpg.asset.json`) as the hero background, and the titled poster (`src/assets/makharij-cover.jpg.asset.json`) for the social-share preview, so the page never shows two titles and the shared link still shows the titled cover.
