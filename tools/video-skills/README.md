# Video skills from the "10 GitHub repos that turn Claude into a video editor" post

Source: TikTok photo post by @promptifexappofficial (saved 2026-12-14). It shows 9 tools (the title says 10).
Downloaded as shallow copies (no git history). Large demo videos, GIF previews and doc sites were removed to keep the repo small; the code, skills, sound effects and models are kept.
Active (symlinked into `.claude/skills/`, 2026-12-14): `ffmpeg-skill` and the 10 Motion Skills (animated-infographic, animation-principles, chart-animation, explainer-video, javascript-animation, lower-thirds, motion-art-direction, remotion-video, repo-launch-video, talking-head-b-roll). To switch on another, symlink its `SKILL.md` folder the same way.

| # | Tool in the post | Repo (commit) | Folder | Licence | Notes |
|---|---|---|---|---|---|
| 1 | Ghost Editor | kurbaitaev/ghost-editor (cfb2be6) | `ghost-editor/` | MIT | Talking-head footage -> finished reel, 34 styles. Built for Mac. AI B-roll needs a GEMINI_API_KEY (paid, optional). |
| 2 | FFmpeg Skill | kajisho5/ffmpeg-skill (041d3f3), npm `ffmpeg-skill` | `ffmpeg-skill/` (skill: `skills/ffmpeg-skill/`) | MIT | Captions, fit to 9:16, silence cut, loudness. Local, no keys. The `.claude/skills/` inside are the repo's own dev skills, not for us. |
| 3 | Claude Shorts | AgriciDaniel/claude-shorts (a369fad) | `claude-shorts/` | MIT | Long video -> vertical clips with animated captions (Remotion). |
| 4 | MotionClone | blixvip/MotionClone (34bb11c) | `MotionClone/` | MIT | Rebuilds a reference motion-graphics video as an editable HyperFrames/Remotion project. Windows app; needs the owner's ChatGPT/Codex login. |
| 5 | Motion Skills (iArt.ai) | iart-ai/motion-skills (eaa7341) | `motion-skills/skills/` | MIT | Animated text, charts, explainers, lower thirds, B-roll. |
| 6 | yt-dlp | yt-dlp/yt-dlp | not copied | Unlicense | Already covered by `.claude/skills/video-download`. Install per session: `pip install yt-dlp`. |
| 7 | Whisper | openai/whisper | not copied | MIT | Already covered by `.claude/skills/video-understand` / `speech-to-text`. Install per session: `pip install openai-whisper` (large: pulls PyTorch). |
| 8 | Awesome Claude Video Skills | zhuyansen/awesome-claude-video-skills (478b123) | `awesome-claude-video-skills/` | CC0 | A list of ~180+ more video repos (README + data). |
| 9 | Three.js Skills | CloudAI-X/threejs-skills (0e18186) | `threejs-skills/skills/` | MIT | 13 skills. 9 are already in `.claude/skills/threejs-*`; new: asset-pipeline, performance, react-three-fiber (+ newer versions of the rest). |

Fair use for Kafei: copying competitors or other brands' looks is still not allowed; these are tools only.

## FilmCraft (added 2026-12-17)
storytold/filmcraft (0b5bcb0, MIT/Apache-2.0): a full open-source video editor in Rust with a CLI that drives its 794 commands (cut, trim, transitions, colour, audio, captions, export). Skill: `.claude/skills/filmcraft/SKILL.md`. The source and build live in `filmcraft/` (gitignored, about 45 MB of source plus a large build). Rebuild each session with `install-filmcraft.sh` (about 11 minutes, free). Tested: import, sequence, cross dissolve, "Golden Dusk" grade, H.264 export.
