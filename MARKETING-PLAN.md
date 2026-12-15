# Marketing plan — Consumer Bench

Goal: get people who care about running local LLMs to find consumerbenchmark.xyz, trust the results, and come back for new models.

---

## 1. Positioning

**One line:** "Local AI coding benchmarks on hardware you actually own: RTX 5060 Ti, Ryzen 7, 32 GB RAM."

**Why it wins:** Every big leaderboard (LMSYS, OpenRouter, HuggingFace) runs on datacenter GPUs. Nobody answers the question "will Qwen 4 35B run *usable* on my 16 GB card, and how slow will it feel?" Consumer Bench answers exactly that, with the same prompts, the same quant people would actually download, and the same rig every time.

**The audience (who already searches for this):**
- People running Ollama / LM Studio / llama.cpp / Unsloth quants on gaming PCs
- People with 8–16 GB VRAM trying to decide which model + quant to download
- Self-hosting and privacy-focused devs who want to code with local models

**Message variants to A/B in posts:**
- "150 tok/s on a 16 GB GPU — and it still got 2 of 3 checks wrong."
- "What Qwen 4 35B *actually* feels like on an RTX 5060 Ti, not on an H100."
- "Same 3 prompts. Same rig. Every model. Real numbers for real PCs."

---

## 2. Fix before promoting (do this first, ~1 day)

These are cheap, and they directly affect whether a visitor shares or leaves.

| Fix | Why |
|---|---|
| **Add an OG image + meta tags** (`og:title`, `og:description`, `og:image`) on every page | Right now links posted on X/Reddit/Discord show no preview card. A visual preview card with a headline chart gets far more clicks. |
| **Add Google Analytics (or Plausible/GoatCounter)** | Without it you can't tell which channel works. Track pageviews + clicks on "Full report" links. |
| **Add `robots.txt` and `sitemap.xml`** | Help Google find and index the pages. |
| **Add a "Search results" table at the top of `/benchmarks`** showing a small chart (tok/s vs. score per model) | A headline visual is what makes people share. Tables alone don't get shared. |
| **Rename the GitHub repo** from `ConsumerBenchmark-Temp-` to something clean like `consumer-bench` | "Temp-" looks unfinished and hurts credibility if anyone clicks GitHub. |
| **Add social links (`twitter:card`, `twitter:site` = @filicodes)** | Correct handle when the site is shared on X. |
| **Add an RSS feed or "updated" line on the homepage** | Gives returning visitors a reason to come back. |

---

## 3. Content engine: make the data the product

Each new model report is a marketing event. Turn every report into 4+ posts:

1. **X thread** — headline number first ("Gemma 4 26B: 91 tok/s, 7.5/9 on our 16 GB rig"), then the chart, then a link. Tag @UnslothAI and the model makers when relevant.
2. **Reddit post** — one subreddit per model launch (see §4). Lead with the *conclusion*, not the link.
3. **Comparison post** — "Qwen 4 26B Basalt vs. Qwen 4 35B IQ3_XXS: 10× the speed, 2 fewer checks passed." Comparisons get the most comments.
4. **"Setup guide" blog post** — "How I ran Qwen 4 35B IQ3_XXS on 16 GB VRAM (exact commands)." This is the SEO play (§5): people search for *how to run* a model, and you land them on your site with the benchmark right there.

**Publishing cadence:** 1 new model every 1–2 weeks. Consistency is what makes the site worth following.

**Backlog of high-demand models to test next** (pick ones people are actively searching for):
- New releases of Qwen, Gemma, Llama, DeepSeek, Codestral, Phi, Mistral small
- Popular Unsloth / Bartowski quants of each
- "Speed vs. quality" pairs: the same model in 2 quants (IQ3 vs Q4 vs NVFP4)

---

## 4. Where to post

### X (your main channel, @filicodes)
- Post each report as a thread with a chart image.
- Reply under big accounts' posts about local LLMs (Unsloth, local-LLM communities, model release threads) with a relevant number from your bench. Be useful, not promotional.
- Pin your best thread to your profile.

### Reddit (biggest traffic source for this niche)
Post the *findings* with a link at the end. Reddit hates link-dumps but loves "here's what I found":
- r/LocalLLaMA — the #1 target. They care about exactly this.
- r/ollama, r/LMStudio — very on-topic; people ask "which model runs on my GPU" constantly.
- r/MachineLearning, r/ArtificialIntelligence — occasional.
- r/ProgrammerHumor-adjacent dev subs — only if the content is fun enough.
- Write a genuine "I benchmarked X on my 16 GB card, here's the honest result" post. Answer every comment.

### Discord / community
- Unsloth Discord (they publish many of the quants you test; share results that help their users)
- Local LLM / llama.cpp Discords, OPencode community (you use Opencode CLI)
- Offer to share your rig specs + results if they have a "hardware thread."

### YouTube (optional, higher effort)
A 5–8 min video: "I ran [model] on a $1,300 gaming PC — here's what to expect." Embed it in the report. Videos rank on Google for a long time and the site gets a backlink.

### Hacker News
Show HN: "Consumer Bench: local LLM coding benchmarks on a mid-range PC" — hit or miss, but one front page can bring thousands of visits. Have the site polished first.

---

## 5. SEO (the slow, compounding channel)

Right now the site has little searchable text. Target queries like:

- `qwen 4 35b 16gb vram`
- `gemma 4 26b tokens per second rtx 5060`
- `best local coding model 16gb vram`
- `qwen 4 35b iq3_xxs benchmark`
- `run gemma 4 locally 16gb gpu`

Each report page should have:
- A clear H1 with model name + hardware ("Qwen 4 35B on an RTX 5060 Ti: speed and accuracy")
- An FAQ-style verdict paragraph (Google likes direct answers)
- Internal links between related reports ("See how Basalt compares")
- Schema.org structured data if you want to go further

Also: submit the site to Google Search Console, and list it on directories like "awesome-local-llm" GitHub lists, HuggingFace Spaces (if you add an interactive demo), and local-LLM tool directories.

---

## 6. Partnerships & credibility

- **Unsloth**: they make the IQ3_XXS quants you test. Tag them, share results; if a run is useful they may retweet.
- **Model makers** (Qwen, Google/Gemma team): tag them on results that feature their models.
- **Newsletter writers** covering local AI (e.g., local-LLM newsletters) — send them a one-line summary with a chart.
- **Open an issue/Discussion on GitHub** where people can request a model to benchmark next. This turns visitors into contributors and gives you a content pipeline.

---

## 7. 30-day plan

**Week 1 — Foundations**
- [ ] Fix everything in §2 (OG image, analytics, sitemap, repo rename)
- [ ] Make one shareable headline chart (tok/s + score per model, your rig in the corner)
- [ ] Set up Google Search Console

**Week 2 — Launch on X**
- [ ] Post a launch thread summarizing all 3 existing results with the chart
- [ ] Post the Qwen 4 26B Basalt result (the "fast but 2 checks wrong" angle) to r/LocalLLaMA and r/ollama
- [ ] Start replying daily under local-LLM posts on X

**Week 3 — New model + setup guide**
- [ ] Publish 1 new model report
- [ ] Write a setup-guide blog post targeting an SEO query, linked from the report
- [ ] Share in Unsloth Discord and OPencode community

**Week 4 — Comparison + review**
- [ ] Publish a comparison post (same model, two quants)
- [ ] Pitch one comparison to Hacker News ("Show HN")
- [ ] Review analytics: which channel brought visitors, which page converts to report reads. Double down on what worked.

**Metrics to watch weekly:** visitors, % who view a report, report clicks per post, GitHub stars, X followers/referrals, Google impressions.

---

## 8. Quick wins checklist (highest impact per hour)

1. OG image + meta tags → every share looks professional
2. Rename the GitHub repo
3. Headline chart image on /benchmarks
4. One honest r/LocalLLaMA post per new model
5. Tag @UnslothAI on IQ3_XXS results