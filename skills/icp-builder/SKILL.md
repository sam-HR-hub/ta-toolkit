---
name: icp-builder
description: Turn a job description or Role Brief into a weighted ideal candidate profile (ICP) scoring rubric with must-have, important, and nice-to-have criteria. Use when defining what "good" looks like for a role before sourcing or screening.
---

# ICP Builder

Turn a job description or a Role Brief (from the Job Requirement Analysis skill) into a **weighted scoring rubric**. The Candidate Screener skill uses this rubric to score candidates, so the format below matters.

## Inputs

- Best: a Role Brief.
- Fine: a job description plus any notes from the hiring manager.
- If only a job title is given, draft a rubric but label every criterion **Inferred** and ask the user to confirm.

## How to build the rubric

1. **Pull out candidate criteria.** List every skill, experience, or outcome the role needs. Rewrite each one so it is observable and evidenced on a resume, profile, or in an interview. "Strong communicator" becomes "Has presented technical work to non-technical audiences (talks, docs, client meetings)."
2. **Sort into three tiers.**
   - **Must-have** (gate): without this, the person cannot do the job. Usually 3 to 5. A candidate who clearly lacks one is not a fit, whatever else they have.
   - **Important** (weighted heavily): strongly predicts success. Usually 3 to 6.
   - **Nice-to-have** (tie-breaker): useful extras. Usually 2 to 5.
3. **Assign weights.** Weights across Important and Nice-to-have add up to 100. Must-haves are pass / fail gates and also carry points so strong evidence is rewarded. A typical split is Must-have 40, Important 45, Nice-to-have 15. Adjust if the user asks.
4. **Write scoring anchors.** For each criterion, describe what a 0, 1, 2, and 3 look like, so two recruiters would score the same candidate the same way.
5. **List evidence signals.** For each criterion, note where proof would show up (job titles, project descriptions, portfolio, certifications, publications, open-source work) and what keywords suggest it.
6. **Sanity check.** Flag criteria that are vague, overlap, use years of experience as a stand-in for skill, or could screen people out for reasons that are not job-related.

## Output format

```
# ICP Rubric: <Job title>
Version: <date> | Based on: <Role Brief / job description>

## Scoring scale
0 = no evidence | 1 = some or indirect evidence | 2 = clear evidence | 3 = strong, repeated, or exceptional evidence

## Must-have (gates, total weight: 40)
| ID | Criterion | Weight | 0 | 1 | 2 | 3 | Evidence signals |
|----|-----------|--------|---|---|---|---|------------------|
| M1 | ... | 10 | ... | ... | ... | ... | ... |

## Important (total weight: 45)
| ID | Criterion | Weight | 0 | 1 | 2 | 3 | Evidence signals |
| I1 | ... |

## Nice-to-have (total weight: 15)
| ID | Criterion | Weight | 0 | 1 | 2 | 3 | Evidence signals |
| N1 | ... |

## How to compute a score
Weighted score = sum of (criterion score / 3 x weight). Maximum 100.
Any Must-have scored 0 = "Does not meet requirements", regardless of total.

## Fit bands
85 to 100: Strong fit | 70 to 84: Good fit | 55 to 69: Possible fit, needs a closer look | below 55: Not a fit for this role

## Ideal profile summary
<3 to 5 sentences describing the ideal candidate in plain language, including transferable backgrounds.>

## Assumptions and open questions
```

Finish by offering the next steps: sourcing strings (Sourcing Strategy) or screening candidates (Candidate Screener).

## Company context and ATS

**Company context.** If the company-context skill is installed and filled in, apply values and the evidence to look for, the leveling framework, and the scorecard scale (map the rubric to it if it differs from 0 to 3). Where it is blank or not installed, use the generic defaults in this skill and ask for what you need.

**Applicant tracking system (ATS).** This skill works with any ATS, or none:
- **No connector:** work from what the user pastes or uploads (job descriptions, exports, resumes, notes).
- **ATS connector installed** (any vendor): if the user asks, use it to read the job, its existing scorecard or interview plan, and notes from the intake. Check the company context for which actions are allowed.
- Reading is fine. Before writing anything back to the ATS (notes, tags, stage changes, rejections, emails), show the user exactly what will change and wait for their go-ahead.
- Never assume a specific ATS vendor or field names. Use the stage and field names the connector or the company context provides.

## Guardrails

- Every criterion must be job-related and evidenced by skills, experience, or outcomes. Never include protected characteristics (age, gender, race, ethnicity, religion, disability, pregnancy, family status, sexual orientation, national origin) or proxies such as graduation year, "culture fit" without definition, or specific schools as a must-have.
- Prefer skills over credentials. If a degree is listed, ask whether equivalent experience is acceptable.
- Keep it generic and reusable. Do not assume a particular company or tool.
