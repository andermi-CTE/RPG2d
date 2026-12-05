# Tanks of Epoch

## 1.1.1 — 2026-12-05

- Aligned the complete Week 17 teacher materials with the full asset catalog, from Monday installation through Friday preparation for the December 17 test.
- Added a teacher-only Week 17 PDF snapshot: five daily folders, each with slides, detailed Student Instructions, and a two-question multiple-choice exit ticket.
- Updated Thursday review and Friday test preparation in the existing teacher Google Drive files. Kept native exit-ticket Docs in Drive.
- Checked rendered layouts and verified all 15 snapshot PDFs. Game code, student files, and the RPG backup remain unchanged.

## 1.1.0 — 2026-12-05

- Added 100 original 32 × 32 PNG assets: 50 floors, 25 walls, and five each for NPCs, portals, exits, save points, and review points.
- Added an offline HTML catalog with theme/search filters, repeating tile previews, a combined home preview, and exact GAME_ART code for selected assets.
- Kept the original 18 example images and the square player. Left pack.js unchanged for the teacher's live coding demonstration.
- Removed eager image requests from renderer configuration; selected artwork loads when rendered and is cached.
- Preserved the RPG archive and all student files.

Validation: Chromium browser request capture observed zero image requests with no GAME_ART, one with floor only, and seven with all seven roles selected. Returning from combat did not request the images again. Catalog filtering, code generation, reset, offline file access, and mobile width checks passed. Save, portal, firing, and return-home checks passed. All 100 new images have unique contents and measure 32 × 32. This validates the standalone teacher game; shared-overworld deployment was not exercised.

The new PNGs total 23,985 bytes. Opening the catalog separately loads its previews; the game does not load the catalog.
