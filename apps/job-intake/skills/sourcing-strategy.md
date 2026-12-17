---
name: sourcing-strategy
description: Create a sourcing plan for a role, including Boolean search strings, Google X-ray searches, target companies and titles, and a full channel checklist. Use when starting to source for a role or when a search is not producing enough candidates.
---

# Sourcing Strategy Generator

Build a practical sourcing plan from a Role Brief, an ICP Rubric, or a job description.

## Inputs

Best: the ICP Rubric (from the ICP Builder) plus location and work model. If only a job description is available, pull out the must-haves first and confirm them with the user before writing searches.

## Step 1: Map the search terms

Build a term map before writing any strings:
- **Titles**: the actual title plus common variants, adjacent titles, and seniority variants (for example, "Data Engineer", "Analytics Engineer", "ETL Developer").
- **Core skills**: each must-have skill with synonyms, abbreviations, and related tools.
- **Context terms**: industry, domain, or problem words that suggest relevant experience.
- **Exclusions**: terms that commonly produce false positives (for example, "intern", "recruiter", "sales" for an engineering search). Explain each one.
- **Locations**: cities, metro areas, regions, and remote wording as needed.

## Step 2: Boolean strings

Write strings in three widths, so the user can widen or narrow:
1. **Narrow**: title AND all must-have skills. High precision, low volume.
2. **Balanced**: title variants AND most must-haves. The default.
3. **Broad**: adjacent titles OR transferable backgrounds AND one or two key skills. For hard-to-fill roles.

Rules:
- Use uppercase AND, OR, NOT, parentheses, and straight quotes for phrases.
- Group synonyms in OR blocks inside parentheses.
- Note platform limits where relevant: some platforms cap search length, ignore certain operators, or do not support wildcards. Offer a shortened version when a string is long.
- Explain each string in one line so a new recruiter understands it.

## Step 3: Google X-ray searches

Write X-ray searches for public profiles and work samples using `site:` plus terms. Include a selection relevant to the role, such as:
- Professional networking profiles: `site:linkedin.com/in`
- Code and technical work: `site:github.com`, `site:stackoverflow.com/users`, `site:gitlab.com`
- Design and creative: `site:dribbble.com`, `site:behance.net`
- Research: `site:scholar.google.com`, `site:researchgate.net`, `site:arxiv.org`
- Personal sites and resumes: `intitle:resume` or `inurl:resume` with skills and location
- Speaker lists, meetups, conference pages, and community forums for the field

Keep X-ray strings short, since search engines cap query length. Remind users that search engine operators change over time, so test and adjust.

## Step 4: Target companies and talent pools

- 10 to 20 **target employers** grouped by why they are a good source (similar product, similar scale, strong training ground, recently downsized). Label these as suggestions to verify.
- **Adjacent pools**: transferable backgrounds from the Role Brief, bootcamps, professional associations, communities, and underrepresented-talent networks relevant to the field.

## Step 5: Channel checklist

Produce a checklist the recruiter can tick off, tailored to the role:

```
## Channel checklist
[ ] Internal: past applicants and silver medalists in the ATS
[ ] Internal: employee referrals (send a referral ask with the top 3 hooks)
[ ] Internal: internal mobility candidates
[ ] Professional networks: Boolean searches (narrow / balanced / broad)
[ ] Google X-ray searches
[ ] Niche job boards and communities for this field
[ ] Professional associations and their job boards
[ ] Events, meetups, conferences, and speaker lists
[ ] Open-source, portfolio, or publication sites (if relevant)
[ ] Diversity-focused networks and job boards relevant to the field
[ ] University or bootcamp partnerships (if early career)
[ ] Agency or contractor support (if timeline or volume requires)
```

## Step 6: Plan and targets

Suggest a weekly rhythm, for example: number of profiles to review, outreach volume, and expected response rates. Label these as starting assumptions to adjust with real data.

## Output

1. Term map
2. Boolean strings (narrow, balanced, broad), each with a one-line explanation
3. X-ray searches
4. Target companies and talent pools
5. Channel checklist
6. Weekly plan

## Role files (saving and loading)

**Where role files live.** Every role gets its own folder, `roles/<job-slug>/`, in the user's working folder. The job slug is the job title in lowercase with hyphens, plus the requisition ID if there is one (for example `roles/senior-data-engineer-req123/`). Inside it:
- `role-brief.md`: from Job Requirement Analysis
- `icp-rubric.md`: from ICP Builder

**Finding a role's files.** At the start, check for the role's `icp-rubric.md` (its criteria and evidence signals drive the search terms) and `role-brief.md`: look for `roles/` in the user's working folder.
- If the user names a role, open the matching folder. If several folders could match, list them and ask which one.
- If there is no `roles/` folder, or you cannot read files in this environment (for example a chat without file access), ask the user to paste or upload the file, or continue from what they give you.
- If the user keeps role files in Notion or Google Docs and a connector is available, read them from there when the user points to them.
- Say which file you used (for example, "Using roles/senior-data-engineer/icp-rubric.md, version 2026-03-04").

**Saving the output.** When the user is happy with the result, offer to save it: as a file in the role's folder (`roles/<job-slug>/`), as a download, or, if a document connector such as Notion, Google Drive, or Google Docs is available, as a page or doc in the place the user names. Ask before saving and never share it with anyone without the user's go-ahead.

## Company context and ATS

**Company context.** If a filled-in company context is available (an organization's own company context skill or plugin, or a filled-in copy of the company-context template), apply preferred channels and partners, companies not to source from, and referral program details. Where it is blank or not installed, use the generic defaults in this skill and ask for what you need.

**Applicant tracking system (ATS).** This skill works with any ATS, or none:
- **No connector:** work from what the user pastes or uploads (job descriptions, exports, resumes, notes).
- **ATS connector installed** (any vendor): if the user asks, use it to read past applicants and silver medalists for similar roles, and existing candidate tags or talent pools. Check the company context for which actions are allowed.
- Reading is fine. Before writing anything back to the ATS (notes, tags, stage changes, rejections, emails), show the user exactly what will change and wait for their go-ahead.
- Never assume a specific ATS vendor or field names. Use the stage and field names the connector or the company context provides.

## Guardrails

- Never write searches that target or exclude people by protected characteristics or obvious proxies (for example, names associated with a gender or ethnicity, graduation years to infer age). Diversity sourcing means adding inclusive channels, not filtering people out.
- Respect each platform's terms of use. Do not suggest scraping, automated bulk collection, or getting around access limits.
- Keep it generic. Do not assume a specific employer or tool unless the user names one.
