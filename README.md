# Shortline channel

This folder is a YouTube Shorts factory. GitHub Actions is the night shift.

Each run takes the first item in `queue.json` with `"status": "queued"`, writes a spoken track, renders a 1080×1920 mp4 with ffmpeg, and uploads it with the YouTube Data API. After a real upload the item is marked `"published"` and the commit lands back on the repo. The next scheduled run takes the next short.

Nothing here scrapes footage. The picture is type on a flat field, and the voice is synthetic. The upload tells YouTube the media is synthetic.

## One-time setup

1. Create a GitHub repo, push this folder, and turn on Actions.
2. In Google Cloud, create a project and enable **YouTube Data API v3**.
3. Configure the OAuth consent screen. Add your Google account as a test user. The scope you need is `https://www.googleapis.com/auth/youtube.upload`.
4. Create an OAuth client and add this authorized redirect URI exactly: `http://127.0.0.1:53682`
5. On your computer, from this folder:

```
YOUTUBE_CLIENT_ID=your-id YOUTUBE_CLIENT_SECRET=your-secret npm run auth
```

6. Open the printed URL, allow access, and copy the refresh token from the terminal.
7. In the GitHub repo, add Actions secrets:

- `YOUTUBE_CLIENT_ID`
- `YOUTUBE_CLIENT_SECRET`
- `YOUTUBE_REFRESH_TOKEN`

8. Run **Publish a Short** once from the Actions tab before you trust the schedule. `channel.json` ships with `"privacy": "unlisted"`. Watch the film. Change privacy to `"public"` only when you want the channel to post in the open.

You do not need ffmpeg on your computer. The workflow installs ffmpeg, fonts, and edge-tts on the runner.

## What you edit

- `channel.json` — name, handle, voice (`dry`, `warm`, `punchy`), privacy (`unlisted` or `public`).
- `queue.json` — the shorts. Each beat has `kicker`, `line` (on screen), and `say` (spoken).
- `.github/workflows/publish-short.yml` — the cron is UTC. Shortline writes it from the hour you picked. `workflow_dispatch` is always there, so you can post one by hand.

If the YouTube secrets are missing, the job renders `out/short.mp4` and leaves the queue alone, so the same short is retried next time. Videos are not committed. `out/last-run.json` is.

Keep lines short. The renderer does not wrap text. A line past about 40 characters will crowd a phone.
