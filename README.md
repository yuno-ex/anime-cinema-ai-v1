# Anime Cinema AI

A free, open-source starter for an anime and cinematic AI video creation workspace. Built with React, TypeScript and Vite; deployable to Vercel.

## What works now
- Responsive creative studio UI.
- Prompt builder with visual style, aspect ratio and target-quality settings.
- Editable multi-scene storyboard and durations.
- Scene timeline selection.
- Local video upload and browser preview.
- Copy/download a complete production prompt as a `.txt` file.

## Important limitation
This starter does **not** generate AI video by itself. The storyboard/prompt builder and local preview work without paid services. Actual AI video generation requires compute. Vercel's free static hosting does not provide a free unlimited GPU. Connect a self-hosted open-source workflow (for example, ComfyUI with a compatible video model) through a separately hosted GPU machine or computer. That machine may have electricity, hardware, bandwidth or hosting costs.

## Run locally
1. Install Node.js 20 or newer.
2. Download/clone this repository.
3. In the project folder run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub + Vercel
1. Create a new GitHub repository.
2. Upload/push all project files.
3. Sign in at https://vercel.com/ and import the GitHub repository.
4. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
5. Deploy. `vercel.json` provides SPA routing.

## AI backend integration (next step)
A real integration needs:
- A self-hosted inference service with an API contract.
- A server-side proxy/API route to keep credentials private.
- Job queue, progress polling, cancellation and storage for generated video.
- Model/license review before public deployment.

Do not place private keys in `VITE_*` variables: Vite exposes those values to browser code. Never advertise unlimited generation unless you can fund and operate the required compute.

## License
MIT. Review third-party model and asset licenses separately before commercial use.
