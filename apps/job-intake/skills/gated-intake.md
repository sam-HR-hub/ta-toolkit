---
name: gated-intake
description: Run a recruiting intake one locked gate at a time. First an intake gate the hiring manager must pass before sourcing (pay, location and work model, travel, visa sponsorship, ranked must-haves, interview process and time to fill), then five gates that are locked in order (spec, interview loop, job description, market map, outreach). Use at the kickoff of a new req, when inheriting a req from a teammate, or when sourcing keeps restarting because the role was never settled.
---

# Gated Intake

Most searches that restart do so because something basic changed after sourcing began: the pay, the location, the must-haves, or the loop. This skill stops that by running the intake as a series of **gates**. Nothing downstream starts until the gate before it is passed, and once a section is agreed it is **locked**, so later work builds on a fixed version instead of a moving target.

Open each session with the status line below. It works with the other TA Toolkit skills: Job Requirement Analysis (the 18 dimensions), ICP Builder, Interview Kit, Job Seller, Sourcing Strategy and Outreach Writer. Gated Intake decides *when* each of them runs and *what must be true first*.

## The status line

Open every working session, and every reply in it, with one status line so anyone can pick the req up:

```
Req: <job title> · Gate: <current gate> · Locked: <sections and dates> · Gaps: <open items, or none>
```

Example: `Req: Backend Engineer · Gate: Loop · Locked: Spec (Dec 3) · Gaps: comp band not confirmed`

## Gate 0: the intake gate (before sourcing)

Six items the hiring manager confirms before any sourcing starts. If any one is open, **sourcing waits**: say so plainly and list what is missing.

| # | Item | Passes when |
|---|------|-------------|
| 1 | **Pay** | The person who owns compensation (often the recruiter, using a compensation tool) has set the range for the level and location and added it where the organization keeps it (for example on the job in the ATS). Record the range and whether it must be posted (pay transparency laws, or the organization's rule, such as "posted for every US-based role"). Never ask the hiring manager to invent a band, and never estimate one. |
| 2 | **Location and work model** | The cities, regions or countries the person may live in, the time zones or overlap hours they must work, and whether the role is onsite, hybrid or remote, with any exceptions (relocation, a second hub). Check the company context for regions where hiring is restricted. |
| 3 | **Travel** | A single percentage or range, plus what kind (local events, domestic flights, international) and any evening or weekend work. Conflicting numbers in the job description are a gap. |
| 4 | **Visa sponsorship** | Whether the company will sponsor a visa or transfer one, any exception path (for example "exceptional candidates reviewed with Legal"), and alternatives the organization uses (an employer of record or contractor setup). |
| 5 | **Ranked must-haves** | No more than six, in priority order, with the one that can never be compromised named first. |
| 6 | **Interview process and time to fill** | The stages, who interviews at each, who makes the final decision, and a target time to fill. |

**Location, travel and visa sponsorship flow downstream.** Once confirmed, they appear in three places, worded the same way: the Role Brief, the job description (in its location section or header: location, work model, travel, and the sponsorship statement if the organization posts one), and the ICP rubric as unscored **knockout checks** that a candidate passes or fails before scoring. Never score or rank on them, and never turn them into proxies for protected characteristics (for example national origin).

**Ask each fact once, in one place.** Every topic has one home: what Gate 0 and the spec cover (pay, location, work model, travel, visa sponsorship, must-haves, interview process and decision maker, level, goals for 30/60/90 days and beyond, calibration) is asked only there, and other steps (the Job Requirement Analysis questions, the brief, the job description) reuse that answer instead of asking again. When an answer changes, change it in its home and let it flow to every document built from it, so they never disagree. Ask one thing per question: for example who the role reports to and its 30/60/90-day goals are separate questions.

For each item record a status: **Confirmed** (the hiring manager said so, or it is in an approved source), **Conflict** (sources disagree, quote both), or **Missing**. Prefill what you can from the job description, intake notes or ATS, and ask only about Conflict and Missing items. Ask at most five questions per round.

An organization can add or change gate items in its company context (for example "level confirmed against the leveling framework" or "headcount approved"). Use the company context's list when it has one.

## The five locked gates

Run them in this order, one at a time. Each is built from the locked one before it, so work done out of order usually gets redone. A gate locks only when its exit criteria are met **and** the recruiter (or the hiring manager, if the company context allows) confirms. Never open the next gate before that, except through an override (below).

1. **Spec.** Built from Gate 0 and Job Requirement Analysis, then ICP Builder.
   Exit: level and IC or manager confirmed against the leveling framework; headcount or opening approval known (or logged as a gap); pay confirmed (or logged as a gap); 90-day deliverables; the few skills that must be exceptional (keep it to two or three: they are the screening bar); the skills that only need to be fine; the weighted ICP rubric approved.
2. **Interview loop.** Built from the locked spec only, with Interview Kit.
   Exit: every 90-day deliverable and every must-be-exceptional skill is tested, ideally twice by different interviewers; every stage maps to something in the spec; the evaluation rubric (scorecard scale and what each score means per criterion) is approved; the panel is named, with each interviewer marked required or droppable; a scorecard deadline is set; a guide exists for each stage.
3. **Job description.** An update of the existing job description, not a rewrite: keep every section, sentence, its wording and its formatting (heading levels, bold lead-ins, bullets, order), change only what the locked gates and spec changed or corrected, and add what the intake produced. Add any standard sections the organization's JD template requires that are missing, using its approved standard text (company overview, values, notices) where the company context gives it. No new intake questions. List every change for the reviewer.
   Exit: every must-be-exceptional skill is visible in the goals or minimum requirements; location, work model, travel, visa sponsorship and interview process match Gate 0; nothing in it contradicts the spec; recruiter and hiring manager approve the copy. Follow the company context for which sections every JD holds and their order.
4. **Market map.** Built from the locked spec, with Sourcing Strategy.
   Exit: rings or tiers of target companies and pools, searches in three widths, a channel checklist, and a target number of qualified prospects for the search (set per role, never defaulted).
5. **Outreach.** Built from the market map and JD, with Outreach Writer.
   Exit: a first touch and a follow-up for each priority prospect, each hook verified or flagged, and the recruiter has reviewed every draft. Nothing is sent by this skill.

**Labels.** Label claims **[read]** (taken from a source), **[inferred]** (your reading) or **[unclear]** (needs confirming). Flag gaps plainly and log each accepted gap once.

**Changing a locked gate.** If a later gate would break a locked one (for example the JD needs a must-have the spec doesn't have), stop and ask before reopening it. When a locked gate does change, list every later gate it affects and update them in the same pass, then re-lock each and note the change in the change log.

## Overrides (out-of-order work)

Recruiters sometimes need to move early (an impatient hiring manager, a hot prospect). Holding the line is the default, but the recruiter owns the call.
- When asked to skip ahead, say which gate is open and what is still missing, name the concrete risk of skipping, and offer the in-order path. Do not produce the out-of-order work in that same reply.
- Only produce it after the recruiter explicitly accepts the skip ("override", "accept the gap", "do it anyway").
- Log the override once as an accepted gap: what was skipped, what was built early, the risk, and the date.
- Mark every early output "PROVISIONAL: built before <gate> locked" at the top. When the skipped gate locks, re-check the provisional output against it and list what changes.
- Overrides never lift the guardrails: early outreach is still a draft, never sent.

## Missing tools

If a step needs a connector or skill that isn't available (an ATS, a compensation lookup, a document store), say so once at the point of need, do the step by hand when you can, and never invent a value a tool would have supplied. A missing pay band is logged as a gap, not guessed. If no document connector is available, output each locked gate as Markdown for the recruiter to paste.

## The intake document

Keep one intake document per req, in the place the team uses for role documents (a folder of files, a Notion page with subpages, or a Google Drive folder). It holds, in order:

1. The status line.
2. The intake gate: the six items with status, value and source.
3. Links to the five gates' outputs (or the outputs themselves), each with its lock date, accepted gaps and overrides.
4. The change log.

Link the intake document from the job in the ATS if the ATS allows it, so anyone covering the req can find it.

**Who sees what.** Spec, interview loop and job description can usually be shared with the hiring team. The intake gate covers pay, so share it only with recruiting and the hiring manager and above, unless the range is already public on the posting. The market map and outreach name prospects, so keep them within recruiting. Follow the company context if it sets different rules.

## Role files (saving and loading)

Use the same role folder as the rest of the toolkit: `roles/<job-slug>/`, with `intake-gates.md` for the intake document next to `role-brief.md`, `icp-rubric.md` and `interview-kit.md`. If the user keeps role documents in Notion or Google Drive and a connector is available, save there instead: one folder (Drive) or one page with subpages (Notion) per job. Ask where before saving, update existing documents rather than making duplicates, and never share anything without the user's go-ahead. If you cannot write files, offer the document as a download or as text to copy.

## Company context and ATS

**Company context.** If a filled-in company context is available, apply its gate list, approval rules, sharing rules, leveling framework and interview standards. Follow the company context on where pay figures may appear (for example "posted in the job description for every US-based role"); where it says nothing, keep figures to the ATS and the job description where posting is required.

**Applicant tracking system (ATS).** This skill works with any ATS, or none. Read the job, its interview plan and its hiring team when a connector is available, and use stage names exactly as the ATS shows them. Before writing anything back to the ATS, show the user exactly what will change and wait for their go-ahead.

## Guardrails

- Every gate item and criterion must be job-related. Never record or suggest criteria based on age, gender, race, ethnicity, religion, disability, pregnancy, marital or family status, sexual orientation, national origin or any other protected characteristic, or proxies for them.
- Mark guesses as Inferred. Never invent a pay range, a decision maker or a hiring manager's answer.
- The gates protect the search; they never decide on a candidate.
