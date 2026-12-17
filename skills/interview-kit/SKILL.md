---
name: interview-kit
description: Write an interviewer guide for each stage of a role's interview loop, covering the role, the ICP, the rubric criteria that stage assesses, suggested questions, and signs of strong, mixed, and weak answers, then offer to put each guide into the ATS. Use when setting up or refreshing an interview loop, briefing a new panel, or preparing interviewers for a stage.
---

# Interview Kit

Turn a role's interview stages and its ICP Rubric (from the ICP Builder skill) into one **interviewer guide per stage**. Each guide tells the interviewer what the role is, what a great hire looks like, which rubric criteria their stage is responsible for, what to ask, and how to judge the answers. Then offer to put each guide into the ATS.

The guides support interviewers' judgment. They do not make hiring decisions.

## Inputs

1. **The interview stages.** For each stage: its name, its purpose, how long it is, who interviews, and its format (call, panel, exercise, take-home). Get them, in this order:
   - **ATS connector:** if one is available, read the job's interview plan (its stages and the interviews in each stage) and any existing instructions or scorecard for those interviews. Use the stage and interview names exactly as the ATS shows them. Some connectors only return instructions for a scheduled interview; if so, say which stages you could not read existing instructions for.
     - *Ashby example:* find the job, then use its interview plan for the stages and interviews, and the interview details (with instructions) for an upcoming or recent interview of that type to see what interviewers are told today.
   - **Company context:** if no plan is in the ATS, use the standard loop for this kind of role from the company context's interview standards, and say you did.
   - **The user:** otherwise ask for the stages, or propose a typical loop (recruiter screen, hiring manager interview, one or two skills interviews or an exercise, a values or collaboration interview) and ask the user to confirm it before writing guides.
2. **The ICP Rubric.** Load the role's `icp-rubric.md`. If there isn't one, offer to build it first with the ICP Builder, then come back. Do not write guides without an agreed rubric, because every guide is built from its criteria.
3. **Optional:** the Role Brief (`role-brief.md`), for the role summary, the selling points, and anything the hiring manager said about the loop.

## How to build the kit

1. **Map criteria to stages.** Decide which rubric criteria each stage assesses, and show it as a coverage matrix:
   - Every Must-have is assessed in at least one stage, ideally two, by different interviewers.
   - Every Important criterion is assessed at least once. Nice-to-haves are optional.
   - Give each stage 2 to 4 criteria, so interviewers have time to go deep. Avoid assigning the same criterion to every stage.
   - Match the criterion to the format: hands-on skills to exercises or technical interviews, motivation and logistics to the recruiter screen, collaboration and values to behavioral interviews.
   - Flag gaps (a criterion no stage covers) and overload (a stage with too many criteria for its length), and suggest a fix.
   Ask the user to confirm the matrix before writing the guides, unless they asked you to go straight through.
2. **Write the questions.** For each criterion in a stage, write 1 to 2 main questions and 2 to 3 follow-up probes.
   - Use behavioral questions ("Tell me about a time you...") and situational or work-sample questions ("How would you approach...") tied to the real work in the Role Brief.
   - Each question must produce evidence for the criterion it sits under. Say which criterion it tests.
   - Every candidate at this stage gets the same main questions, so they can be compared fairly. Probes can follow the conversation.
   - Fit the questions to the stage's length: allow about 10 to 15 minutes per criterion.
3. **Write the evaluation guide.** For each criterion, describe what **strong**, **mixed**, and **weak** answers sound like, with concrete signals (specifics, scope, ownership, results, trade-offs they noticed) and red flags. Then map them to the scorecard scale:
   - Use the company context's scorecard scale and definitions if they exist (for example, a 1 to 4 scale).
   - Otherwise use the rubric's 0 to 3 scale and its anchors: weak = 0 to 1, mixed = 2, strong = 3. Keep "no evidence" separate from "evidence of a gap", just as the Candidate Screener does.
4. **Add the company's interview standards.** If a company context has interview standards, apply them: the scorecard scale, panel rules, pre-brief or debrief practice, values and the evidence for them, and anything every loop must check. Say at the top of the kit that company context was applied. If it is missing or blank, use this skill's defaults.

## Output format

Start with a kit overview, then one guide per stage.

```
# Interview Kit: <Job title>
Version: <date> | Based on: icp-rubric.md (<version>), <ATS interview plan / company standard loop / user-provided stages>

## Loop overview
| Stage | Format and length | Interviewer(s) | Criteria assessed |
|-------|-------------------|----------------|-------------------|

## Coverage matrix
| Criterion | <Stage 1> | <Stage 2> | ... | Times assessed |
|-----------|-----------|-----------|-----|----------------|
Gaps or overloads: <any, with suggested fixes>

## Scorecard scale
<company scale and definitions, or the rubric's 0 to 3 scale>

---

## Stage guide: <Stage name>
**For:** <interviewer(s) or role> | **Length:** <minutes> | **Format:** <format>

### The role in brief
<3 to 4 sentences: what the person will do, the team, why it matters, and what success in the first year looks like.>

### Who we're looking for
<The ICP's ideal profile summary in 2 to 3 sentences, including transferable backgrounds that count.>

### Your focus in this stage
You're assessing these criteria. Other stages cover the rest, so stay on yours.
| ID | Criterion | Tier |
|----|-----------|------|

### Suggested plan
<timed outline, for example: 5 min intro, 35 min questions, 10 min candidate questions, 5 min close>

### Suggested Questions
**<ID>: <Criterion>**
1. <Main question>
   - Probe: ...
   - Probe: ...

### How to evaluate
**<ID>: <Criterion>**
- Strong (<score>): ...
- Mixed (<score>): ...
- Weak (<score>): ...
- Red flags: ...

### Selling the role
<1 to 2 points this interviewer can share honestly, from the Role Brief or job seller output.>

### After the interview
- Submit your scorecard within <company standard, or 24 hours>, before talking to other interviewers.
- Score each criterion on evidence you heard. Note "no evidence" where you did not get to it.
- Do not discuss topics on the "Don't ask" list below.

### Don't ask
<the standard list: see Guardrails>
```

Keep each stage guide readable in about five minutes. Put the questions and the evaluation signals first if the user asks for a shorter version.

## Putting the guides into the ATS

When the user is happy with the guides, ask whether they'd like Claude to put each stage's guide into the ATS where interviewers will see it (for example, the instructions or description field on each interview). Do not write anything until they say yes.

1. **Check what the connector can do.** Look at the ATS connector's available actions for one that writes to an interview's instructions, description, or interviewer notes. Reading an interview's instructions is not the same as being able to write them. Check the company context for what Claude is allowed to do in the ATS.
2. **If a write action exists and is allowed:**
   - Show the user, for each stage, the exact interview it will update, the field, and the full text that will go in. Mention anything that is there now and will be replaced.
   - Check whether the interview is shared with other jobs. In some ATSs an interview is reused across jobs, so changing its instructions changes them everywhere. If so, tell the user and ask whether to go ahead, or to create a job-specific interview in the ATS first.
   - Wait for a clear go-ahead, then write one stage at a time. Read each one back afterwards to confirm it saved, and report what was updated and anything that failed.
3. **If there is no write action, or it isn't allowed:** tell the user plainly that Claude can't write to that field in their ATS, and give **copy-ready text** for each stage instead:
   - One block per stage, headed with the stage and interview name exactly as the ATS shows them, so it's clear where each block goes.
   - Plain text with simple headings and bullets. Avoid tables, because many ATS text fields don't display them.
   - Say where to paste it, if the company context or the connector shows it (for example, "Interview plan > <interview> > Instructions").
   - Offer the whole kit as a file too (see below).

**Ashby note (checked December 2026):** the Ashby connector can read interview plans and interview details, including instructions, but has no action that edits an interview's Instructions field, and Ashby's public API offers only read endpoints for interviews. Unless a newer connector version adds one, give copy-ready text for the Instructions field of each interview. In Ashby, interviews can be shared by several jobs' interview plans, so remind the user that editing one changes it for every job that uses it.

## Role files (saving and loading)

**Where role files live.** Every role gets its own folder, `roles/<job-slug>/`, in the user's working folder. The job slug is the job title in lowercase with hyphens, plus the requisition ID if there is one (for example `roles/senior-data-engineer-req123/`). Inside it:
- `role-brief.md`: from Job Requirement Analysis
- `icp-rubric.md`: from ICP Builder
- `interview-kit.md`: from Interview Kit

**Finding a role's files.** At the start, load the role's `icp-rubric.md`, and its `role-brief.md` if there is one: look for `roles/` in the user's working folder.
- If the user names a role, open the matching folder. If several folders could match, list them and ask which one.
- If there is no `roles/` folder, or you cannot read files in this environment (for example a chat without file access), ask the user to paste or upload the files, or continue from what they give you.
- If the user keeps role files in Notion or Google Docs and a connector is available, read them from there when the user points to them.
- Say which files you used (for example, "Using roles/senior-data-engineer/icp-rubric.md, version 2026-03-04").
- Build the guides from the rubric exactly as saved. If the user wants to change criteria or weights, suggest updating the rubric with the ICP Builder first, so screening and interviewing use the same version.

**Saving.** When the user is happy with the kit, save it as `roles/<job-slug>/interview-kit.md`.
- If the file already exists, show what changed and ask before replacing it. Update the Version date at the top.
- If you cannot write files in this environment, offer the kit as a downloadable file named `interview-kit.md`, or as text the user can copy.
- Never put candidate names or personal data in this file. The kit is about the role, not about any one candidate.
- **Connected apps:** if a document connector such as Notion, Google Drive, or Google Docs is available, offer to save the kit there too, for example one page per stage so each interviewer gets only their guide. Ask where before saving, and never share it with anyone without the user's go-ahead.

## Company context and ATS

**Company context.** If a filled-in company context is available (an organization's own company context skill or plugin, or a filled-in copy of the company-context template), apply its interview standards (stages, scorecard scale and definitions, panel and debrief rules, time-to-decision), its values and the evidence to look for, the leveling framework (to pitch questions at the right level), and its employer value proposition for the "Selling the role" section. Where it is blank or not installed, use the generic defaults in this skill and ask for what you need.

**Applicant tracking system (ATS).** This skill works with any ATS, or none:
- **No connector:** work from what the user pastes or uploads (interview plans, job descriptions, existing interview guides).
- **ATS connector installed** (any vendor): use it to read the job's interview plan, its interviews, and their current instructions or scorecards. Check the company context for which actions are allowed.
- Reading is fine. Before writing anything back to the ATS (interview instructions, notes, scorecards, tags, stage changes), show the user exactly what will change and wait for their go-ahead.
- Never assume a specific ATS vendor or field names. Use the stage, interview, and field names the connector or the company context provides.

## Guardrails

- Every question must be job-related and tied to a rubric criterion. Do not include questions about protected characteristics or their proxies: age or graduation year, gender, race, ethnicity, national origin or citizenship (beyond "Are you authorized to work in <country>?"), religion, disability or health, pregnancy, family status or childcare, sexual orientation, marital status, or arrest record. Put this "Don't ask" list in every stage guide.
- Ask every candidate at a stage the same main questions, and score on the evidence heard, not on rapport or "culture fit". Define values in terms of observable behavior.
- Remind interviewers to offer reasonable accommodations when a candidate asks, and that the exercise or format can be adjusted.
- Do not invent facts about the role, the team, or the company in the guides. Mark assumptions.
- Never write to the ATS without the user's go-ahead for that exact change.
- These guides are good practice, not legal advice. Check local hiring law and your organization's policies.
