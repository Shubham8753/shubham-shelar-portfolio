# Hero: scroll-driven 360° turntable

The hero plays a sequence of pre-rendered frames on a canvas. Scroll progress picks the frame:
`index = round(progress * FRAME_COUNT) % FRAME_COUNT`. At progress 1 this wraps to frame 0, so the
last view is the original front view. The section is pinned for `SCROLL_DISTANCE` (500% of the viewport).
Lenis is wired into ScrollTrigger in `App.tsx`.

`public/assets/hero/portrait.webp` is your front-view photo (background removed). The site shows it on its own until the frames exist, and then frame 000 takes over. A single photo cannot rotate 360°. You need frames of the subject seen from every angle.

## Frames you need
- 96 files: `public/assets/hero/frame-000.webp` to `frame-095.webp`
- Frame 000 = front view; frame 024 = side; frame 048 = back; frame 072 = opposite side
- Same framing, same scale, same lighting in every frame; half-body, centered; no text or logos
- About 1000-1400px tall, WebP, roughly 60-120 KB each

## Ways to get them
1. Turntable video: film the subject on a rotating stool, steady camera, one exact revolution that starts and ends on the front view.
2. 3D avatar or scan: render a turntable from Blender or a scanning app.
3. AI video from a reference image: check that the first and last frames match and that the face stays consistent.

## Video to frames
Replace DURATION with the length in seconds of one full turn:

    ffmpeg -i turntable.mp4 -vf "fps=96/DURATION,scale=-2:1400" -frames:v 96 \
      -c:v libwebp -quality 80 -start_number 0 public/assets/hero/frame-%03d.webp

## Tuning
- `FRAME_COUNT` and `SCROLL_DISTANCE` at the top of `Hero.tsx`
- Subject height is `ch * 0.82` in `draw()`
- Mobile: consider a smaller frame set (for example 48 frames at 900px) chosen by screen width
