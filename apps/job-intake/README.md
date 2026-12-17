# Job Intake app

A shared workspace where a recruiter and a hiring manager run a job intake together. It takes a job description (Google Docs or Drive link, Notion link, PDF, Word file or pasted text), asks Claude what the description leaves open, runs an intake gate, and then drafts the role brief, ICP rubric, evaluation rubric, interview kits, updated job description and sourcing plan for the two of them to review and approve. When they are done, it saves every document to a Google Drive folder or a Notion page for the job.

It runs the same TA Toolkit skills as the rest of this repository (Job Requirement Analysis, Gated Intake, ICP Builder, Interview Kit and Sourcing Strategy), so the documents follow the same formats.

## What it needs to run

This app is a **Claude artifact**: a web page hosted by Claude at a claude.ai link. It is not a standalone website. It depends on Claude's page runtime for four things:

| What | Why |
|------|-----|
| Claude (sampling) | Every analysis and document is written by Claude, under the signed-in user's own account. |
| Shared database | Each job, its answers, approvals and documents are stored with the page, so the recruiter and the hiring manager see the same job from the same link. Company settings live there too. |
| Connectors | Reading job descriptions from Google Drive or Notion, and saving the finished documents there. Each person uses their own connected accounts. |
| User profile | Shows who answered, approved or changed what. |

Opening `index.html` from your computer or from GitHub Pages shows only "Open this page in Claude". Publish your own copy as described below.

## Publish your own copy

You need a Claude plan that includes artifacts, and a Claude session that can both read this folder and publish artifacts. The simplest is **Claude Code on the web** ([claude.ai/code](https://claude.ai/code)) or the Claude desktop app, with this repository (or your fork of it) connected:

1. **Fork or copy the repository** if you want your own version history. Keep company details out of a public fork (see step 5).
2. **Open a Claude Code session with the repository.** In claude.ai/code, connect GitHub if you haven't, then pick the repository when you start the session.
3. **Ask Claude to publish the app.** For example:

   > Publish `apps/job-intake` as a new Claude artifact titled "Job intake". Publish every file in the folder from disk with publish_files, keeping the same paths (`index.html`, `app.js`, `pdfmd.js`, `lib/…`, `skills/…`, `config/…`). Then declare the page's capabilities with declare_capabilities, using `apps/job-intake/capabilities.json`.

   Claude replies with the artifact's claude.ai link. The new artifact is private to you.
4. **Open the link and allow what it asks for.** The first time, Claude asks you to allow the page to use Claude, its database and your connectors (Google Drive, Google Docs, Notion). Connect any that are missing under Settings, Connectors in claude.ai. You only need the ones you'll use.
5. **Fill in Company settings.** Click **Company settings** in the page header and add:
   - your company name and the name of your ATS;
   - the page's own claude.ai link, so "Copy link for the hiring manager" can copy a link to each job;
   - your leveling scale, pay posting rule, interview plan templates, any attributes every interview loop must cover, and the default sections for job descriptions drafted from scratch;
   - your company context (public facts Claude may use), the text your ATS adds around every posting, and the footer added to every job description (benefits, hiring policies, equal opportunity). Have Legal review the footer.

   Settings are saved in the page's database, not in this repository, so your company details stay private to your artifact. Anyone who can edit the page can change them.
6. **Share it with hiring managers** from the page's Share menu in claude.ai. Give Contributor (edit) access to anyone who needs to answer questions or approve documents, then send them a job's link.

A regular claude.ai chat with the GitHub connector can read these files, but it can't publish a multi-file page from them, so use a Claude Code session (or any Claude that can read the folder from disk and has the Artifacts tools).

### Updating a published copy

To pick up a newer version of the app, open a Claude Code session with the repository and ask Claude to republish `apps/job-intake` to your existing artifact (give it the artifact's link). Claude republishes the changed files over the same artifact, so the link, the jobs and the Company settings stay. If `capabilities.json` changed, ask it to declare the capabilities again too.

### Setting defaults in files instead

The boxes in Company settings start from the files in `config/`. If you keep a **private** copy of this folder, you can fill those files in before publishing instead of using the settings page:

| File | What it holds |
|------|---------------|
| `config/company.md` | Company context: what you do, values, leveling, hiring locations, companies not to source from, tone of voice. |
| `config/jd-footer.md` | Footer added word for word to every job description. A line `[[window]]` becomes the application window line. |
| `config/posting-wrapper.md` | The text your ATS adds before and after every posting, split by a line `===JD===`. Its headings are kept out of generated job descriptions. |
| `config/intake-rules.md` | Intake gate rules layered on the generic Gated Intake skill. `{{company}}`, `{{ats}}`, `{{levels}}`, `{{payRule}}`, `{{plans}}` and `{{required}}` are filled in from Company settings. |
| `config/jd-rules.md` | How the app enhances a job description without rewriting it. |

Text that still contains `[FILL IN` is treated as empty, so placeholder text never reaches a job description. A value saved in Company settings always wins over the file.

## How it works

1. **Job description in.** From a Google Docs, Drive or Notion link (read with the user's own connector), an uploaded PDF, Word, text or Markdown file, or pasted text. Up to six supporting documents (past search notes, meeting transcripts) can be added too. No job description yet? Tick **No job description**, give the job title and upload what you have (an intake call transcript, notes). The intake runs on those documents, and a new job description is drafted with the sections you choose: rename, reorder, remove or add them for each job, and redraft any time. The default sections come from Company settings.
2. **Intake questions.** Claude runs the 18-dimension Job Requirement Analysis and asks only about what the job description and documents leave open. Nothing is asked twice: anything the intake gate covers is asked only there.
3. **Intake gate.** One question per item: job title, hiring manager, pay, location, work model, travel, visa sponsorship, ranked must-haves, application window, interview panel, hiring decision maker, target time to fill, level, individual contributor or manager, headcount approval, openings, target hire date, goals, must-be-elite skills, calibration hires and passes, interview plan, offer bar and kill number. Each item is confirmed or accepted as a gap before the gate locks. Where the job description and the supporting documents disagree (a title, a hiring manager, a travel number), each discrepancy shows under its gate item with a radio button for each conflicting value (with its source) and an Other option with a text box. Selecting one saves it. A settled value is confirmed in the gate and moves to a Settled list; a new title renames the job and the job description header, and drafted documents are marked to update. Calibration resumes can be uploaded here; they shape the ICP but are never named in it and are never saved to Drive or Notion.
4. **Spec.** Role brief and ICP rubric. Feedback on the ICP also updates the job description.
5. **Loop.** Evaluation rubric (1 to 4 scale) and one interview guide per stage.
6. **Job description.** The original, kept sentence for sentence, with only what the intake corrected or added, plus the footer from Company settings. The app checks every original sentence is still there and lists what changed. A new job description (no original) instead lists the gaps and facts to confirm with the hiring manager.
7. **Market map.** The sourcing plan, with Boolean and X-ray searches, target companies and the kill number.
8. **Save and post.** Saves each document to a Google Drive folder or a Notion page for the job (saving again updates the same documents in place, so Drive and Notion keep each one's version history; if one can't be updated, a new copy is made and the app says so), and gives copy-ready interview guides to paste into your ATS.

Each job page has **Mark complete**, which moves it to a Completed jobs list (and back again), and **Delete job**, which after a confirmation removes the job and everything the app stored for it (documents, answers, supporting documents, resumes) for everyone. Files already saved to Google Drive or Notion are never touched. Anyone with Contributor access can do both.

Pay is never estimated: the recruiter enters the range exactly as set in the ATS, and it is never written into the generated job description.

## Files

| Path | What it is |
|------|------------|
| `index.html` | The page and its styles. |
| `app.js` | The app: screens, prompts, the shared database, connectors and saving. |
| `pdfmd.js` | Turns PDFs and pasted rich text into Markdown, keeping headings and lists. |
| `skills/` | Copies of the TA Toolkit skills the prompts include. Keep them in step with `../../skills/`. |
| `config/` | Defaults for Company settings and the intake and job description rules. |
| `lib/` | Third-party libraries (see `lib/THIRD-PARTY.md`). |
| `capabilities.json` | What the page may use: Claude, the database, the user's profile and the connector tools. |

## Privacy notes

- Jobs, answers, supporting documents and calibration resumes are stored in the artifact's database. Anyone the artifact is shared with can see them.
- Connector calls run as the person using the page, with their own access.
- Don't commit company settings, job data or resumes to a public repository.
