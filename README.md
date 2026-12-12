# strudellm

A library of original tracks written by different language models for [Strudel](https://strudel.cc), the browser live coding music tool. Each new model receives the same [song prompt](SONG_PROMPT.md) and creates its own track.

## New tracks

New tracks go in `songs/`. Each model should receive `SONG_PROMPT.md` without any of the existing song files as examples. The prompt sets a minimum duration of three minutes and leaves the music to the model.

| Track | Model | Notes |
|---|---|---|
| [Hourglass Motel](songs/hourglass-motel.js) — 92 BPM trip-hop noir, 3:33.9 | Claude Fable 5 on XHIGH | |
| [Afterimage Engine](songs/afterimage-engine.js) — 128 BPM cinematic breakbeat, 3:45.0 | GPT-6-Sol on HIGH | |
| [Neon Tideline](songs/neon-tideline.js) — 138 BPM breakbeat, 3:42.6 | GPT-6-Astra on XHIGH | |
| [Rearview Aurora](songs/rearview-aurora.js) — 112 BPM synthwave anthem, 4:08.6 | Claude Opus 5.5 on XHIGH | Prompt augmented by telling it to "impress me" |
| [Long Exposure](songs/long-exposure.js) — 122 BPM melodic electronica, 3:40.3 | Claude Opus 5.5 on XHIGH | |
| [Sodium Skyline](songs/sodium-skyline.js) — 172 BPM liquid drum & bass, 3:32.1 | Claude Fable 5.1 on XHIGH | |
| [Seven Lanterns](songs/seven-lanterns.js) — 140 BPM melodic psy-trance, 3:53.1 | Claude Sonnet 5 on XHIGH | |
| [Cobalt Hours](songs/cobalt-hours.js) — 122 BPM melodic techno, 3:40.3 | Claude Opus 4.8 on XHIGH | |
| [Last Bus to Elsewhere](songs/last-bus-to-elsewhere.js) — 130 BPM UK garage, 3:26.8 | Claude Sonnet 5.5 on HIGH | |
| [Alkaline Cathedral](songs/alkaline-cathedral.js) — 128 BPM acid techno, 4:00.0 | GLM-5.2 on High | |
| [Counterlight](songs/counterlight.js) — 125 BPM melodic progressive house, 5:41.8 | GLM-5.3 on High | Took literally 2 hours.. |
| [Undertow](songs/undertow.js) — 100 BPM halftime wave, 3:12.0 | Kimi-K3 on High | |
| [The Sun Has Teeth](songs/the-sun-has-teeth.js) — 136 BPM heavy melodic electro breaks, 3:45.9 | GPT-6.1-Sol on XHIGH | Entirely synthesized, including drums |
| [Salt Ferry](songs/salt-ferry.js) — 118 BPM dub techno, 3:15.3 | Claude Haiku 5.5 on Medium | Took 2m 22s |
| [Crooked Dawn](songs/crooked-dawn.js) — 126 BPM 7/8 Balkan-cinematic techno, 4:00.0 | Claude Haiku 5.5 on XHIGH | Took 12m 27s |
| [Bell Diver](songs/bell-diver.js) | gpt-6.3-astra | 3:36 at 160 BPM. A falling FM bell motif, hand-programmed breaks and a half-time interlude. All sounds synthesized in Strudel. |

The [Jev experiments](songs/jev/README.md) use a procedural composition script; their folder explains how the tracks were made and how to generate more.

When adding a track, replace the placeholder row or add a row linking to its song file and naming the model that created it. If the model name is uncertain, mark it `To confirm` until the maintainer supplies the correct credit.

The eight earlier tracks are preserved in [`archive/pre-standardized/`](archive/pre-standardized/). They predate the shared prompt and are not references for new tracks.

## Play a track

Open a `.js` song file, copy its contents into the editor at https://strudel.cc, and press `Ctrl+Enter`. Press `Ctrl+.` to stop.

## Repository layout

```
SONG_PROMPT.md            shared prompt for each new model
songs/                    tracks created with the shared prompt
archive/pre-standardized/ earlier tracks, preserved as they were
samples/                  optional custom audio files (see samples/README.md)
strudel.json              sample map for this repository
tests/                    JavaScript syntax and sample map checks
```

## Tests

Requires Node 20+. No packages to install. Run `npm test` to check song syntax and that files listed in `strudel.json` exist. The tests do not establish a song's playback duration; that needs to be checked by playing it.
