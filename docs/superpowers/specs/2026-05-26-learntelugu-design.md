# LearnTelugu — Design Spec

**Date:** 2026-05-26  
**Project:** learntelugu  
**Status:** Approved for implementation

---

## 1. Problem & User

**Who:** Advaith, 18, American-born, grew up in the US until age 11, now in India. Moving to NIT Warangal (NITW). Understands Kannada better than Telugu. Speaks English natively. Interests: sports and spirituality.

**Why:** Needs to converse in Telugu with grandparents, relatives, college peers, and daily-life situations at NITW. Not academic Telugu — practical, spoken, conversational Telugu.

**Goal:** A fun, self-paced web app that gets Advaith from zero to confident conversational Telugu through dialogue-based lessons rooted in situations he'll actually face.

---

## 2. Approach: Hybrid ("Quick Win + Deep Dive")

**Phase 1 — Survival Kit:** 50 must-know phrases available immediately on Day 1. No unlock required. Covers greetings, polite responses, asking for help, food, and numbers. Gets Advaith functional before his first grandparent visit.

**Phase 2 — Topic Modules:** Six unlockable modules, each with 8–12 dialogue lessons. Module 1 (Family Talk) unlocks when the Survival Kit reaches 50% completion. Each subsequent module unlocks when the previous module reaches 60% completion. Each lesson is a mini story conversation Advaith participates in.

---

## 3. Visual Design

**Style:** Warm & Cultural  
**Palette:** Saffron (`#F59E0B`), earthy amber (`#D97706`), deep brown (`#92400E`), cream (`#FFFBEB`), gold (`#FDE68A`)  
**Typography:** Telugu script displayed prominently alongside romanized pronunciation (e.g., `మళ్ళీ చెప్పగలరా?` · *Malli cheppagalara?*)  
**Icons & Motifs:** 🪔 🌿 ☀️ — warm, grounded, not overly "app-like"  
**Tech:** Next.js (App Router) + React + Tailwind CSS, deployed to Vercel

---

## 4. Six Topic Modules

| # | Module | Emoji | Core Scenarios |
|---|--------|-------|----------------|
| 1 | Family Talk | 👴 | Greeting grandparents, expressing love, blessings, phone calls |
| 2 | College Life | 🎓 | Hostel intro, making friends, mess food, asking directions at NITW |
| 3 | Sports & Games | ⚽ | Cricket chat, cheering, trash talk, team pick-up games |
| 4 | Spirituality & Temple | 🪔 | Temple visits, festival greetings (Ugadi, Sankranti), prayer phrases |
| 5 | Food & Daily Life | 🍛 | Ordering food, shopping, expressing hunger/fullness, complimenting cooking |
| 6 | Emotions & Expressions | ❤️ | Agreeing/disagreeing, apologising, thanking warmly, expressing feelings |

Modules 2–6 are locked until Survival Kit reaches 50% completion. Subsequent modules unlock as earlier modules reach 60% completion.

---

## 5. Lesson Structure: Fill-the-Dialogue

Each lesson is a **mini conversational story** (8–12 steps) set in a real scene from Advaith's life.

### Lesson anatomy

1. **Scene Setter** — 1–2 sentences of English context ("You just arrived at grandparents' home in Warangal...")
2. **Dialogue Exchange** — characters (grandparent, friend, shopkeeper) speak in Telugu with:
   - Telugu script
   - Romanized pronunciation below
   - 🔊 tap-to-hear audio button
   - 💡 English meaning tooltip/card
3. **Advaith's Turn** — a prompt ("Tell Grandpa you're doing well") + 3 answer choices (1 correct, 2 plausible-but-wrong)
4. **Feedback** — immediate, in-character response (see Section 6)
5. **Vocabulary Snapshot** — after correct answer: 2–3 key words from the exchange highlighted with meaning
6. **Progress & XP** — progress bar advances, +10 XP awarded

### Lesson examples per module

- **Family:** "Meeting Grandparents in Warangal", "The Video Call", "Asking for Blessings Before Exams"
- **College:** "First Day at NITW Hostel", "Ordering at the Mess", "Lost on Campus"
- **Sports:** "Joining a Cricket Match", "Watching a Match with Locals", "Winning & Celebrating"
- **Spirituality:** "Visiting the Temple", "Ugadi at Grandma's", "What Does the Priest Say?"
- **Food:** "Grandma Insists You Eat More", "The Roadside Stall", "Market Shopping"
- **Emotions:** "Saying Sorry to a Friend", "Expressing Excitement", "Politely Disagreeing"

---

## 6. Feedback Screens

### Correct answer
- Green celebration banner with a Telugu praise phrase (e.g., **చాలా బాగుంది!** — "That's great!")
- Full conversation replay showing the complete exchange in context
- Vocabulary breakdown: exact words used, highlighted with meaning tags
- ⭐ +10 XP + 🔥 streak shown
- "Next Step →" CTA

### Wrong answer
- Gentle, humorous in-character reaction (e.g., Grandpa laughs: "నేను అమ్మను కాను నాయనా!" — "I'm not your mother, child!")
- Correct answer revealed with romanized pronunciation
- Short tip explaining the *why* (not just the what)
- ❤️ one life lost (3 lives per lesson)
- "Try Again 🔄" CTA — same step, no shame

### Out of lives
- Lesson pauses, not ends — "Take a break and try again!"
- Lives regenerate after 30 minutes (no paywall)

---

## 7. Survival Kit

A standalone section always accessible from the home screen. Contains **50 essential phrases** in 5 categories:

1. Greetings & Goodbyes (10)
2. Polite Phrases & Thanks (10)
3. Food & Numbers (10)
4. Asking for Help (10)
5. Emotions & Reactions (10)

Format: **Flashcard** (simpler than dialogue — swipe/tap to flip, self-grade "Got it" vs "Practice more"). Simple spaced-repetition: each phrase has a `nextReview` timestamp stored in localStorage; "Practice more" sets it to +10 min, "Got it" sets it to +1 day. Queue is sorted by `nextReview` ascending.

---

## 8. Homepage Layout

- **Navbar:** Telugu script logo + site name + current streak counter
- **Hero:** Personalized greeting ("నమస్తే, Advaith!") + "Continue Learning" CTA + "Survival Kit" shortcut
- **Overall progress bar:** Percentage across all content
- **Survival Kit banner:** Always pinned at top of content area
- **Module grid:** 3×2 card grid, each showing module emoji, name, mini progress bar, locked/unlocked state
- **Phrase of the Day:** Small daily card at the bottom — one new Telugu phrase each day, auto-cycling

---

## 9. Pronunciation Guide

Every Telugu phrase in the app shows two lines:
1. Telugu script: `మళ్ళీ చెప్పగలరా?`
2. Romanized: *Malli cheppagalara?*

Audio (🔊) is a stretch goal for v1 — UI placeholders are included from Day 1 so audio can be dropped in without redesign. In v1, pronunciation guide serves this role.

---

## 10. Progress & Gamification

| Mechanic | Detail |
|----------|--------|
| XP | +10 per correct answer, +50 per completed lesson |
| Streak | Daily streak counter in navbar, encouraged not enforced |
| Lives | 3 hearts per lesson, regenerate after 30 min |
| Module unlock | Survival Kit 50% → unlocks Module 1; each module 60% → unlocks next |
| Phrase of the Day | One phrase daily, cycling by day-of-year index into the Survival Kit list (deterministic, no backend needed) |

No leaderboards, no social features in v1 — solo, personal, pressure-free.

---

## 11. Content Data Model

```
/data
  survival-kit.json         # 50 phrases: { id, telugu, roman, english, category }
  modules/
    01-family.json          # lessons: [{ id, title, scene, steps: [{ speaker, telugu, roman, english, choices? }] }]
    02-college.json
    03-sports.json
    04-spirituality.json
    05-food.json
    06-emotions.json
```

All content is static JSON in v1. No database required — progress stored in `localStorage`. This keeps the site deployable as a static Next.js app with zero backend.

---

## 12. Page Routes

```
/                          → Homepage (module grid + survival kit banner)
/survival-kit              → Flashcard mode for 50 phrases
/module/[slug]             → Module overview (lesson list)
/module/[slug]/[lessonId]  → Lesson player (dialogue + quiz)
```

---

## 13. Out of Scope (v1)

- User accounts / cloud-saved progress (localStorage only)
- Audio recording / speech recognition
- Leaderboards or social features
- Telugu script writing practice
- Mobile app (web-first, mobile-responsive)

---

## 14. Success Criteria

Advaith can, after completing the Survival Kit + Family Talk module:
- Greet grandparents and respond to common questions
- Express whether he's hungry, well, or needs help
- Hold a 4–5 exchange conversation without freezing

The site should take **under 10 minutes per lesson** and feel like a game, not homework.
