# Job Calibration app

**Live copy:** [Job Calibration (TA Toolkit)](https://claude.ai/artifact/9nBw9wfuBS3mR8TXixE66F). It is a private Claude artifact: only its owner and the people they share it with can open it. To use the app at another organization, publish your own copy from this folder (below) rather than sharing that link.

A shared workspace where a recruiter and a hiring manager calibrate a role together. Add a job description (Google Docs, Drive or Notion link, PDF, Word, text, or pasted), and Claude asks what it leaves open, runs the intake gate, then drafts the role brief, ICP rubric, evaluation rubric, interview kits, updated job description and market map for the two of them to approve. Finished documents save to a Google Drive folder or a Notion page for the job. Each job has its own link.

It runs the TA Toolkit skills in `skills/` (Job Requirement Analysis, Gated Intake, ICP Builder, Interview Kit, Sourcing Strategy), plus two app rule files: `skills/intake-rules.md` and `skills/jd-template.md`.

Nothing about any one company is built in. Each copy has a **Company setup** page (link in the header) that stores, in the page's own database:

| Field | What it does |
|-------|--------------|
| Organization name | Used in prompts and the header. |
| Link to this page | Used by "Copy link for the hiring manager". |
| Applicant tracking system | Named in instructions and copy buttons. Type `Ashby` to link jobs to Ashby interview plans with the Ashby connector. |
| Company context | Your filled-in [company-context template](../../skills/company-context/SKILL.md): leveling scale, values, interview standards and scoring scale, standard interview plans, EVP, tone, hiring locations, companies not to source from. Paste it, upload it, or start from the blank template in the page. |
| Standard JD footer | Appended word for word to every job description (benefits, legal notices). A line starting `[[window]]` becomes the application window line. |
| Text your ATS adds around every posting | Its headings are left out of generated job descriptions, and it powers "Preview the full posting". Put `===JD===` where the description goes. |

Keep the company context to facts anyone with the page may read: no compensation figures or confidential strategy.

## Publish your own copy

The app needs Claude's page runtime (Claude sampling, a shared database, connectors and user profiles), so it runs only as a Claude artifact. In a Claude Code session with this repository:

> Publish every file in `apps/job-calibration` (except the READMEs and `capabilities.json`) as a new Claude artifact titled "Job Calibration", keeping the same paths. Then declare its capabilities from `apps/job-calibration/capabilities.json`.

Open the new link, allow what it asks for, then fill in **Company setup**, including the page's own link. Share it with hiring managers from the Share menu (Contributor access lets them answer and approve).

To update a copy, ask Claude to republish the folder to your existing artifact's link: jobs and the company setup stay, because they live in the artifact's database.

## Files

| Path | What it is |
|------|------------|
| `index.html` | Page and styles. |
| `app.js` | The app. |
| `pdfmd.js` | Turns PDFs and pasted rich text into Markdown. |
| `skills/` | Skill text sent to Claude with each step. |
| `ctx/company-context-template.md` | The blank company-context template offered on the Company setup page. |
| `lib/` | Unmodified open-source libraries (see `lib/README.md`). |
| `capabilities.json` | What the artifact declares: database, Claude, connectors, user profile. |

`apps/job-intake` is an earlier generic version of the same app (December 2026). This folder is ported from the latest calibration tool.
