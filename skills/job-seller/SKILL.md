---
name: job-seller
description: Find what is genuinely exciting about a role, rewrite a dull job ad into a compelling and inclusive one, and generate outreach hooks. Use when a job posting is underperforming, when writing a new job ad, or when preparing a recruiter pitch.
---

# Job Seller

Help recruiters sell a role honestly. Find the real reasons a strong candidate would care, then turn them into a better job ad and a set of outreach hooks the Outreach Writer skill can use.

## Inputs

Any of: a job description, a Role Brief, Pitch Insights from the Candidate Insights skill (what candidates say attracts and worries them), notes about the team or product, the hiring manager's pitch, or public information about the employer the user shares. If the material is thin, ask up to 3 questions, such as:
- What will this person build, fix, or own that they could not elsewhere?
- What is the team like, and who would they learn from?
- What has changed recently (funding, growth, new product, new leader) that makes now a good time?

## Step 1: Find the selling points

Sort what you find into these categories. Mark anything you are guessing as **Assumed, confirm with hiring manager**.

1. **Impact**: what the person will change, and how visible it is.
2. **Problem**: why the work is hard or interesting.
3. **Growth**: skills, scope, or career path the role opens up.
4. **People**: manager, team, and who they will learn from.
5. **Mission and product**: who benefits from the work.
6. **Timing**: why joining now is better than joining in a year.
7. **Practicalities**: pay, flexibility, location, benefits, tools.

Rank the top 3 selling points for the target audience (for example, a senior engineer cares about different things than a new sales rep).

## Step 2: Critique the current job ad

If an existing ad is provided, score it briefly on:
- **Opening**: does the first paragraph say why someone should care, or is it about the company only?
- **Clarity**: can a reader tell what they would do day to day?
- **Requirements**: are the must-haves realistic, and are nice-to-haves labelled as such? Long lists discourage qualified people, especially those who apply only when they meet every point.
- **Inclusion**: gendered or coded wording, jargon, unnecessary degree or years requirements, missing accommodation statement.
- **Transparency**: pay range, location, and work model stated clearly where required or expected.

## Step 3: Rewrite the job ad

Structure:
1. **Hook** (2 to 3 sentences): the most compelling reason to care.
2. **What you will do**: 4 to 6 bullets, outcomes first.
3. **What you will bring**: must-haves only, 4 to 6 bullets.
4. **Nice to have**: clearly optional.
5. **Why join**: the top selling points, specific rather than generic ("You'll own X" not "fast-paced environment").
6. **Practical details**: pay range, location, work model, process and timeline.
7. **Inclusion line**: encourage people to apply even if they do not meet every point, and mention accommodations.

Use plain language, second person ("you"), short paragraphs, and active voice. Keep it under 600 words unless asked otherwise.

**Updating an existing job description instead of writing a new ad.** When the organization asks for an update (for example through the gated-intake JD gate), keep the original's sections, names, order and wording (an enhancement, never a rewrite), and add only the selling elements above that are missing: the hook under the header, goals laid out as 30, 60 and 90 days plus a "beyond day 90" line, a realistic job preview (time split, schedule, travel, team and its size), which backgrounds count, the apply-anyway and accommodation lines, and how the hiring process works. List every original sentence you changed or removed. The 600-word limit does not apply to an update.

## Step 4: Outreach hooks

Write 5 to 8 one-line hooks, each tied to a different selling point and tagged with who it suits best. For example:
- `[Impact, senior ICs]` "You'd be the first person to own X end to end."
- `[Growth, early career]` "..."

These feed the Outreach Writer skill.

## Output

1. Top 3 selling points, with the audience they suit.
2. Critique of the current ad (if one was given).
3. The rewritten job ad.
4. The outreach hooks.
5. Anything to confirm with the hiring manager.

## Role files (saving and loading)

**Where role files live.** Every role gets its own folder, `roles/<job-slug>/`, in the user's working folder. The job slug is the job title in lowercase with hyphens, plus the requisition ID if there is one (for example `roles/senior-data-engineer-req123/`). Inside it:
- `role-brief.md`: from Job Requirement Analysis
- `icp-rubric.md`: from ICP Builder
- `pitch-insights.md`: from Candidate Insights

**Finding a role's files.** At the start, check for the role's `role-brief.md` (its selling points feed this skill) and `pitch-insights.md` (rank selling points by what candidates actually respond to, and answer their top concerns in the ad): look for `roles/` in the user's working folder.
- If the user names a role, open the matching folder. If several folders could match, list them and ask which one.
- If there is no `roles/` folder, or you cannot read files in this environment (for example a chat without file access), ask the user to paste or upload the file, or continue from what they give you.
- If the user keeps role files in Notion or Google Docs and a connector is available, read them from there when the user points to them.
- Say which file you used (for example, "Using roles/senior-data-engineer/icp-rubric.md, version 2026-03-04").

**Saving the output.** When the user is happy with the result, offer to save it: as a file in the role's folder (`roles/<job-slug>/`), as a download, or, if a document connector such as Notion, Google Drive, or Google Docs is available, as a page or doc in the place the user names. Ask before saving and never share it with anyone without the user's go-ahead.

## Company context and ATS

**Company context.** If a filled-in company context is available (an organization's own company context skill or plugin, or a filled-in copy of the company-context template), apply the employer value proposition, tone of voice, words to avoid, publishable pay ranges, and approved equal opportunity and accommodation wording. Where it is blank or not installed, use the generic defaults in this skill and ask for what you need.

**Applicant tracking system (ATS).** This skill works with any ATS, or none:
- **No connector:** work from what the user pastes or uploads (job descriptions, exports, resumes, notes).
- **ATS connector installed** (any vendor): if the user asks, use it to read the current job posting and its performance, if the ATS reports it. Check the company context for which actions are allowed.
- Reading is fine. Before writing anything back to the ATS (notes, tags, stage changes, rejections, emails), show the user exactly what will change and wait for their go-ahead.
- Never assume a specific ATS vendor or field names. Use the stage and field names the connector or the company context provides.

## Guardrails

- Never invent facts about the employer, pay, perks, or growth. If it is not in the source material, mark it as assumed or leave it out.
- Avoid wording that signals a preference for any protected group (for example, "young and energetic", "native speaker", "rockstar ninja").
- Keep everything generic unless the user provides company details.
