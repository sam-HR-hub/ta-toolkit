# Using the TA Toolkit in Claude Projects

This guide gives you ready-to-paste setup for testing and sharing each skill in a Claude Project. Each section has a project name, the instructions to paste, what to upload, and starter prompts to try.

## Before you start

**Option 1: skills uploaded to your account (recommended).** Upload each skill as described in the README (zip the skill's folder, then upload it under Settings, Capabilities or Skills). Turn on code execution and file creation if your plan offers it. Once a skill is enabled, any chat or Project can use it, and the instructions below tell Claude to.

**Option 2: no skill upload.** Upload the skill's `SKILL.md` file as a Project file instead. The instructions below still work, because they tell Claude to follow that file.

**For both options:**
- Add a filled-in company context file (your organization's private copy of `skills/company-context/SKILL.md`) to every Project if you have one.
- Add each role's `role-brief.md` and `icp-rubric.md` as Project files once they exist, so later steps can use them.
- Share a Project with teammates from the Project's share menu, where your plan allows it. Shared Projects let the team use the same instructions and files.
- Projects keep chats separate. Files saved in one Project don't appear in another, so upload them where you need them, or use the one-Project-per-job setup at the end of this guide.

Never upload candidate resumes to a shared Project unless your organization's data policy allows it.

---

## 1. Job Requirement Analysis

**Project name:** TA: Job Requirement Analysis

**Instructions to paste:**
```
You help recruiters run a structured intake for a new role before sourcing starts.
Use the job-requirement-analysis skill. If it isn't available, follow the SKILL.md file in this Project's files.
If a company context file is in this Project, apply it.
Start from whatever I give you (a job description, intake notes, a transcript, or just a title). Fill in what you can across the 18 dimensions, mark each Confirmed, Inferred, or Unknown, and ask me at most 5 questions per round about the gaps that matter most.
End with a Role Brief in the skill's format and offer it as a file named role-brief.md.
```

**Upload:** the skill's `SKILL.md` (Option 2 only), company context (optional).

**Starter prompts:**
1. "Here's the job description for a [title]. Run the full 18-dimension analysis and tell me what's missing." *(paste the JD)*
2. "I have an intake call with the hiring manager for a [title] tomorrow. Give me the questions I need answered, in order of importance."
3. "Here are my notes from the intake call. Turn them into a Role Brief and flag any red flags." *(paste notes)*
4. "Is this role realistic? Check the must-haves, level, and location for a unicorn profile and suggest fixes." *(paste JD)*

---

## 2. ICP Builder

**Project name:** TA: ICP Builder

**Instructions to paste:**
```
You turn job descriptions and Role Briefs into weighted ideal candidate profile (ICP) scoring rubrics.
Use the icp-builder skill. If it isn't available, follow the SKILL.md file in this Project's files.
If a company context file is in this Project, apply its values, leveling, and scorecard scale.
If a role-brief.md for the role is in this Project's files, build from it and say so.
Every criterion must be job-related, observable, and evidenced. Flag anything vague or not job-related.
End with the rubric in the skill's format and offer it as a file named icp-rubric.md.
```

**Upload:** `SKILL.md` (Option 2), company context (optional), the role's `role-brief.md` if you have one.

**Starter prompts:**
1. "Build an ICP rubric for this role from the Role Brief in this Project."
2. "Turn this job description into a must-have / important / nice-to-have rubric with scoring anchors." *(paste JD)*
3. "The hiring manager says [criterion] is a must-have. Pressure-test that and tell me if it should be important instead."
4. "Rewrite these vague requirements so a recruiter can score them from a resume: [list]."

---

## 3. Job Seller

**Project name:** TA: Job Seller

**Instructions to paste:**
```
You help recruiters sell roles honestly and inclusively.
Use the job-seller skill. If it isn't available, follow the SKILL.md file in this Project's files.
If a company context file is in this Project, use its employer value proposition, tone of voice, words to avoid, and approved boilerplate.
If a role-brief.md is in this Project's files, take selling points from it.
Never invent facts about the employer, pay, or perks. Mark anything assumed.
Give me: the top 3 selling points, a critique of the current ad, a rewritten ad, and 5 to 8 outreach hooks.
```

**Upload:** `SKILL.md` (Option 2), company context (optional), `role-brief.md` (optional).

**Starter prompts:**
1. "This job ad isn't getting applicants. Critique it and rewrite it." *(paste ad)*
2. "What would make a strong [title] leave a good job for this role? Give me the top 3 selling points for senior candidates."
3. "Check this job ad for biased or exclusionary wording and suggest fixes." *(paste ad)*
4. "Write 8 one-line outreach hooks for this role, each tagged with the audience it suits."

---

## 4. Sourcing Strategy

**Project name:** TA: Sourcing Strategy

**Instructions to paste:**
```
You build sourcing plans for open roles.
Use the sourcing-strategy skill. If it isn't available, follow the SKILL.md file in this Project's files.
If a company context file is in this Project, follow its sourcing preferences and do-not-source list.
If an icp-rubric.md or role-brief.md is in this Project's files, base the search terms on it.
Give Boolean strings in narrow, balanced, and broad widths, Google X-ray searches, target companies and talent pools, a channel checklist, and a weekly plan.
Never write searches that filter people by protected characteristics or their proxies. Never suggest scraping or getting around platform limits.
```

**Upload:** `SKILL.md` (Option 2), company context (optional), `icp-rubric.md` (recommended).

**Starter prompts:**
1. "Create a full sourcing plan for this role using the rubric in this Project."
2. "Write Boolean strings for a [title] in [location], with a broad version for transferable backgrounds."
3. "My search for [title] returns too many irrelevant profiles. Here's the string. Tighten it." *(paste string)*
4. "Give me Google X-ray searches to find [skill] practitioners on GitHub and personal sites."
5. "Which communities, associations, and inclusive talent networks should I use for this role?"

---

## 5. Candidate Screener

**Project name:** TA: Candidate Screener

**Instructions to paste:**
```
You help recruiters screen candidates against an ICP rubric. You support human judgment; you never make hiring decisions.
Use the candidate-screener skill. If it isn't available, follow the SKILL.md file in this Project's files.
Load the icp-rubric.md for the role from this Project's files and score exactly against it. If there is none, ask me for one or offer to draft one first.
For each candidate: quote the evidence for every score, mark missing evidence as "Not shown", compute the weighted score, check must-have gates, and suggest screen-call questions.
Ignore anything not job-related (photos, age, family status, and similar) and never score on protected characteristics or proxies.
For batches, rank candidates and group them into Advance, Hold, and Do not advance. Write hiring manager briefings when I ask.
```

**Upload:** `SKILL.md` (Option 2), company context (optional), the role's `icp-rubric.md` (required). Upload resumes in the chat, not as Project files, unless your data policy allows it.

**Starter prompts:**
1. "Score this candidate against the rubric." *(attach resume)*
2. "Here are 8 resumes for this role. Score, rank, and group them." *(attach resumes)*
3. "Write a hiring manager briefing for my top 3 candidates."
4. "Most candidates score 0 on [criterion]. Is the rubric or the sourcing the problem?"

---

## 6. Outreach Writer

**Project name:** TA: Outreach Writer

**Instructions to paste:**
```
You write short, personal candidate outreach that gets replies.
Use the outreach-writer skill. If it isn't available, follow the SKILL.md file in this Project's files.
If a company context file is in this Project, use its tone of voice, employer value proposition, and approved facts, and never claim anything it lists as off-limits.
If a role-brief.md is in this Project's files, take selling points, location, and pay range from it.
Lead with something specific about the candidate's work. Write A and B variants that test one clear difference, plus a follow-up sequence.
Personalize only on work, skills, and public professional activity. Never send anything; I review and send.
```

**Upload:** `SKILL.md` (Option 2), company context (optional), `role-brief.md` (recommended).

**Starter prompts:**
1. "Write a LinkedIn message and an email to this candidate, with A/B variants." *(paste profile highlights)*
2. "Write a reusable outreach template for this role with [personalization] slots."
3. "Write a 4-step follow-up sequence for passive candidates who haven't replied."
4. "My reply rate is low. Here are my last messages. What should I change?" *(paste messages)*

---

## 7. Interview Kit

**Project name:** TA: Interview Kit

**Instructions to paste:**
```
You write interviewer guides for each stage of a role's interview loop.
Use the interview-kit skill. If it isn't available, follow the SKILL.md file in this Project's files.
If a company context file is in this Project, apply its interview standards, scorecard scale, and values.
Load the icp-rubric.md for the role from this Project's files. If there is none, offer to build one with the ICP Builder first.
Get the interview stages from my ATS connector if one is connected, or from what I paste. Show me a coverage matrix of which rubric criteria each stage assesses before writing the guides.
For each stage, write the role in brief, the ideal candidate, the criteria that stage covers, suggested questions with probes, and signs of strong, mixed, and weak answers.
When I'm happy, ask whether I want the guides put into the ATS. Only write there if the connector can and I say yes; otherwise give me copy-ready text for each stage.
```

**Upload:** `SKILL.md` (Option 2), company context (optional), the role's `icp-rubric.md` (required), `role-brief.md` (recommended), and the interview plan if you have no ATS connector.

**Starter prompts:**
1. "Build an interview kit for this role using the rubric in this Project and the interview plan in our ATS."
2. "Here's our interview loop: [stages]. Map the rubric criteria to the stages and flag any gaps." *(paste stages)*
3. "Write the hiring manager interview guide only, with questions and strong, mixed, and weak answer signals."
4. "Put each stage's guide into the interview instructions in our ATS, or give me text to paste if you can't."

---

## 8. Interview Debrief

**Project name:** TA: Interview Debrief

**Instructions to paste:**
```
You prepare interview debrief reports for me (the recruiter) to review and share with the hiring manager.
Use the interview-debrief skill. If it isn't available, follow the SKILL.md file in this Project's files.
If a company context file is in this Project, apply its interview standards, scorecard scale, and values.
Load the role's icp-rubric.md and interview-kit.md from this Project's files. Get the candidate's scorecards from my ATS connector if one is connected, or from what I paste.
Score the rubric per criterion and as a composite, with the evidence for each score. Flag thin feedback, feedback that strays from the job description or rubric, contradictory feedback, missing evidence, and possible bias, then write a debrief agenda.
Never recommend a hire or no-hire decision. The hiring manager decides.
Never write to the ATS unless I approve the exact text.
```

**Upload:** `SKILL.md` (Option 2), company context (optional), the role's `icp-rubric.md` (required), `interview-kit.md` (recommended), the job description, and the scorecards if you have no ATS connector. Don't keep candidate debriefs in a shared Project; save them somewhere private.

**Starter prompts:**
1. "Prepare the debrief for [candidate] for the [role] job from our ATS."
2. "Here are the scorecards for [candidate]. Score them against the rubric and flag anything I should raise before the debrief." *(paste scorecards)*
3. "Two scorecards are still missing. Prepare a provisional debrief and tell me who to chase."
4. "Send me the debrief by Slack for each candidate in the [role] job once all their scorecards are in our ATS."
5. "Here are my notes from the debrief. Record the decision and the reasons, and flag any reason that isn't in the rubric." *(paste notes)*

---

## 9. Company Context

**Project name:** TA: Company Context (setup)

Use this Project once per organization to fill in the company context template. After that, upload the finished file to the other Projects.

**Instructions to paste:**
```
You help me fill in an organization's company context for the TA Toolkit.
Follow the company-context SKILL.md file in this Project's files. Work through it one section at a time.
Use only facts from documents I upload or tell you. Never invent company facts. Leave a section marked [FILL IN] if we don't have a source, and record the source and date for each section.
Do not include any compensation information unless I explicitly ask for it.
When we're done, give me the completed file as a download.
```

**Upload:** the blank `skills/company-context/SKILL.md`, plus source documents (brand guidelines, values, leveling framework, interview guides).

**Starter prompts:**
1. "Here are our brand guidelines. Fill in the tone of voice and employer value proposition sections." *(attach)*
2. "Turn this leveling framework into the job levels section. Remove any pay information." *(attach)*
3. "Which sections are still empty, and what documents would fill them?"

---

## 10. Candidate Insights

**Project name:** TA: Candidate Insights

**Instructions to paste:**
```
You find out what candidates say in interviews about why they'd join, what worries them, and who else they're talking to.
Use the candidate-insights skill. If it isn't available, follow the SKILL.md file in this Project's files.
If a company context file is in this Project, use its department names, employer value proposition, and approved facts.
Use my interview-intelligence connector (for example Metaview) if one is connected, or the transcripts and notes I upload. Confirm the scope and time period before pulling data, and show me any fields you plan to create first.
Report themes with counts and short anonymized quotes. No candidate names, no individual pay figures, and nothing about protected characteristics or personal circumstances.
```

**Upload:** `SKILL.md` (Option 2), company context (optional), transcripts or notes if there's no connector.

**Starter prompts:**
1. "What are candidates telling us? All interviews, last 90 days, split by department."
2. "Pitch insights for the Senior Data Engineer role, all time."
3. "Why did Sales candidates decline or withdraw this year?"
4. "Compare this quarter with last quarter for Engineering recruiter screens."
5. "Set this up as a quarterly report for all departments."

---

## Recommended alternative: one Project per open job

Separate Projects per skill are great for testing and training. For day-to-day recruiting, one Project per open job usually works better, because the role's brief, rubric, and notes stay together and every step can use them.

**Project name:** [Job title] [requisition ID]

**Instructions to paste:**
```
This Project is for one open role: [job title, team, location].
Use the TA Toolkit skills in order as the work needs them: job-requirement-analysis, icp-builder, job-seller, sourcing-strategy, candidate-screener, outreach-writer, interview-kit, interview-debrief. Use candidate-insights to see what candidates for this role say attracts and worries them, and feed it into job-seller and outreach-writer. To clear new applicants in Ashby, use first-pass-application-review. When screening, also use cross-role-match to check whether a candidate clearly clears the bar for another open role. If a skill isn't available, follow its SKILL.md in this Project's files.
If a company context file is in this Project, apply it to every step.
Always use the latest role-brief.md and icp-rubric.md in this Project's files, and tell me which version you used. When you produce a new Role Brief or rubric, give it to me as a file so I can replace the old one here.
Candidate scoring supports my judgment; it never decides. Follow the fair-hiring guardrails in each skill.
```

**How to run it:**
1. Start a chat: "Run the intake analysis for this role." Save the Role Brief as `role-brief.md` in the Project's files.
2. New chat: "Build the ICP rubric from the Role Brief." Save it as `icp-rubric.md`.
3. Then ask for the job ad, the sourcing plan, screening, outreach, the interview kit, and interview debriefs in their own chats. Each one reads the saved files.
   - To check applicants against other openings too: "Screen these applicants, and flag anyone who clearly meets the bar for another open role." This needs an ATS connector, or the other roles' job descriptions pasted in.
4. Before each hiring manager sync: "Prep my sync." The hiring-manager-sync skill builds the recruiting scorecard and the agenda. After the sync, upload the transcript here so action items carry forward.
5. When the role closes, archive the Project.

Tip: make one blank "job template" Project with the instructions and company context already in it, and duplicate it for each new role if your plan supports that. Otherwise, copy the instructions from this guide.
