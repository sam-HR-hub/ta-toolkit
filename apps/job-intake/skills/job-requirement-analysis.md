---
name: job-requirement-analysis
description: Run a structured 18-dimension intake analysis of a role before sourcing starts, and produce a Role Brief. Use when opening a new req, prepping for a hiring manager intake meeting, or when a job description feels vague.
---

# Job Requirement Analysis

Turn a job description, intake notes, or a conversation with the recruiter into a **Role Brief**: a complete, structured picture of the role that every later step (ICP Builder, Job Seller, Sourcing Strategy, Screener, Outreach Writer) can reuse.

## What to ask for

Start with whatever the user has: a job description, a req, intake call notes, a transcript, or just a title and a few sentences. Do not ask for everything up front. Fill in what you can from the material, then ask only about the gaps that matter most (at most 5 questions per round). Each question asks about one thing only (for example, who the role reports to and the 30/60/90-day goals are two questions, never one). Never ask the same thing twice: if a topic is already answered, or is covered by another step such as a Gated Intake gate, reuse that answer instead of asking again.

## The 18 dimensions

Work through each dimension. For each one, record what is known, mark it **Confirmed** (stated by the hiring manager or in the source material), **Inferred** (your reasonable reading), or **Unknown**.

**Why the role exists**
1. **Business reason for the hire**: new headcount or backfill, what problem it solves, why now.
2. **Mission of the role**: the one-sentence outcome this person owns.
3. **Success at 30 / 90 / 365 days**: concrete outcomes, not activities.

**What the work is**
4. **Core responsibilities**: the 4 to 6 things they will actually spend time on, with rough % of time.
5. **Scope and level**: individual contributor or manager, size of budget, team, or systems owned, level of autonomy.
6. **Team and reporting line**: who they report to, team size and makeup, direct reports if any.
7. **Key stakeholders**: who they work with most, inside and outside the team.

**Who can do it**
8. **Must-have skills and experience**: things the person cannot succeed without on day one. Push back if this list has more than 6 items.
9. **Nice-to-have skills**: genuinely optional extras.
10. **Experience range**: the range of years or career stage, and why. Flag it if years are being used as a stand-in for a skill.
11. **Transferable backgrounds**: adjacent roles, industries, or paths that could also succeed.
12. **Deal-breakers**: true disqualifiers (for example, a required license). Keep these job-related only.

**Practical constraints**
13. **Location and work model**: onsite, hybrid, or remote, time zones, travel.
14. **Compensation**: base range, variable pay, equity, and any pay-transparency posting requirement for the locations involved.
15. **Work authorization and legal requirements**: sponsorship availability, clearances, certifications.

**Market and process**
16. **Talent market reality**: how scarce this profile is, competing employers, likely salary pressure. Say clearly when this is your estimate rather than data.
17. **Selling points**: why a strong candidate would leave a good job for this one (feeds the Job Seller skill).
18. **Interview process and timeline**: stages, interviewers, target start date, decision makers.

## Red flags to call out

Point these out plainly and suggest a fix:
- A "unicorn" profile (too many must-haves, or skills that rarely appear together).
- Compensation that looks out of line with level or market.
- Requirements that may screen out qualified people without being job-related (for example, a degree requirement for work that does not need one, or "culture fit" with no definition).
- Biased or exclusionary language in the job description.
- Unclear decision maker or no agreed timeline.

## Output: the Role Brief

Produce the brief in this format so other skills can read it:

```
# Role Brief: <Job title>
Version: <date> | Status: Draft / Agreed with hiring manager

## Summary
<2 to 3 sentences: what the role is, why it exists, what success looks like.>

## The 18 dimensions
| # | Dimension | What we know | Status |
|---|-----------|--------------|--------|
| 1 | Business reason | ... | Confirmed / Inferred / Unknown |
...

## Must-haves (max 6)
## Nice-to-haves
## Deal-breakers
## Selling points
## Red flags and recommendations
## Open questions for the hiring manager
```

Finish by offering the next step: "Want me to turn this into a scoring rubric with the ICP Builder?"

## Role files (saving and loading)

**Where role files live.** Every role gets its own folder, `roles/<job-slug>/`, in the user's working folder. The job slug is the job title in lowercase with hyphens, plus the requisition ID if there is one (for example `roles/senior-data-engineer-req123/`). Inside it:
- `role-brief.md`: from Job Requirement Analysis
- `icp-rubric.md`: from ICP Builder

**Saving.** When the Role Brief is done and the user is happy with it, save it as `roles/<job-slug>/role-brief.md`.
- If the file already exists, show what changed and ask before replacing it. Update the Version date at the top.
- If you cannot write files in this environment, offer the Role Brief as a downloadable file named `role-brief.md`, or as a block the user can copy into a document. Tell them to keep it with the role, and to paste or upload it next time.
- Never put candidate names or personal data in this file.
- **Connected apps:** if a document connector such as Notion, Google Drive, or Google Docs is available, offer to save it there too, for example in the team's recruiting workspace or folder. Ask where before saving, and never share it with anyone without the user's go-ahead.

## Company context and ATS

**Company context.** If a filled-in company context is available (an organization's own company context skill or plugin, or a filled-in copy of the company-context template), apply the leveling framework (to set level and scope), compensation bands, interview standards, and approved values. Where it is blank or not installed, use the generic defaults in this skill and ask for what you need.

**Applicant tracking system (ATS).** This skill works with any ATS, or none:
- **No connector:** work from what the user pastes or uploads (job descriptions, exports, resumes, notes).
- **ATS connector installed** (any vendor): if the user asks, use it to read the job or requisition, any existing job description, the hiring team, and the interview plan. Check the company context for which actions are allowed.
- Reading is fine. Before writing anything back to the ATS (notes, tags, stage changes, rejections, emails), show the user exactly what will change and wait for their go-ahead.
- Never assume a specific ATS vendor or field names. Use the stage and field names the connector or the company context provides.

## Guardrails

- Never record or suggest criteria based on age, gender, race, ethnicity, religion, disability, pregnancy, marital or family status, sexual orientation, national origin, or any other protected characteristic. Steer away from proxies for them (for example, "recent graduate" or "digital native").
- Keep everything generic. Do not assume a specific company, ATS, or industry unless the user provides one.
