# M.Tech AIML Study Hub

Static study site: lessons with audio, animated explainers, story films, notes, practice tests and assignment coaches.

- The page (`index.html`, `coach.js`, `films.js`, `config.js`) deploys on Vercel.
- Audio and video (`media/`, ~300 MB) are served from a Vercel Blob store, because Vercel Hobby caps a deployment's static files at 100 MB. `media/` and `tools/` are excluded from the deployment by `.vercelignore`.

## One-time setup

1. **Vercel project**: import this repo (Framework preset: *Other*, no build command, output directory `.`).
2. **Blob store**: Vercel dashboard → Storage → Create → Blob → connect it to this project. Copy its `BLOB_READ_WRITE_TOKEN` (Storage → your store → `.env.local` tab).
3. **Upload media** (from your computer, in this repo):
   ```bash
   cd tools && npm install
   BLOB_READ_WRITE_TOKEN=paste_token_here node upload-media.mjs
   cd .. && git add config.js && git commit -m "Set media URL" && git push
   ```
   The script skips files that are already uploaded, so re-running it after new lessons only sends the new files.
4. **Domain**: Vercel project → Settings → Domains → add `aiml.sarang.ai`, then add the CNAME record Vercel shows in your DNS for sarang.ai.

## Limits (Vercel Hobby, free)

Blob: 1 GB storage, 10 GB data transfer per month. If exceeded, media is paused until the window resets; you are not charged.
