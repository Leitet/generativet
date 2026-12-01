# Generativet

Webbplatsen för podcasten Generativet. Avsnitten hämtas från det publika RSS-flödet och byggs om automatiskt. Övrig text som kan ändras mellan avsnitten ligger i JSON-filer i repot.

## Köra lokalt

```bash
npm install
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000).

`npm run build` hämtar flödet och genererar en sida per avsnitt. `npm run lint` kör Next.js lint.

## Avsnitt från RSS

Källan är `https://anchor.fm/s/d7cf21a0/podcast/rss`, inställd i `src/content/site.json`.

Varje avsnitt får titel, nummer (ur titeln, till exempel `#125`), datum, längd, beskrivning, omslag och ljudfil. Numret blir adressen: `/avsnitt/125`. Specialavsnittet utan nummer ligger på `/avsnitt/special`.

Flödet cachas med ISR, `revalidateSeconds` i `src/content/site.json` (3600 sekunder, alltså en timme). Ett nytt avsnitt dyker upp utan kodändring, senast en timme efter att det finns i flödet. Startsidan spelar ljudfilen från flödet. På Spotify ligger avsnitten som video, men flödet innehåller bara `audio/mpeg` och ingen Spotify-episod-id, så videon nås via länken till avsnittet och via inbäddningen av hela podden.

## Så uppdaterar en bot innehållet

Rör inte DNS eller Vercel-inställningar. En merge till `main` publicerar sajten. Ändra bara textfiler och öppna en PR.

### `src/content/editorial.json`

Det här är filen för sådant som ändras ofta. Startsidan läser den och ritar tre grupper:

| Fält | Rubrik på sajten |
| --- | --- |
| `sinceLast` | Sedan sist |
| `upcoming` | På gång |
| `highlights` | Höjdpunkter |

Varje post:

```json
{
  "title": "Kort rubrik, valfri",
  "text": "Brödtexten som ska synas.",
  "href": "/avsnitt/125",
  "date": "2026-11-28",
  "placeholder": false
}
```

- `text` krävs. Utan text hoppas posten över.
- `href` är valfri. Antingen en intern sökväg (`/avsnitt/125`) eller `http://` / `https://`. Annat ignoreras.
- `date` är valfri och visas som den är.
- `placeholder: true` ritar en synlig märkning, **Platshållare**. Sätt `false`, eller ta bort fältet, när texten är riktig.
- En tom lista ritas inte alls. Ta bort platshållarposten i stället för att lämna en tom text.
- Hitta inte på lyssnarsiffror, citat eller biografier här.

### `src/content/hosts.json`

Presentationer av dem som hörs i podden. Anders Bjarby, Fredrik Ahlgren och Johan Leitet är kopierade ordagrant från den tidigare föreläsningssidan. Ändra inte de styckena om inte den texten faktiskt ska bytas ut mot något som redan är publicerat.

Johan Falk är en platshållare. Det finns ingen längre presentation på den gamla sajten, bara namnet i flödet. Mira är citat och kapitel ur avsnittsbeskrivningar. Lägg inte till påståenden som inte står på den tidigare sajten eller i ett avsnitt. Är något osäkert: skriv det, sätt `placeholder` till `true`, och nämn källan i `source`.

`lecture: true` gör att personen också ritas på `/forelasningar`.

### `src/content/lectures.ts`

Övrig text på föreläsningssidan: ingress, referenser, omdömen och bokning. Omdömena ska vara de som redan publicerats, med samma ordalydelse. Nya citat läggs bara in om de finns på riktigt, och då med den avsändare som faktiskt står där. Saknas avsändare, lämna `attribution` borta.

### `src/content/site.json`

Namn, kanonisk adress (`https://www.generativet.se`), RSS-adress, timmar mellan uppdateringar, Spotify-id och länkarna till Spotify, Discord, shopen, Stormblad och flödet. `discordBlurb` och `podcastLines` kommer från den tidigare sajten.

## Sidor

- `/` senaste avsnittet, Mira, redaktionellt innehåll, arkiv med sök och år, presentationer
- `/avsnitt` hela arkivet
- `/avsnitt/[slug]` shownotes, spelare och länkar
- `/podcast` och `/forelasningar` behåller sina adresser

Apex-domänen `generativet.se` pekar redan om till `www` utanför den här koden. Lägg inte in en egen domänredirect.

## Form

Mörk bakgrund `#0e1115`, teal `#4790a1` `#52a9bb` `#60c2d9` `#6bd2ec` `#72dbf3`, accenter `#3cb371` och `#ff6347`. Inter för text, Menlo för nummer, datum och övriga terminaldetaljer. Logotyp, gif, team-bild och og-bild ligger kvar i `public/`.
