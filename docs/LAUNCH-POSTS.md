# Launch posts — ready to edit and post

Post these after the site is live with the new chart. Attach the `assets/og-image.png`
(or a screenshot of the new /benchmarks chart) to every post so it has a visual.

---

## 1. X launch thread (@filicodes)

**Tweet 1**
> Most LLM benchmarks run on $30k GPUs.
>
> I run the same coding prompts on a $1,300 PC: RTX 5060 Ti 16 GB, Ryzen 7 5800X, 32 GB RAM.
>
> Here's what local AI coding actually feels like in 2026 🧵

**Tweet 2** (attach chart screenshot)
> Qwen 4 26B (NVFP4 via Basalt): 150 tok/s — fast enough to feel instant.
> But it got 2 of 3 checks wrong on a simple Python-tracing prompt.
>
> Speed and accuracy are not the same thing.

**Tweet 3**
> Qwen 4 35B (IQ3_XXS, heavy offloading): 14–27 tok/s.
> Slow, but 9/9 on every prompt.
>
> 16 GB VRAM is enough for a 35B model — if you have 32 GB of system RAM and patience.

**Tweet 4**
> Gemma 4 26B (IQ3_XXS, 128k context): 83–91 tok/s, 7.5/9.
> The sweet spot for fast, iterative work on a mid-range rig.

**Tweet 5**
> Same 3 prompts, same rig, every quant people actually download.
> Full numbers, memory use, and failures published:
> https://consumerbenchmark.xyz
>
> Which model should I test next? Reply below.

---

## 2. r/LocalLLaMA post

**Title:** I benchmarked local coding models on a 16 GB GPU (RTX 5060 Ti) — Qwen 4 26B hits 150 tok/s but fails 2/3 checks, Qwen 4 35B is slow but 9/9

**Body:**

> Most leaderboards run on H100s, which tells you nothing if you own a gaming PC. I set up a small benchmark site (https://consumerbenchmark.xyz) that runs the same three prompts on one mid-range rig: RTX 5060 Ti 16 GB, Ryzen 7 5800X, 32 GB DDR4.
>
> The prompts: a CLI Tetris in Python (curses), an interactive A* visualizer in a single HTML file, and a Python interpreter trace with 4 test cases. Each run is scored on 3 checks.
>
> Results so far:
>
> - **Qwen 4 26B, NVFP4 via Basalt, 48k ctx:** 145–150 tok/s, 7/9. Passed Tetris and A*, failed 2 of 3 Python-trace checks. Fast, but not careful.
> - **Gemma 4 26B, Unsloth IQ3_XXS, 128k ctx:** 83–91 tok/s, 7.5/9. Clean A* UI, minor Tetris bugs.
> - **Qwen 4 35B, IQ3_XXS, 64k ctx:** 14–27 tok/s with CPU/GPU offload, 9/9. Uses 29 GB of system RAM, slow but correct on everything.
>
> Setup: Opencode CLI, Flash Attention on, Q8_0 K-cache / Q4_0 V-cache.
>
> Happy to answer questions about the setup, and I'll add whatever models people want tested.

---

## 3. r/ollama and r/LMStudio variant

Use the same body but open with: "Which model should you actually download on a 16 GB card? I measured tok/s and accuracy for the quants people grab from Unsloth."

---

## 4. Follow-up: comparison post (week 4)

**Title idea:** "10× faster, but it got the simple prompt wrong: Qwen 4 26B NVFP4 vs Qwen 4 35B IQ3_XXS on a 16 GB GPU"

Post to r/LocalLLaMA and as an X thread. Comparisons get the most replies.