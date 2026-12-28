# How to edit the TA Toolkit

You do not need to be technical to maintain these skills. Each skill is a single text file called `SKILL.md`, written in Markdown (plain text with `#` for headings and `-` for bullets).

## Anatomy of a skill

```
---
name: icp-builder
description: One or two sentences on what the skill does and when to use it.
---

# Instructions Claude follows
...
```

- **The part between the `---` lines** is the header. `name` must match the folder name and use lowercase letters and hyphens only. `description` is what Claude reads to decide when to use the skill, so say clearly *what* it does and *when* to use it.
- **Everything below** is the instructions. Write it like you would brief a capable new recruiter.

## Common changes

| You want to... | Do this |
|----------------|---------|
| Change the rubric weights or fit bands | Edit the "Assign weights" step and the "Fit bands" section in `skills/icp-builder/SKILL.md`. Update `skills/candidate-screener/SKILL.md` if you change the 0 to 3 scale. |
| Add a dimension to the role analysis | Add a numbered item in `skills/job-requirement-analysis/SKILL.md` and update "18" in its name and description. |
| Change the follow-up cadence | Edit the "Follow-up sequence" table in `skills/outreach-writer/SKILL.md`. |
| Change the interview guide layout or the "Don't ask" list | Edit the "Output format" and "Guardrails" sections in `skills/interview-kit/SKILL.md`. |
| Change the debrief checks, the composite score, or the report layout | Edit the "How to prepare the debrief" and "Output format" sections in `skills/interview-debrief/SKILL.md`. It uses the rubric's weights and formula from `skills/icp-builder/SKILL.md`, so keep them in step. |
| Change what Candidate Insights extracts, its default period, or the small-sample limits | Edit Step 3 (data points), Step 1 (default period), and Step 4 (small numbers) in `skills/candidate-insights/SKILL.md`. If you rename the "Pitch Insights" block, update `skills/job-seller/SKILL.md` and `skills/outreach-writer/SKILL.md` too. |
| Add a sourcing channel | Add a line to the "Channel checklist" in `skills/sourcing-strategy/SKILL.md`. |
| Add your own organization's details | Fill in a private copy of `skills/company-context/SKILL.md` (see the README). Keep the shared toolkit generic. |
| Change where role files are saved, or their names | Edit the "Role files (saving and loading)" section in each skill, and keep the folder and file names the same in all of them. |
| Add a new skill | Copy any skill folder, rename the folder and the `name:` field, rewrite the description and instructions. |

## Keep the skills connected

The skills hand outputs to each other. If you rename a section that another skill refers to (for example "ICP Rubric" or "Role Brief"), search all the skill files and update the references.

## Test after editing

1. Install or upload the updated skill.
2. Try it with a realistic request and a sample job description.
3. Check that it still follows the guardrails, especially on fair hiring.

## Versioning

When you release a change to the team, bump `version` in `.claude-plugin/plugin.json` (for example `0.1.0` to `0.2.0`) and add a line to a changelog. Teammates who installed the plugin can then update it.

## Guardrails to keep

Whatever you change, keep the fair-hiring guardrail at the bottom of each skill. It stops the tools from scoring or targeting people on protected characteristics.
