# Project write-ups (draft from the GitHub repos, Dec 2026)

Each entry has: the short copy on the site, a longer case-study draft, what to screenshot, and what to keep off the site.
Nothing here is final. Fix anything that is wrong, especially "My part", which only you know for sure.

---

## Going Merry

### Customer feedback hub (internal tool)
**Site copy:** One queue for App Store reviews, support email and in-app reports across the company's apps. Claude tags each item, translates it and drafts a reply.

**Case study:**
- **Problem:** Feedback for every app arrived in three places, in many languages, and nobody saw it all.
- **What I built:** One normalized queue: "source-specific at the edges, unified in the middle". App Store reviews come from Apple's reviews feed, email comes in over IMAP, and in-app reports come from the support desk.
- **AI:** Claude Haiku returns structured output checked against a schema: category, confidence, language, translation, action item, draft reply. The prompt knows Apple refund and cancel rules, knows App Store replies are public and one-shot, and guards against prompt injection.
- **Trust model:** Each category moves from draft-only, to human approval, to auto-send. Replies go back through the channel they came from, and email keeps its threading.
- **Stack:** React 19, TypeScript, Tailwind, Vercel functions, Supabase, Anthropic SDK.

**Screenshot:** The queue and the detail drawer. Blur every real customer message.

**Keep off:** The app list, the support-desk URL, real messages.

**Check:** The resume and the site stat say about 50 apps, but the repo lists 21. Which number is right today?

### Drift (customer-facing)
**Site copy:** A dropshipping platform: find products, launch a store or sync to Shopify and Wix, and paid orders go to the supplier automatically.

**Case study:**
- **Scope:** I did the market and competitive research, then scoped the product and built front and back end with our designer.
- **Features:**
  - Live supplier catalog (CJ Dropshipping) and a trending marketplace.
  - Four storefront themes with a design studio.
  - Shopify and Wix sync.
  - Stripe Billing subscriptions and Stripe Connect payouts.
  - Price and stock monitoring, and a profit view per order.
- **Engineering:**
  - A Postgres job queue with leases, retries and heartbeats runs about 40 job types.
  - Supplier payment happens in two phases and has a manual-review queue.
  - A launch gate keeps signup off until billing, email and legal checks pass.
  - 205 test files.
- **Stack:** Next.js 16, React 19, TypeScript, Drizzle, Postgres (Cloud SQL), Stripe, Resend, Vercel plus a Railway worker.

**Screenshot:** `public/landing/step1-3*.jpg` and `store-*.jpg` are already in the repo. Also the live site, dripshift.vercel.app.

**Keep off:** The GCP service account, the Cloud SQL instance name, the cost/brand/runbook docs.

**Check:** The repo has **no AI model calls**. Listing copy uses a stand-in that reformats supplier text, and "AI" appears only in the landing copy. I removed "AI-powered" from Drift's description. Was AI added somewhere else, or is it planned?

### Ask Merry (customer-facing)
**Site copy:** Upload a chat export or a screen recording and Claude writes a report on the relationship. It reads seven messaging apps.

**Case study:**
- **Input:** Parsers for WhatsApp, iMessage, Instagram, Messenger, LINE, KakaoTalk and Telegram. For screen recordings, Claude reads the video frames and returns the messages.
- **AI:**
  - Streams a structured JSON report, checks it, and retries once if it's malformed. Refusals and cut-off answers return a clean error.
  - Tone setting (gentle, honest, savage) and reports in several languages.
  - Rate limits and deadlines protect spend, and real AI cost comes from Anthropic's cost API.
- **Privacy and paywall:**
  - The raw chat is never stored.
  - Paid sections are rendered on the server only after payment, so they never reach the browser.
  - A win-back offer for people who come back later.
- **Analytics:** I built funnel analytics and tap heatmaps drawn over page screenshots. This grew into the analytics platform.
- **Stack:** Next.js 16, Anthropic SDK, Upstash Redis, Stripe, Resend, Vercel.

**Screenshot:** `public/insights/shots/{desktop,phone}/` already has full-page shots of the landing page, the report and 17 quiz screens. These are the best ready-made images.

**Keep off:**
- Pricing, conversion and cost numbers.
- Admin data.
- The tracking config files: one holds what looks like a live SDK secret. It's a private repo, but consider rotating it anyway.

### Analytics platform (internal tool)
**Site copy:** Event tracking for every app: one tracking plan, onboarding funnels per app, and a live event feed.

**Case study:**
- **The AI part:** An MCP server with 9 tools (`get_setup_guide`, `create_app`, `validate_events`, `register_onboarding`, `check_events`, …) plus a Claude Code plugin. A developer says "connect analytics" and the agent adds the tracking for them.
- **Data:** Postgres with monthly partitions and pg_cron daily rollups. One standard tracking plan covers opens, screens, onboarding, paywall, trial, purchase and refund.
- **Tests:** About 54 checks run against an embedded Postgres.

**Screenshot:** The funnel page and a terminal or Claude Code clip of "connect analytics". That clip is the strongest demo for AI-engineer roles.

**Check:** Heatmaps live in Ask Merry's admin, not in this repo. I updated the copy to match.

---

## Gogentic.ai

**Story (from your dump):**
- **Launchpad:** a 12-week startup competition. I was made team lead of 5–6 developers. We built ShapeMint, pitched to the board every week and changed the product based on their feedback. We won the midpoint check-in.
- **Funding:** ShapeMint was picked for funding, and I carried on as CTO with a new team.
- **Hired:** during the Launchpad the board picked me out of the cohort, and the CEO reached out personally to hire me for client work.
- **Client work:** three clients: Z School, a children's literacy program, and an accounting course.

**On the site I left out** that the company dissolved and that ShapeMint stalled. The dates show it ended, which is enough. The one exception is Broadcast: its card says ShapeMint taught you that marketing matters, which turns the stall into a reason you built something.

### Z School (client, 3 projects)
**Site copy:** The zschool.ai website for an AI executive-education school, plus the tools that run its courses.

- **zschool.ai:**
  - React, TypeScript, Three.js (R3F) and Express. About 15 3D scenes.
  - A walking 3D guide character you can chat with. It uses GPT-4o with a knowledge-base prompt, plus throttling so it doesn't overspend.
- **Canvas enrollment dashboard:**
  - Syncs courses, sections, enrollments and progress from Canvas LMS into Supabase.
  - CSV roster import, student de-duplication, and four staff roles.
- **Course feedback aggregator:**
  - Turns course reviews into ranked fixes, scored by impact and effort.
  - About 50 tests.
  - It is rule-based, not AI, so the site doesn't call it AI.

**Screenshot:** zschool.ai, which I can capture myself.

**Keep off:** partner logos, the client copy deck, the Canvas hostname, course names.

**⚠ Urgent:**
- **coursefeedbackaggregator is PUBLIC** and contains real reviewers' names, emails and comments (`public/courses/*/reviews.json`, 47 emails). Make the repo private now. Removing the files alone doesn't help, because they stay in git history.
- **The private repos have live keys committed in `.env`:**
  - zschool_PBG_website: an OpenAI key.
  - Canvas dashboard: the Supabase service-role key, a Canvas access token and a developer key.

  Rotate these, or tell Z School to. The Canvas dashboard also puts the Canvas token into browser code (`VITE_` variables), which is worth telling them about.

### Reading games (client: literacy program) — needs your approval
**What it is:**
- More than 15 browser phonics and sight-word games (bingo, runner, platformer, catch, memory, spelling bee), plus narrated story adventures with mini-games, for kids aged 4–10.
- ElevenLabs voices, with caching and a fallback to the browser's voice.
- Supabase accounts, progress, achievements and parental time limits.
- An embed mode that sends each answer to an adaptive learning service.
- Stack: React 19, TypeScript, Vite, Howler, Three.js.

Pick one level. **(A) is live on the site now.**
- **(A) Anonymized, no visuals:**
  - "Over 15 browser games and narrated story adventures that help kids aged 4 to 10 learn to read, for a children's literacy program."
  - The name ReaderBee, Fisher and the story characters are not shown.
- **(B) Named client, no visuals:** "…for Fisher Investments' philanthropy program." Use this only if they say naming them is fine.
- **(C) With visuals, written approval only:**
  - Safe-looking UI: `screenshots/game-completion-modal.png`, `voice-settings.png`, `login-screen.png`.
  - Plain game art (apples, basket, bee).
  - Never the story art (Carlos, Sophie) or the navbar shots.

**Keep private:** the partner's URLs and company name in the code, the story authors' names, and the copyrighted story art.

**⚠ Rotate:** `.env`, `setup-env.sh` and `test-elevenlabs.js` contain what look like a real ElevenLabs key and Supabase keys. Never make this repo public.

**Check:** which games did you build yourself? The docs mention a partner frontend team.

### Crash Course (client: accounting course)
**Site copy:** An accounting course turned into a game. The professor lays out lessons on a 2D map; students walk it in 3D and beat quiz bosses at each checkpoint.

- **Map editor:** React Flow, compiled into a 3D world with R3F, Rapier physics and a character controller.
- **Game layer:** quiz boss battles, XP, levels and badges.
- **AI (OpenAI):**
  - A tutor chat that reads the course PDFs.
  - Lecture transcription, with audio pulled out in the browser using ffmpeg.wasm.
  - Quizzes generated from the material or parsed from past exams.

**Keep off:** the professor's name.

### ShapeMint (Launchpad, then CTO)
**Site copy:** Turn a prompt or a photo into a 3D model, then order a real print from manufacturing partners.

- **Pipeline:**
  - fal.ai image edit, then a Meshy mesh.
  - Blender on Modal repairs and hollows the mesh.
  - Quotes from 5 vendors, then Stripe checkout.
- **Your part:** led 5–6 developers for 12 weeks with weekly pitches, won the midpoint, was picked for funding, then CTO with a new team.

**⚠ Urgent:** the public repo has a Supabase service_role key in `frontend/scripts/create-user-prod.ts`, plus more keys in `create-user.ts` and `auth-test-payloads.txt`. Rotate them.

---

## alfred_
**Site copy:**
- An early-stage startup building one dashboard for your whole day: over 20 productivity widgets (calendar, email, RSS, habit trackers).
- Founding intern, part-time, working as a software and product engineer.
- I joined brainstorming and feature ideation, then built my assigned widgets end to end.

**Check:** which widgets did you build? Naming two or three makes this much stronger.

## Pagan Interactive
**Site copy:**
- First job after college, as a Product Associate.
- Pure product work: scoped 6–7 apps from idea to PRDs and Jira tickets.
- The studio ran out of money before launch, and the scoping skills carried into every job after.

**Check:** your resume calls this "Software Engineer… built cross-platform mobile apps with React Native", but your dump says it was pure product work. The site now says Product Associate. Make the resume match, because recruiters compare the two.

## PDMI
**Site copy:** Part-time since Nov 9, 2026. I build features in COBOL, and my main job is using AI to move that code to modern frameworks.

**Check:** your exact title, and whether "COBOL" can be said publicly.

---

## Personal projects

| Project | Site copy | Best visuals | Watch out |
|---|---|---|---|
| **AI workflow** | The Claude Code plugin I ship everything with: a Notion ticket becomes a tested, reviewed, merged pull request. | Make one: a diagram of the stages, or a clip of a run page in Notion | Personal Notion page names |
| **Kart racer** | A browser kart racer with online multiplayer, split-screen, and phones as controllers. Live: kart-racer-alpha.vercel.app | Fresh captures of the original tracks (canopy, frostpeak, neon harbour), split-screen, the phone controller | **Don't show or mention MK8 Mode** or any `mk8-*` image. Item names copy Mario Kart (shell, banana, star), so show tracks and racers, not items. Call it an "arcade kart racer". |
| **Trip** | An iPhone trip planner: every booking in one wallet, a map-first itinerary, and events on your dates. | `video-editor/projects/trip-social-01/refs/app/*.png` (real app screens) | Supabase project ref and Expo ID in CLAUDE.md |
| **Game night** | Party games for a room: one TV hosts, and up to 10 phones join by QR code. No app, no accounts. 7 games, including Reverse. | Photo of a TV plus phones mid-game, and a phone recording of a Reverse round | The code is on `main`, and Claude Code wrote the commits. Say "designed and directed with AI agents". Keep it non-commercial, because some content packs are licensed that way |
| **Broadcast** | My own system that schedules, posts and measures short videos across social accounts. | `tests/e2e/canvas.visual.spec.ts-snapshots/canvas-busy-*.png` | Decide whether to show the account and brand names and the avatar persona |
| **AI video studio** (was "Video editor") | Claude writes, voices, animates and renders short videos from a brief, then hands them to Broadcast. | `projects/code-history-01/stills/*.png`, `trip-social-01/stills/styles/*.png`, or better, a finished video | Your voice recordings, the persona files, SFX with unverified rights. Vendored skills (cstack) aren't your code |
| **ShapeMint** | Prompt or photo in, printed object out. | See above | See above |

Extra detail for the longer write-ups:
- **Kart racer**
  - Fixed 60 Hz deterministic simulation. A lint rule bans randomness and clocks inside the simulation.
  - Host-authoritative netcode with prediction and re-simulation, plus soak tests on bad networks.
  - 8 karts simulate in under 1 ms.
  - About 118k lines, about 40k of them tests.
- **Trip**
  - Gemini parses bookings.
  - A golden test set scores parsing at 82.7% today against a 90% goal, and runs in CI. That is real eval work, which AI-engineer reviewers look for.
- **AI workflow**
  - Parallel builder sessions with an orchestrator, which hands off to a fresh session when it runs low on context or budget.
  - Cost per ticket. Trip v1 cost $440, of which $201 went to orchestration.
  - Every rule in LESSONS.md comes from a real incident.
