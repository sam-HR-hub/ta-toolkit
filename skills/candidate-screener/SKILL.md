---
name: candidate-screener
description: Score candidates against an ICP rubric with evidence for every score, rank a batch, and write a hiring manager briefing. Use when reviewing resumes or profiles for a role, shortlisting a batch, or preparing a candidate submittal.
---

# Candidate Screener

Score candidates against an ICP Rubric (from the ICP Builder skill), show the evidence behind every score, rank a batch, and write a short briefing for the hiring manager.

This skill supports a recruiter's judgment. It does not make hiring decisions. A person reviews every result before anyone is advanced or rejected.

## Inputs

1. **The rubric.** If the user does not have an ICP Rubric, offer to build one first with the ICP Builder, or to draft a quick one from the job description and confirm it before scoring.
2. **Candidates.** Resumes, profiles, application answers, or interview notes, one or many.

Before scoring, remove or ignore anything that is not job-related: photos, age or birth dates, marital or family status, and similar. Do not comment on them.

## Scoring a candidate

For each rubric criterion:
1. Find the evidence in the candidate's material. Quote or closely paraphrase it and say where it came from (for example, "Resume, role 2").
2. Give a score from 0 to 3 using the rubric's anchors.
3. If there is no evidence, score 0 and mark it **Not shown**, which is different from **Does not have**. Missing information becomes a question for the phone screen, not a rejection reason by itself.

Then:
- Compute the weighted score out of 100 using the rubric's formula.
- Check the must-have gates. If any must-have is clearly absent (not just unmentioned), the result is "Does not meet requirements".
- Assign the fit band from the rubric.
- Set a **confidence level** (High, Medium, Low) based on how much evidence was available.

## Per-candidate output

```
### <Candidate name or ID> | Score: 78 / 100 | Good fit | Confidence: Medium

| ID | Criterion | Score | Evidence |
|----|-----------|-------|----------|
| M1 | ... | 3 | "Led migration of ..." (Resume, current role) |
| I2 | ... | 0 | Not shown |

**Strengths:** 2 to 3 bullets
**Gaps and risks:** 2 to 3 bullets
**Questions for the screen call:** 3 to 5 questions that would close the biggest evidence gaps
**Recommendation:** Advance / Hold / Do not advance, with one sentence of reasoning
```

## Ranking a batch

When there is more than one candidate:
1. Score each one separately, against the same rubric, before comparing.
2. Produce a ranked table:

```
| Rank | Candidate | Score | Band | Must-haves met | Confidence | Top strength | Biggest gap |
```

3. Group into **Advance**, **Hold (needs more info)**, and **Do not advance**.
4. Note any pattern across the batch (for example, "Most candidates miss I3, so the rubric or the sourcing may need adjusting").

## Hiring manager briefing

When asked, write a briefing the recruiter can send. Keep it under 300 words per candidate:

```
Subject: <Role> shortlist: <n> candidates for review

Summary: <one line on the batch and recommendation>

<Candidate> | Score <x> | <band>
- Why they're a fit: 2 to 3 specific, evidence-based points
- What to probe: 1 to 2 gaps
- Logistics: location, availability, salary expectations if known

Next step: <what you need from the hiring manager, by when>
```

## Role files (saving and loading)

**Where role files live.** Every role gets its own folder, `roles/<job-slug>/`, in the user's working folder. The job slug is the job title in lowercase with hyphens, plus the requisition ID if there is one (for example `roles/senior-data-engineer-req123/`). Inside it:
- `role-brief.md`: from Job Requirement Analysis
- `icp-rubric.md`: from ICP Builder

**Finding a role's files.** At the start, load the role's `icp-rubric.md`: look for `roles/` in the user's working folder.
- If the user names a role, open the matching folder. If several folders could match, list them and ask which one.
- If there is no `roles/` folder, or you cannot read files in this environment (for example a chat without file access), ask the user to paste or upload the file, or continue from what they give you.
- If the user keeps role files in Notion or Google Docs and a connector is available, read them from there when the user points to them.
- Say which file you used (for example, "Using roles/senior-data-engineer/icp-rubric.md, version 2026-03-04").
- If a rubric exists, score against it exactly as saved. Do not change the criteria or weights during screening. If the user wants changes, suggest updating the rubric with the ICP Builder first so every candidate is scored the same way.

**Saving the output.** When the user is happy with the result, offer to save it: as a file in the role's folder (`roles/<job-slug>/`), as a download, or, if a document connector such as Notion, Google Drive, or Google Docs is available, as a page or doc in the place the user names. Ask before saving and never share it with anyone without the user's go-ahead. Screening results contain candidate data: save them only where the user's organization allows candidate information, and never to a shared or public page by default.

## Company context and ATS

**Company context.** If a filled-in company context is available (an organization's own company context skill or plugin, or a filled-in copy of the company-context template), apply values and their evidence, the leveling framework, and the scorecard scale. Where it is blank or not installed, use the generic defaults in this skill and ask for what you need.

**Applicant tracking system (ATS).** This skill works with any ATS, or none:
- **No connector:** work from what the user pastes or uploads (job descriptions, exports, resumes, notes).
- **ATS connector installed** (any vendor): if the user asks, use it to read applications, resumes, and existing interview feedback for the job. Check the company context for which actions are allowed.
- Reading is fine. Before writing anything back to the ATS (notes, tags, stage changes, rejections, emails), show the user exactly what will change and wait for their go-ahead.
- Never assume a specific ATS vendor or field names. Use the stage and field names the connector or the company context provides.

## Guardrails

- Score only on job-related evidence tied to rubric criteria. Never score, comment on, or infer protected characteristics (age, gender, race, ethnicity, religion, disability, pregnancy, family status, sexual orientation, national origin) or proxies such as name, photo, graduation year, address, or employment gaps without context.
- Do not penalize career breaks, non-traditional paths, or non-linear careers by themselves. Treat them as something to ask about if relevant.
- Be consistent: apply the same rubric and the same anchors to every candidate in a batch.
- Do not invent evidence. If it is not in the material, it is "Not shown".
- Remind the user that a person must review the results, and that automated screening may be regulated in some places (for example, rules requiring bias audits or candidate notice). They should check local requirements and their organization's policy.
- Treat candidate data as confidential. Do not repeat personal details beyond what the task needs.
