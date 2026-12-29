# TA Toolkit

A free, generic set of Claude skills for each step of the talent acquisition process. Nothing in here is specific to one employer, so it can be reused at any organization.

## The skills

Use them in order, or jump in at any step. Each one produces an output the next one can use.

| Step | Skill | What it does | Output it hands on |
|------|-------|--------------|--------------------|
| 1 | **Job Requirement Analysis** | Walks through an 18-dimension analysis of a role before sourcing starts | Role Brief |
| 2 | **ICP Builder** | Turns a job description or Role Brief into a weighted scoring rubric (must-have / important / nice-to-have) | ICP Rubric |
| 3 | **Job Seller** | Finds what is exciting about the role, rewrites dull job ads, writes outreach hooks | Job ad and hooks |
| 4 | **Sourcing Strategy** | Writes Boolean strings, Google X-ray searches, target companies, and a channel checklist | Sourcing plan |
| 5 | **Candidate Screener** | Scores candidates against the rubric with evidence, ranks a batch, writes hiring manager briefings | Shortlist and briefing |
| 6 | **Outreach Writer** | Writes personalized LinkedIn, email, and X messages with A/B variants and follow-up sequences | Outreach sequence |
| 7 | **Interview Kit** | Writes an interviewer guide for each interview stage (focus criteria, questions, signs of strong, mixed, and weak answers) and offers to put each guide into the ATS | Interview kit |
| 8 | **Interview Debrief** | Pulls together one candidate's scorecards, scores them against the rubric (per criterion and as a composite), flags thin, off-rubric, contradictory, or possibly biased feedback, and writes a debrief agenda. Can send each report to the recruiter by Slack once all the scorecards are in the ATS. It never recommends a decision: the hiring manager decides | Debrief report and agenda |

Plus **Gated Intake**, which runs a new req's intake as gates: seven items the hiring manager confirms before sourcing (pay, work model, travel, work authorization, ranked must-haves, interview process and time to fill, application window), then five sections locked in order (spec, interview loop, job description, market map, outreach). It decides when the other skills run, and when a locked section changes it updates everything downstream.

Plus **Cross-Role Match**, which works alongside the Candidate Screener. It scores candidates for one role, then checks the organization's other open roles and flags someone only when they clearly clear another role's own hiring bar. It judges each role on that role's requirements, never "which role suits this person". It works best in a one-Project-per-job setup with an ATS connector.

Plus **Hiring Manager Sync**, which prepares a recruiting scorecard (pipeline by stage, time between stages, late scorecards, feedback quality and calibration signals, and a check of whether the interview feedback matches the job description, flagging a disconnect and asking whether the job description or the interview focus needs to change) and a hiring manager sync agenda for one or more roles. It can set up a day-before prep reminder and a day-after transcript reminder, and keeps a running log of decisions and action items.

Plus **Candidate Insights**, which mines interview and screen conversations for what candidates say excites them, worries them, and competes with the offer, and groups it into themes with anonymized quotes and pitch guidance. Run it for all interviews, a department, a role, a hiring manager, or a stage, over all time or a date range, or set it up as a quarterly report. It works best with an interview-intelligence connector such as Metaview, or with uploaded transcripts and notes, and hands its Pitch Insights to the Job Seller and Outreach Writer.

Plus **First-Pass Application Review**, which does the last part of the review step in Ashby. It scores every applicant it hasn't reviewed yet against the role's ICP rubric (or one built from the intake transcript), checks for fabricated or JD-copied resumes, adds a screening note to each Tier 1 candidate, moves up to 15 of the best matches to Recruiter Screen after the recruiter approves, notes a suggested rejection reason where one is obvious, and logs each run in a running Claude Doc for the role. It works only in Claude and Ashby, and never rejects or archives anyone.

Plus an optional skill: **Company Context**, a blank template for one organization's standards (see below).

You do not need to name a skill. Describe what you want ("Help me prep for an intake meeting for a Senior Data Engineer") and Claude picks the right one.

## Apps

- **[Job Intake](apps/job-intake/)**: a shared web page where a recruiter and a hiring manager run an intake together, from job description to approved role brief, ICP, rubric, interview kits, updated job description and sourcing plan, saved to Google Drive or Notion. It runs as a Claude artifact (it needs Claude's runtime for AI, connectors and storage), so you publish your own copy from Claude. See its README for the steps.

- **[Job Calibration](apps/job-calibration/)**: the latest version of the same calibration workspace, with a Company setup page so any organization can use it. Live copy: [Job Calibration (TA Toolkit)](https://claude.ai/artifact/9nBw9wfuBS3mR8TXixE66F) (private to its owner; publish your own copy from the folder to use it elsewhere).

## How to install

**Claude Code or Cowork (whole toolkit at once)**

If the toolkit is in a shared Git repository:

```
/plugin marketplace add <your-org>/<repo-name>
/plugin install ta-toolkit@ta-toolkit-marketplace
```

**Claude.ai (one skill at a time)**

1. Zip a single skill folder, for example `skills/icp-builder/` (the zip should contain the folder with `SKILL.md` inside).
2. In Claude, go to Settings, then Capabilities (or Skills), and upload the zip.
3. Repeat for each skill you want. Organization admins can also provision skills for the whole team.

Menu names change from time to time. If they have moved, search Claude's help center for "skills".

## Where rubrics and role briefs are stored

Each role gets its own folder of plain-text files, so a rubric is agreed once and reused by every step:

```
roles/
└── senior-data-engineer-req123/
    ├── role-brief.md     # saved by Job Requirement Analysis
    ├── icp-rubric.md     # saved by ICP Builder
    ├── interview-kit.md  # saved by Interview Kit
    └── pitch-insights.md # saved by Candidate Insights (one-role runs)
```

- **Claude Code or Cowork:** the skills save these files in your working folder and load them automatically. For example, the Candidate Screener finds the role's `icp-rubric.md` and scores everyone against the same saved version. If a file already exists, Claude shows what changed and asks before replacing it.
- **Claude.ai chat (no file access):** Claude offers the brief or rubric as a download, or as text to copy. Keep it somewhere shared (a team drive or a Claude Project's files) and upload or paste it when you use the next skill.
- **Notion or Google Docs:** if you've connected Notion, Google Drive, or Google Docs to Claude, every skill offers to save its output there too (role briefs, rubrics, job ads, sourcing plans, briefings, outreach, interview kits, debrief reports). Claude asks where to save and never shares anything without your go-ahead. Skills can also read a role's brief and rubric back from there when you point to them.
- Candidate Insights reports for a whole department or the organization are saved in `insights/` (for example `insights/engineering-2026-q4.md`). They hold no candidate names, only themes and anonymized quotes.
- Interview debriefs are about one candidate, so they are never saved in `roles/`. The Interview Debrief skill offers a private Notion page or Google Doc, or a download, instead.
- Keep the `roles/` folder somewhere the team can reach, such as a shared drive. It holds no candidate data, but it does hold your organization's role details, so do not put it in the public toolkit.

## Using it in Claude Projects

See [docs/claude-projects-guide.md](docs/claude-projects-guide.md) for ready-to-paste Project instructions and starter prompts for each skill, plus a one-Project-per-job setup.

## Adding your company context

The skills are generic. To make them follow one organization's standards, fill in the **company-context** template:

1. Copy `skills/company-context/` into a **private** location (a private repo, a private plugin, or just a folder on your computer). Do not put your organization's details in the shared toolkit.
2. Replace each `[FILL IN]` with your leveling framework, values, comp bands, interview standards, employer value proposition, tone of voice, sourcing preferences, and ATS details. Delete sections you do not use.
3. Install or upload your filled-in copy alongside the toolkit.

For a team, a good option is a separate **private company profile plugin** that installs next to the toolkit and can be handed over to the organization. It takes priority over the blank template.

When it is present, every skill applies it (for example, the ICP Builder uses your scorecard scale and the Job Seller uses your tone of voice). When it is missing or blank, the skills fall back to generic defaults. Anything the user says in the conversation overrides it for that task.

When you move to a new organization, start from the blank template again.

## Working with your ATS

The skills do not depend on any particular applicant tracking system.

- **Without a connector:** paste or upload job descriptions, resumes, or ATS exports (CSV or PDF) into the conversation.
- **With a connector:** if your Claude workspace has a connector for your ATS (connectors exist for several ATS vendors), the skills can read jobs, candidates, and feedback from it directly. Add connectors in Claude's settings under Connectors.
- **Writing back** (notes, tags, stage changes, rejections, messages, interview instructions) always needs your go-ahead first. The skills show exactly what they will change and wait.
- **Interview instructions:** the Interview Kit offers to put each stage's guide into the ATS. It only does so if your ATS connector can write that field. If it can't (for example, the Ashby connector can read an interview's Instructions but not edit them), it gives you copy-ready text for each stage to paste in yourself.
- Record your ATS, stage names, and what Claude is allowed to do there in the company-context template.

## Built-in guardrails

Every skill:
- Keeps criteria job-related and never scores or targets people on protected characteristics or their proxies.
- Marks guesses as assumptions instead of inventing facts.
- Treats screening output as support for a recruiter's judgment, never as an automated decision.

These are good practice, not legal advice. Check local hiring law and your organization's policies.

## Folder layout

```
ta-toolkit/
├── .claude-plugin/
│   ├── plugin.json          # plugin name, version, description
│   └── marketplace.json     # lets a Git repo act as an install source
├── skills/
│   ├── job-requirement-analysis/SKILL.md
│   ├── gated-intake/SKILL.md      # intake gate before sourcing, then locked sections
│   ├── icp-builder/SKILL.md
│   ├── job-seller/SKILL.md
│   ├── sourcing-strategy/SKILL.md
│   ├── candidate-screener/SKILL.md
│   ├── outreach-writer/SKILL.md
│   ├── interview-kit/SKILL.md
│   ├── interview-debrief/SKILL.md
│   ├── cross-role-match/SKILL.md  # flags candidates who clear another open role's bar
│   ├── first-pass-application-review/SKILL.md  # Ashby: note every applicant, move top 15 to Recruiter Screen
│   ├── hiring-manager-sync/SKILL.md  # weekly scorecard and HM sync agenda
│   ├── candidate-insights/SKILL.md   # pitch themes mined from interview conversations
│   └── company-context/SKILL.md   # blank template, fill in a private copy
├── apps/
│   ├── job-calibration/     # calibration workspace (Claude artifact), latest
│   └── job-intake/          # earlier generic version
├── README.md                # this file
├── EDITING.md               # how to change or add a skill
└── docs/claude-projects-guide.md  # Project setup and starter prompts
```

## Acknowledgments

While scoping this toolkit we surveyed several free, community-made recruiting skills. Thank you to their authors for sharing their work openly:

- [Boolean Search Builder](https://github.com/mohitagw15856/pm-claude-skills) by mohitagw15856, part of the pm-claude-skills collection (MIT License)
- [Talent Sourcer](https://claudskills.com/skills/talent-sourcer/), listed in the ClaudSkills community registry
- [Talent Acquisition skill](https://github.com/borghei/Claude-Skills) by borghei, part of the Claude-Skills collection
- [Talent Sourcing skill](https://github.com/explorium-ai/gtm-skills) by explorium-ai, part of the gtm-skills collection

The TA Toolkit was written independently and does not copy text or code from these projects. If you later reuse material from any of them, follow that project's license (for MIT-licensed work, keep its copyright and license notice).

## Maintaining it

See [EDITING.md](EDITING.md). Short version: each skill is one plain-text file, and you can change it like any document.
