# CropPulse Video Scenes (`public/videos/`)

Place the 7 product launch `.mp4` video scenes in this folder:

1. `scene-hero.mp4` — Hero Studio Reveal
2. `scene-solar.mp4` — Monocrystalline Solar & Endurance
3. `scene-ip68.mp4` — IP68 Water & Mud Resistance
4. `scene-teardown.mp4` — Internal Hardware Exploded Teardown
5. `scene-soil.mp4` — Soil Insertion & 3-Probe Subsurface Sensing
6. `scene-network.mp4` — 10 km LoRa Repeater & Field Hub Transmission
7. `scene-drone.mp4` — Aerial Scouting & Company Drone Crew Support

Until an `.mp4` file is added, `<SceneVideo />` automatically renders a dark industrial fallback poster frame derived from the studio product render.

## Recommended Encoding (`ffmpeg`)

```bash
ffmpeg -i input.mov -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 22 -an -movflags +faststart public/videos/scene-hero.mp4
```
