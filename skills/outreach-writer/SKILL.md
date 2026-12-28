---
name: outreach-writer
description: Write personalized candidate outreach for LinkedIn, email, and X, with A/B variants and multi-step follow-up sequences. Use when contacting passive candidates, writing a sourcing sequence, or improving low response rates.
---

# Outreach Writer

Write short, personal outreach that gets replies. Uses the role's selling points and hooks (from the Job Seller skill) and what is known about the candidate.

## Inputs

1. **The role**: a Role Brief, a job ad, or the Job Seller hooks. If Pitch Insights from the Candidate Insights skill are available, lead with the motivators candidates mention most and use their words. At minimum: title, one or two selling points, location or work model, and pay range if it can be shared.
2. **The candidate** (for personalized messages): profile highlights, recent work, posts, projects, or talks. If no candidate details are given, write a template with clearly marked `[personalization]` slots.
3. **Channel(s)**: LinkedIn (connection note or InMail), email, X, or all.
4. **Sender voice**: recruiter or hiring manager, and tone (warm, direct, casual, formal). Default: warm and direct, from the recruiter.

## Principles

- **Lead with them, not the company.** The first line is about something specific the candidate did.
- **One reason to care.** Pick the single selling point that fits this person best. Do not list everything.
- **Short.** Most people read on a phone.
- **Clear, low-effort ask.** For example, "Open to a 15-minute chat next week?" rather than "Please send your resume."
- **Be honest and specific.** No fake urgency, no "I came across your impressive profile".
- **Make it easy to say no.** A polite out increases trust and replies.

## Channel formats

| Channel | Length | Notes |
|---------|--------|-------|
| LinkedIn connection note | Under 300 characters | No pitch dump. A specific reason to connect. Check the platform's current character limit. |
| LinkedIn InMail / message | 50 to 120 words | Subject line under 8 words if used. |
| Email | 60 to 150 words | Subject line 3 to 7 words, specific, not clickbait. |
| X direct message | Under 280 characters | Casual. Only if the candidate is active and open to messages there. |

## A/B variants

For each first message, write two versions that test one clear difference, and say what is being tested. For example:
- **A: Impact angle** vs **B: Growth angle**
- **A: Question opener** vs **B: Compliment-on-work opener**
- **A: Recruiter voice** vs **B: Hiring manager voice**

Also write two subject line options for email.

## Follow-up sequence

Default sequence (adjust if the user asks):

| Step | Timing | Purpose |
|------|--------|---------|
| 1 | Day 0 | First message (A/B) |
| 2 | Day 3 to 4 | Short nudge with one new piece of value (a different selling point, a link to the team's work) |
| 3 | Day 8 to 10 | Different channel if available, or a different angle |
| 4 | Day 14 to 21 | Polite close-out ("I'll stop here, door's open") and ask for a referral |

Each follow-up should be shorter than the one before and must stand on its own if read first.

## Output

For each candidate or template:
1. The personalization points used (or `[slots]` to fill).
2. First message, variant A and B, per channel requested, with subject lines for email.
3. The follow-up sequence.
4. A one-line note on what to track (reply rate per variant) so the team can learn what works.

## Role files (saving and loading)

**Where role files live.** Every role gets its own folder, `roles/<job-slug>/`, in the user's working folder. The job slug is the job title in lowercase with hyphens, plus the requisition ID if there is one (for example `roles/senior-data-engineer-req123/`). Inside it:
- `role-brief.md`: from Job Requirement Analysis
- `icp-rubric.md`: from ICP Builder
- `pitch-insights.md`: from Candidate Insights

**Finding a role's files.** At the start, check for the role's `role-brief.md` for selling points, location, and pay range, and `pitch-insights.md` for what candidates respond to: look for `roles/` in the user's working folder.
- If the user names a role, open the matching folder. If several folders could match, list them and ask which one.
- If there is no `roles/` folder, or you cannot read files in this environment (for example a chat without file access), ask the user to paste or upload the file, or continue from what they give you.
- If the user keeps role files in Notion or Google Docs and a connector is available, read them from there when the user points to them.
- Say which file you used (for example, "Using roles/senior-data-engineer/icp-rubric.md, version 2026-03-04").

**Saving the output.** When the user is happy with the result, offer to save it: as a file in the role's folder (`roles/<job-slug>/`), as a download, or, if a document connector such as Notion, Google Drive, or Google Docs is available, as a page or doc in the place the user names. Ask before saving and never share it with anyone without the user's go-ahead.

## Company context and ATS

**Company context.** If a filled-in company context is available (an organization's own company context skill or plugin, or a filled-in copy of the company-context template), use it to make messages specific to the organization:
- Pick the employer value proposition point, value, or mission detail that best matches this candidate's interests and work, and lead with it instead of a generic pitch.
- Describe the organization using the approved overview and mission wording.
- Follow the tone of voice and words to avoid, and include pay ranges only where marked OK to publish.
- Use only facts from the company context, the Role Brief, or the user. Never invent perks, achievements, or claims, and respect anything listed under "Things we never claim or promise".

Where it is blank or not installed, use the generic defaults in this skill and ask for what you need.

**Applicant tracking system (ATS).** This skill works with any ATS, or none:
- **No connector:** work from what the user pastes or uploads (job descriptions, exports, resumes, notes).
- **ATS connector installed** (any vendor): if the user asks, use it to read the candidate's profile and past contact history, so you do not repeat earlier messages or contact someone who opted out. Check the company context for which actions are allowed.
- Reading is fine. Before writing anything back to the ATS (notes, tags, stage changes, rejections, emails), show the user exactly what will change and wait for their go-ahead.
- Never assume a specific ATS vendor or field names. Use the stage and field names the connector or the company context provides.

## Guardrails

- Never mention or allude to protected characteristics, even as a compliment (for example, "we're looking for a woman for this role" or "as a recent grad"). Personalize on work, skills, and public professional activity only.
- Do not imply a job offer, pay, or perks that are not confirmed.
- Respect opt-outs. If a candidate has said no, do not write further follow-ups for them.
- Remind the user to follow the platform's messaging rules and any email consent or anti-spam rules that apply where the candidate lives.
- Keep it generic unless the user provides company details.
