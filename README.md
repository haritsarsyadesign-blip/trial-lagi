# Coaching Masterclass — Dynamic Talking Head V5

Source 33.506 s, output 1080 × 1920 at 30 FPS, H.264/AAC. Original presenter audio retained. Four supplied SFX are reused at restrained levels. No BGM added because none was supplied. No progress bars, top strips or scene labels.

## GitHub Actions
1. Extract ZIP. In the repository root upload `src`, `public`, `scripts`, `package.json`, and `.github/workflows/render.yml` (not the parent ZIP or a parent folder). Include hidden `.github` folder. Easiest: GitHub Desktop > add local repository > publish, or use git CLI.
2. GitHub Settings > Actions > General: allow actions. Commit files to the default branch. The workflow runs on push; or Actions > Render Masterclass V5 > Run workflow. When finished, open the run and download the Masterclass-V5-MP4 artifact.
3. If the workflow is absent, verify the file is literally `.github/workflows/render.yml` in the repository default branch. If using the web UI, create the workflow file separately with Add file > Create new file and type that entire path.

## Local alternative
Install Node.js 22. Open terminal in this folder: `npm install`, then `npm run render`. Output: `out/masterclass.mp4`. `npm run studio` for preview.

## Runway asset
Runway generated a 2x2 image sheet (task 22dd3470-b5cd-4836-9e01-ed127dfc72bb). Save the completed image from the Runway viewer as `public/runway-sheet.png` before running the render. The pre-render script detects it automatically. Without it, the project uses four distinct contextual vector illustrations. The image could not be retrieved from the sandbox (DNS/network restriction); it is not bundled.

## Timing / limitations
Descript provided real phrase-level SRT time boundaries; subdivisions inside those cues are estimates, not word-level forced alignment. Presenter name spelling uses supplied script (Eric Edmonds); Descript transcribed Eric Edmeades. No segmentation matte was obtained, so overlays are confined to safe side/torso foreground and not falsely described as behind-person occlusion. Actual Remotion rendering and visual/audio QC could not be performed here: npm registry lookup failed with EAI_AGAIN. Source syntax was checked with TypeScript's parser; the workflow was structurally inspected, not executed on GitHub. Final render may require additional adjustment.
