# EdTech learning journeys: source and scope

Source: user-supplied Figma file `DudZzOyl8K2Te0uqlP0fOs` (Trùm Chinese UI Design). Reviewed 3 December 2026.

The supplied node `2540:15556` is the Mascot Design page. Learning screens were read from Homescreen/lesson, Flashcard, HSK Practice and AI Features in the same file. These additions describe Speak Chinese only; they do not imply the same flows exist in Sensei.

## Evidence

| Journey | Source nodes | Observed content |
| --- | --- | --- |
| Lessons | `40000484:33402`, `40000420:10733`, `40000611:17696` | Course path, continue learning, vocabulary/grammar, lesson exercises, lesson complete and streak |
| Flashcards | `994:8508`, `1146:3642`, `1176:8259`, `1148:8015`, `1176:8500`, `1176:8552`, `1105:6867` | Decks, word selection, front/back, meaning/examples, Học sau / Đã thuộc, learned/still-learning summary |
| HSK | `745:4280`, `528:7191`, `528:5404`, `773:5267`, `854:4915`, `1489:12091` | Level selection, listening/reading/writing, test list, test structure/duration, completion and detailed results |
| AI speaking | `40001318:5658`, `40001308:5968`, `40001308:6138`, `40001348:4893`, `40001318:5290` | Course path/free talk, topics/goals, voice chat/live call, hints, completion, vocabulary/grammar/improvement feedback |

Flashcard prototype actions explicitly connect setup to front, front to back and learned/still-learning states. HSK prototype actions connect home to level selection/test list, test list to detail, and detail to the listening transition. Other diagram edges summarize the observed screen sequence; they are not a claim that every prototype link is wired or tested.

## Persona boundary

The visible User persona section contains **task-based learning profiles inferred from the screens**, not research-validated people. No interviews, demographics, names, occupations, quotations, survey sample, pain points or outcomes have been fabricated. The three groups restate visible learning functions: beginner lessons, HSK preparation and AI conversation. Placeholder scores and completion numbers in Figma are excluded.

## Visual reference lock

Use the portfolio's approved section markers and typography. Adapt the existing Affina persona's small illustration, lightly rotated pastel FigJam notes and folded corner. Reference the real Figma screens for all workflow content. Use editable HTML/CSS diagrams with a flashcard decision branch, responsive vertical connectors and keyboard-accessible flow tabs. Do not change the existing screenshots or other project content.

## UI Showcase gallery

Six original Speak Chinese screens were exported at 2× (750 × 1624 PNG) without recompression or redrawing: `1176:8259`, `1148:8015`, `40001348:4893`, `773:5267`, `854:4915`, `40000611:17696`. The gallery uses three columns on desktop and a horizontal scroll with snap points on mobile. Image zoom preserves access to the original export.

Chart refinement: the decision node now uses a contained SVG diamond instead of a rotated CSS box, so text and connector positions use the actual visible bounds. Branch captions sit inside equal-height nodes, with the merge aligned to their centres.

## Two-app layout, 4 December 2026

User requested only Speak Chinese and Goi. BaoBao was explicitly cancelled and Sensei was replaced. Header app links and the legacy MDX copy now match that scope. Goi App Store ID `6753915719` was verified against Apple's listing.

Layout follows the user's supplied portfolio reference: Speak Chinese banner → six phone mockups → Goi banner → six phone mockups. Original artwork is framed as a phone without covering or recolouring the source screen.

Goi source: user-supplied file `P8wjZZ0w1LipsKd7jb5lD6`. Six 2× exports: `4:1736` (learn), `4:6156` (meaning), `10:3258` (dictionary), `41:8602` (review), `381:5546` (AI quiz), `392:5298` (AI speaking). Each is 750 × 1624. The supplied file's draft UI includes Chinese/HSK content; source text was preserved rather than invented or translated. Empty writing/matching frames were excluded.

Banner source `756:6564` was exported at 3200 × 1563 and carries only the user-supplied Goi name and the supplied file title, Japanese Vocabulary Kanji. Promotional banner `519:8162` uses the same original file. Old Sensei art was replaced in the promotional area as well.

Latest layout revision: the user temporarily removed the two interleaved UI Showcase banners. Both apps now use three vertically separated feature groups, with paired phones staggered in height and the image groups alternating left/right against a small feature heading. Mobile keeps the groups in normal vertical reading order without a horizontal carousel. All 12 original screen exports remain available to zoom. The outer content width still follows Affina's responsive gutters and 1320px maximum.
