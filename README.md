# Tanks of Epoch

Tanks of Epoch is the active teacher demonstration for Week 17.

## Start Monday

1. Pull the latest `main` branch.
2. Open `Epoch-Core-Patrol` as your folder in VS Code.
3. Open `START-HERE.html`, then choose **Play the game**, or preview `game/index.html`.
4. Edit `game/pack.js` for the daily lesson. Graphics support and the image library are included. Type your own `const GAME_ART` block above `registerStudentPack` on Monday; it has deliberately not been filled in.

Move with WASD or arrows. Interact with E/Enter. In the shooter, hold F to fire, use I/J/K/L to aim, R to retry, and Escape to return home. Recover the repair core, clear both turrets, and reach the gold exit.

The Week 17 artwork entries customize your home, not the shooter arena.

## Full asset catalog

Version 1.1.1 includes the complete [Week 17 teacher materials](Epoch-Core-Patrol/teacher-materials/Week-17/README.md), with three files per weekday and Friday test preparation.

Open `Epoch-Core-Patrol/game/asset-library.html` to browse 100 new 32 × 32 PNG assets: 50 floors, 25 walls, and five each for NPCs, portals, exits, save points, and optional review points. Filter by theme, preview your home, and type the displayed `GAME_ART` block into `game/pack.js`. The catalog works offline and does not modify your files. Existing 18 lesson images remain available.

The game only requests artwork referenced by a rendered role. It does not load the catalog or scan the assets folder. Missing artwork settings retain the original shapes; the player stays a square. The catalog itself loads preview images only when you open it separately. No service worker precaches the library.

## RPG backup

`Epoch-Production-r002` is the unchanged RPG version, including your Oracle dialogue and RPG rules. To revisit it, open `Epoch-Production-r002/START-HERE.html`. A separate dated ZIP backup is also saved in the teacher project's Google Drive folder **RPG - Saved for Later**.

No student project files are included or changed by this update.

The folder remains named Epoch-Core-Patrol so the Week 17 directions keep working. Core Patrol in those materials refers to Tanks of Epoch.
