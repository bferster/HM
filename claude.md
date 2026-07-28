# CLAUDE.md - Flash AS2 to HTML5/JS Migration Guidelines

## Project Overview
Migrating a 72-lesson middle school math education app from Adobe Flash (ActionScript 2.0) to modern web technologies (Vanilla JavaScript ES6+ classes with jQuery/jQuery UI).

## Primary Build, Test & Preview Commands
- **Local Dev Server:** `npx serve .` (or Python: `python -m http.server 8000`)
- **Linting:** `npx eslint .` (if ESLint is configured)
- **Preview Lesson:** Open `index.html?lesson=6` in browser

## File & Folder Architecture
- `app.js` — **Core Application Shell:** Contains shared global functions, base classes, UI managers, and database stubs.
- `lesson6.js` — **Lesson Logic:** Specific logic for Lesson 6 using ES6 classes. (Future lessons follow `lesson[#].js` pattern).
- `Flash/L2/AS/` — **Legacy Source:** Contains original ActionScript files (`Main.as`, utility scripts). Reference for business logic and flow. 
- This initial lesson is in Lesson2, but other lessons will be in Lesson# folders, (i.e.  Lesson1 - Lesson72)
- `L#/` — **Legacy Assets:** Raw `.fla` and `.swf` files and subfolders.
- `assets/` — Extracted HTML5 media assets (images, audio, exported SVG/PNG animations).

## Tech Stack & Dependencies
- **Core Logic:** Vanilla JavaScript (ES6+ Classes)
- **UI & Interactions:** jQuery and jQuery UI (for drag-and-drop, sliders, modals, DOM manipulation)
- **Asset Extraction:** Swivel / SWF Extract tools (for pulling raw vectors, audio, and visual assets out of `.swf`/`.fla` files)

## Coding Standards & Architectural Rules
1. **JavaScript Paradigm:** 
   - Mandatory ES6+ class syntax (`class Lesson6 extends BaseLesson { ... }`).
   - Do **NOT** use heavy frontend frameworks (React, Vue, Angular).
2. **Flash Look & Feel:**
   - Preserve the original ActionScript dimensions, stage colors, typography, frame timings, and layout strictly.
   - Replicate AS2 timeline transitions and animations using CSS transitions/animations or jQuery animation routines.
3. **Common vs. Lesson Code:**
   - Put reusable math utilities, score tracking, common canvas/DOM helpers, and navigation in `app.js`.
   - Keep lesson-specific questions, step flows, and local state strictly in `lesson[#].js`.
   - put all final working code in SOURCE folder.
   - pur intermediate steps in a WORK folder.
4. **Database Interaction:**
   - Stub out all remote database calls in `app.js` using `Promise` wrappers and mock latency (`setTimeout`).
5. **AS2 Migration Reference Rules:**
   - Translate AS2 `attachMovie` / `duplicateMovieClip` to dynamic DOM generation or Canvas rendering.
   - Translate AS2 global event handlers (`onEnterFrame`, `onRelease`) to standard event listeners or `requestAnimationFrame` loops.
6. **AS2 to HTML5 Conversion Rules:**
   - **Timelines to Frames:** AS2 `onEnterFrame` loops should be converted to CSS animations, `requestAnimationFrame`, or `setInterval` loops in JS, depending on the effect (e.g., object movement, visual effects).
   - **Buttons & MovieClips:** AS2 movie clips with embedded MCs should be recreated as nested HTML divs, and AS2 button events (`onRelease`) should be converted to standard DOM event listeners.
   - **State Management:** AS2 timeline-based logic (e.g., `frame_1`, `frame_2`) should be translated to explicit state machines or step functions in JS, using data structures or configuration objects to manage the flow.
   **Flash animations and movies**
   - Convert all flash movies and animations to HTML compatible .mp4 movies.	

## Workflows & Task Execution
- When migrating a new lesson, read `AS/Main.as` and associated AS2 files to map state logic before writing JS code.
- Ensure all extracted media assets are referenced cleanly via relative paths within `assets/lesson[#]/`.