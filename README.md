# Cherveny Festivus Party sign-ups

Static site (GitHub Pages) with three sign-up sheets on a poster backdrop:
Feats of Strength, Airing of Gratitude, Mead-Speed-Suck Team Event.

## One-time setup: Google Form (3 min)
1. Create a Google Form with these questions:
   - **Name** (short answer, required)
   - **Category** (dropdown, required) with exactly these options:
     `Feats of Strength`, `Airing of Gratitude`, `Mead-Speed-Suck Team Event`
   - **Details** (short answer, optional: your feat, who you're thanking, or team name)
2. Form settings: turn OFF "Limit to 1 response" and any sign-in requirement, so guests need no Google account.
3. Responses tab > Link to Sheets. In the Sheet: File > Share > Publish to web > pick the responses tab, format **CSV**, Publish. Copy the URL.
4. Get the form link: Send > link icon. Paste it as `formUrl` in `config.js`.
5. Get the Category entry id: form menu (three dots) > "Get pre-filled link", pick any Category, Get link. In the URL find `entry.NNNNNNN=...`. Put `entry.NNNNNNN` in `categoryEntry`.
6. Put the published CSV URL in `csvUrl`.

Column order in the sheet must be: Timestamp, Name, Category, Details.

## Publish
Push to a public repo, Settings > Pages > Deploy from branch `main` / root.
The URL is `https://<username>.github.io/<repo>/`. Put that in the Partiful invite.
