# Homepage performance implementation

Implemented December 28, 2026. Original source images and videos remain unchanged.

## Changes

- Enabled Next.js AVIF/WebP image optimization with Sharp. Existing responsive image sizes now select optimized derivatives, including the 40/56/250-pixel Jarvis placements. Group logos use dimensioned lazy images instead of eager CSS backgrounds.
- Added content-hashed WebP textures/posters and a 1280-pixel, 24 fps, audio-free H.264 hero derivative with fast-start metadata. Only `/media/` derivatives receive year-long immutable caching; HTML and original replaceable assets do not.
- The hero renders its poster immediately. Video attaches after load and idle on desktop (at least 1024 pixels), except reduced-motion, Save-Data, and reported slow connections. Playback pauses offscreen and when hidden; rejected autoplay retains the poster.
- Non-autoplay players default to no preload, reserve their aspect ratio, and load posters within 300 pixels of the viewport. The homepage demo stays downloadable only on playback.
- Chat loads on first opening and stays mounted afterward. reCAPTCHA loads near the form or on focus, independently of the form state. A token and verification readiness remain mandatory.
- Inter and Anton are self-hosted, preloaded, and use optional font display to prevent late swaps from moving the hero. If a font arrives too late, the fallback remains for that visit. Rock Salt is self-hosted and not preloaded. Unused Google font families and the external CSS import were removed.
- Added a real favicon and repeatable media generation, browser verification, and performance audit scripts.

## Measured results

Medians from three browser-cold runs per viewport. Network sizes use decimal MB/KB.

| Metric | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---:|---:|---:|---:|
| Full-scroll image transfer | 10.39 MB | 0.37 MB | 10.39 MB | 0.37 MB |
| FCP | 0.496 s | 0.336 s | 0.468 s | 0.340 s |
| LCP | 0.496 s | 0.336 s | 0.488 s | 0.340 s |
| Initial CLS | 0.221 | 0.000 | 0.114 | 0.000 |
| Observed long-task blocking | 209 ms | 0 ms | 198 ms | 0 ms |

Image transfer decreased **96.4%** on mobile and **96.4%** on desktop. Initial mobile transfer is **472 KB**, below the 2 MB target. Desktop transfers **3.11 MB** during the initial five-second observation because its deferred video starts after load; this is intentionally reported separately from mobile. The 30-second hero video fell from 13,964,735 to 2,574,348 bytes (**81.6% smaller**), with no audio stream. Its initial poster is 20,284 bytes.

All six cold runs recorded CLS 0. The homepage logo was the LCP element. All 12 final cold/warm observations completed, every full-page image decoded, and no HTTP resource errors were observed. These controlled local results meet the stated lab targets; they do not establish production field performance.

[Measurement summary](measurements.json) includes the separately measured production baseline and warm-cache medians. [Final request waterfalls](request-waterfalls.json) include request timing offsets and bytes for each final run; external query strings are omitted.

## Reproduce

From `frontend/`, install the lockfile dependencies with `npm ci`. Chrome must be installed for the Playwright scripts; they use its `chrome` channel. No browser binary is downloaded by the scripts.

```sh
npm run build
npm run start -- -p 3100
# In another terminal:
npm run perf:verify
npm run perf:audit -- http://localhost:3100/ /tmp/kdh-performance.json
```

The functional checks are restricted to localhost. Inquiry endpoints and reCAPTCHA are mocked; no real inquiries are sent. The normal public site key must be configured at build time to exercise the verification-ready form path. Screenshots are written to `/tmp/kdh-performance/`.

To regenerate media, install FFmpeg and run `npm run media:optimize`. Set `FFMPEG_PATH` if it is not on PATH. The script preserves originals and emits content-hashed files, the media manifest, Sass paths, and favicon. Commit these outputs together; do not put unversioned assets in `/public/media/`.

## Measurement method and limitations

Chrome headless, mobile 390×844 and desktop 1440×900, DPR 1, 10 Mbps download, 5 Mbps upload, 40 ms simulated latency, and 4× CPU slowdown. Three browser-cold runs per viewport, each followed by a warm-cache navigation. The initial observation ends five seconds after load; full-page image totals follow a complete scroll. The final audit confirms every image decoded. The Next image optimizer cache is warm in the repeat runs, so these are browser-cold tests, not origin-cold transformation benchmarks.

FCP and LCP are lab measurements, not field Core Web Vitals. “Blocking” is the sum of long-task time beyond 50 ms during the observation window, not Lighthouse TBT. Initial and full-page download totals must not be mixed. Baseline inventories count completed requests and can undercount ongoing video transfers; use full-page **image** totals for the before/after payload comparison. Final inventories additionally count partial transfers and include request timing fields.

The supplied Pingdom result is a separate historical run. It reported 11.9 MB total and 10.4 MB images; its load-time number is not an LCP measurement. Live production header checks confirmed Vercel already compresses HTML. This implementation does not add gzip to already compressed image/video formats.

## Validation

- Production build passes.
- Browser checks pass for mobile, desktop, reduced motion, Save-Data, slow connections, rejected autoplay, offscreen/hidden-tab pause, poster retention, deferred chat, keyboard open/close and focus restoration, demo playback on demand, and deferred reCAPTCHA.
- Mocked form checks pass for preserved typed values, missing token rejection, delivery failure/retry, and success.
- Responsive AVIF/WebP responses, versioned-media cache headers, and favicon HTTP 200 verified locally. Mobile and desktop screenshots inspected.
- Existing frontend suite: 80 tests pass, one fails on pre-existing Northwell outcome claims in unchanged case-study copy. The SEO audit flags the same content. The acquisition HTML audit passes all 30 published routes; all 35 local HTTP route/redirect checks pass.

## Release checks

No deployment was made, and live production settings were not changed. Deploy this branch to a Vercel preview using the existing project workflow, then run the audit against that preview, verify image optimizer/cache headers there, and check Safari/iOS playback and appearance. After the approved production release, repeat Pingdom from the same region and compare image bytes, request failures, and cold/warm runs. Field LCP requires subsequent real-user measurement.

The first-load JavaScript build estimate is approximately 163 kB versus 161 kB before: chat deferral reduces the shared app chunk, but loader/runtime overhead offsets the aggregate saving. The major verified improvement is media delivery and scheduling, not a claimed large JavaScript bundle reduction.
