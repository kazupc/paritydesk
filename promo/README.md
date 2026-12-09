# paritydesk promo video

The source of the 35-second promo video, written with
[Remotion](https://www.remotion.dev). It is a separate Node project: the
paritydesk binary, its build and its release do not use anything in this
folder (`go.mod` here only keeps the folder out of `go build ./...`).

Nothing in the video is a screen recording. The terminal and the app
window are drawn in code, every name in it is invented, and the window is
an abstract sketch, not a copy of the Claude desktop app.

## Commands

Needs Node 22 and ffmpeg. Run these in `promo/`:

```
npm install
npm run studio     # preview and scrub in the browser
npm test           # timeline, copy and font checks
npm run render     # out/paritydesk-promo.mp4 (1920x1080, 60 fps, H.264)
npm run gif        # out/paritydesk-promo-short.gif (960 px, 15 fps, 14 s)
npm run poster     # out/poster.png
npm run frames     # out/frames: one frame per scene, full size and 960 px
npm run verify     # check the rendered files against the numbers above
```

The first render downloads the headless Chrome that Remotion draws with.
`out/` is not committed.

The GIF at the top of the repository's README is a copy of the rendered
one. After `npm run gif`, update it with:

```
cp out/paritydesk-promo-short.gif ../docs/assets/paritydesk-promo.gif
```

## Changing the words

All copy, colours and scene lengths are in `src/config.ts`.

The terminal shows paritydesk's real output. `src/copy.test.ts` compares
those lines with `internal/i18n/catalog.go` and the install lines with the
top-level README, so `npm test` fails when the wording there changes.
Only the counts are made up. The terminal stops at the answered question:
the real command prints progress lines after it, so "Switched from work
to personal." is shown as a caption, not as the next terminal line. Cut
lines from the end if you need it shorter; do not drop or reword a line
in the middle.

Say only what the top-level README says, and keep the end card's
"Experimental" and "Unofficial. Not affiliated with Anthropic." note.

## Music

The video works without sound, and with it:

```
npm run music      # writes public/bgm.mp3
npm run render
```

`scripts/music.mjs` synthesises the whole track (120 BPM, 35 s) and the
sound effects from sine waves and noise, so it is original to this
repository and needs no licence. The effects (key clicks, the chip flip,
the check marks) are placed on the video's frames: when you change a
scene's timing, change the frame numbers in that script too.

`npm run render` uses `public/bgm.mp3` when it exists; without it the MP4
has no audio stream. To use your own track instead, put it at that path.
Cuts sit on a half-second grid, which suits a track around 120 BPM. Use
only music you have the right to publish. `public/bgm.mp3` is generated
or yours, and is not committed.

## GIF size

`npm run gif` fails when the GIF is over 10 MB. If that happens, lower the
frame rate first and the width second:

```
PROMO_GIF_FPS=12 npm run gif
PROMO_GIF_WIDTH=800 npm run gif
```

## Licences

- **Remotion** is free for individuals and for organisations of up to
  three people; larger companies need a company licence. Read
  <https://www.remotion.dev/docs/license> before you render this as part
  of a company's work.
- **Fonts**: Inter and JetBrains Mono, both under the SIL Open Font
  License 1.1. The licence texts are next to the files in `public/fonts`.
