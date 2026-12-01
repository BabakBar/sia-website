# Resume System Context

Typst-based resume using [brilliant-cv](https://typst.app/universe/package/brilliant-cv) template. read the readme for details: Resume/README.md

## Structure

- `cv.typ` - main file
- `metadata.toml` - personal info, colors, ATS keywords
- `modules_en/` - content sections (skills, professional, education, etc.)
- `jobs/` - job-specific variants
- `output/` - generated PDFs (gitignored)

## Key Commands

```bash
make cv         # Compile resume
make watch      # Auto-recompile on changes
make job NAME=x # Create job-specific variant
```

## Content Guidelines

- **ATS-first**: Single-column, standard headers, keyword-rich
- **One page**: Tight spacing, concise bullets
- **Quantified**: Include metrics where possible
- **Keywords**: Match job descriptions (update metadata.toml injected_keywords_list)

## Workflow for Job Applications

1. `make job NAME=company-role`
2. Edit `jobs/company-role.typ` - reorder/emphasize relevant bullets
3. Update keywords in copy if needed
4. Compile: `typst compile jobs/company-role.typ output/jobs/company-role.pdf`

## Technical Notes

- Font warnings (Source Sans, Roboto) are avoided by default by using a Typst-available font in `metadata.toml`
- Font Awesome 7 installed via homebrew (`brew install --cask font-fontawesome`)
- English-only (German support removed)
- Current role: Cloud Architect at Continental CRM IT since 06/2026 (Salesforce–SAP–Databricks integration on Azure)
- AWS Certified Cloud Practitioner (verified on Credly); AZ-401 beta taken 2026-11-08, result pending; AZ-104 dropped
- Hidden keywords: on, rendered after the content (`template/src/lib.typ`) so parsed text starts with the name. List rules live in `metadata.toml` [inject]: defensible terms only, synonyms/long forms of visible terms, tailor per job

### Template Modifications

Modified `/Users/Sia/Library/Caches/typst/packages/preview/brilliant-cv/3.1.1/src/cv.typ`:

**Header layout (lines 116-127):**

- Swapped positions line with contact info
- Order: Name → Positions (header_quote) → Contact details
- Reason: Better hierarchy, positions more prominent

**Keyword injection:** moved from `_cv-header` (top of page) to the end of `cv()` in `template/src/lib.typ`.

**Font sizes:**

- Name: 32pt → 26pt (lines 18, 23)
- Section headers: 16pt → 14pt (line 300)
- Reason: Better mobile scalability, improved content density
