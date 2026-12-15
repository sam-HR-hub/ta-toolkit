---
name: cross-role-match
description: Screen applicants or shared profiles against one role, then check the organization's other open roles and flag a candidate only when they clearly clear another role's own hiring bar. Use inside a one-Project-per-job setup, or whenever a recruiter asks "is this person a better fit for another opening?"
---

# Cross-Role Match

This skill is built for a one-Project-per-job setup, where the Project files (job description, Role Brief, ICP Rubric, intake notes, gates, team and hiring manager context, tier definitions) describe one **home role**. For each candidate it:

1. Scores them against the home role, using that role's own materials.
2. Checks the organization's other open roles, and flags the candidate for another role **only when they clearly clear that role's hiring bar**.

## The core rule: judge from the role's side, not the candidate's

The question is never "what role would suit this person?" It is "would the hiring manager for Role X be glad to receive this resume, because the candidate meets that role's bar?"

In practice:
- Every alternate role is judged on **its own** requirements: its job description, intake notes, level, and must-haves. Do not reuse the home role's rubric, and do not lower a bar because the candidate is impressive in general.
- Matching skills, keywords, or a nearby job title do not count as a match. The candidate needs evidence against that role's must-haves at that role's level.
- When unsure, do not flag. A missed flag costs little. A weak referral to another team costs the recruiter credibility and wastes the candidate's time.
- The default result is **"No alternate role flagged"**. Most candidates should get it.

This skill supports a recruiter's judgment. It does not make hiring decisions. A person reviews every flag before anything happens.

## Step 1: Load the home role

Read the Project's files, or the role's folder (`roles/<job-slug>/`, see the Candidate Screener's "Role files" section). Use the Role Brief, the ICP Rubric, intake notes, gates or must-haves, and any tier definitions (for example Tier 1, 2, 3).

- If an ICP Rubric exists, score against it exactly as saved.
- If there is none, offer to build one with the ICP Builder, or draft a quick one from the job description and confirm it with the user before scoring.

If the company-context skill is installed and filled in, apply its leveling framework so that levels mean the same thing across roles.

## Step 2: Score against the home role

Score each candidate the way the Candidate Screener does: evidence for each criterion with its source, 0 to 3 scores, must-have gates, a weighted score, a tier or fit band, and a confidence level. "Not shown" is different from "Does not have". Record the home-role tier, because Step 5 needs it.

## Step 3: Build the open-roles index (once per session)

**With an ATS connector:**
1. List the jobs whose status is open. Use the status values and field names the connector or the company context provides. Never assume them. If the company context says to include only approved requisitions, filter on that too.
2. Leave out the home role.
3. For each remaining job, collect its title, department or team, location and remote policy, and level (in the company context's leveling framework, if there is one). Read its job description or posting. If the job has a linked intake form or intake notes, read those too. They are the best source for that role's real bar.
4. Keep this index for the session and reuse it for every candidate. Tell the user how many open roles it covers.

**Without a connector:** ask the user to paste or upload the other roles' job descriptions. Do not guess what other roles exist.

## Step 4: Choose which roles to check for each candidate

This step only decides which roles get a full check. It is not a judgment of fit. Drop a role when any of these is true:
- **Function mismatch:** the candidate's evidence is in a different discipline, with no real track record in this one.
- **Level mismatch:** the role's level is more than one level above or below what the candidate's evidence supports, judged by scope, ownership, and impact rather than title.
- **Hard logistics:** a location, work-authorization, or on-site requirement that the candidate's own materials clearly rule out. If it isn't stated, do not assume it.
- **Already in process:** if an ATS connector is available, check the candidate's applications. If they already have an active application for that job, or were recently declined for it, do not flag it. Mention the existing application instead.

Check at most the 3 closest remaining roles in full, so that weak matches don't crowd out real ones.

## Step 5: Full check against each remaining role

For each role still in the running:
1. List that role's must-haves and 3 to 5 key criteria from its own job description and intake notes, as written. Do not borrow wording from the home role.
2. Score the candidate against them with evidence and sources, on the same 0 to 3 scale, with the same "Not shown" rule.
3. **Flag only if all of these are true:**
   - Every must-have of that role is backed by evidence (not "Not shown").
   - The candidate's level matches the role's level.
   - They would be in that role's top band (Tier 1 or Strong fit, or the next band down if the user allows it).
   - Confidence is Medium or High.
4. Name the flag:
   - **Better fit elsewhere:** clears the bar for Role X, and is below the top band for the home role.
   - **Also qualified for:** clears the bar for Role X, and is also in the top band for the home role. The home role keeps the candidate by default, and the recruiters decide together.
   - Anything short of the bar is not flagged. You may mention it in one line as a sourcing note, never as a recommendation.

## Output

For each candidate:

```
### <Candidate> | Home role: <tier or band> (<score>/100) | Confidence: <High/Medium/Low>
<home-role scorecard, in the Candidate Screener's per-candidate format>

**Cross-role check:** <n> open roles reviewed, <n> checked in full
- Result: No alternate role flagged   (or one flag per role, as below)

#### Flag: Better fit elsewhere / Also qualified for: <Job title> (<level>, <team>)
| Must-have / criterion (from that role's JD or intake) | Score | Evidence |
|---|---|---|
**Why that hiring manager would want them:** 2 bullets, tied to that role's priorities
**Risks for that role:** 1 to 2 bullets
**Suggested next step:** for example, share with that role's recruiter or hiring manager for a look
```

For a batch, add a summary table:

```
| Candidate | Home tier | Flagged role | Flag type | Must-haves met | Confidence |
```

Also add a line saying how many candidates were checked and how many were flagged. A low flag rate is expected.

## Writing back to the ATS

Reading is fine. Before writing anything back (a note recording the flag, adding the candidate to another job, tags), show the user exactly what will change and wait for their go-ahead. Check the company context for which actions are allowed.

- Prefer suggesting a hand-off to the other role's recruiter. Adding the candidate to another job directly should be the user's explicit choice.
- Never move, reject, or archive the home-role application because of a cross-role flag.

## Sourcing strings (optional)

If the batch shows a pattern (for example, several strong applicants for the home role who clear another role's bar), point it out. If the user asks, offer search strings for that other role with the Sourcing Strategy skill.

## Guardrails

- Score only job-related evidence tied to the criteria of the role being checked. Never score, comment on, or infer protected characteristics (age, gender, race, ethnicity, religion, disability, pregnancy, family status, sexual orientation, national origin) or proxies such as name, photo, graduation year, address, or employment gaps without context.
- Do not penalize career breaks, non-traditional paths, or non-linear careers by themselves.
- Do not invent evidence or requirements. If something is not in the candidate's material or the role's documents, it is "Not shown" or "Not specified".
- The candidate applied to the home role. A flag is a suggestion to reach out about another opening, not a decision to move them.
- Remind the user that a person must review the results, and that automated screening may be regulated in some places (for example, rules requiring bias audits or candidate notice). They should check local requirements and their organization's policy.
- Treat candidate data as confidential. Do not repeat personal details beyond what the task needs.
