# Cumberland County Influence Map 5.0

The unified GitHub Pages release combining the prior 4.0 forensic timeline/evidence ledger and 4.1 Campaign Finance Overlay into one deployable site.

## Included

- Interactive relationship network
- Project pathway:
  - developers/capital
  - PAX-1
  - water/sewer
  - power/substations
  - Middlesex Township
  - county planning review
  - community-benefit negotiations
  - residents/courts
- Governance pathway:
  - county voters
  - commissioners
  - liaison/appointment relationships
  - CAEDC
  - CCIDA
  - Planning
  - private-sector institutional network
- Campaign-finance overlay
- Exact relationship IDs
- A–D evidence grades
- Dates
- Transaction/project amounts with amount types
- Decision/status fields
- Primary/secondary/advocacy provenance
- Verification filter
- Chronological public-record timeline
- Evidence ledger
- CSV export
- Source register

## Evidence model

### Grade A
Documented financial, contractual, financing, ownership, commercial, or campaign-finance relationship.

### Grade B
Documented institutional, board, appointment, candidate/committee, employment, or professional relationship.

### Grade C
Documented participation in the same regulatory, land-development, governmental, public-participation, litigation, or review process.

### Grade D
A research lead requiring additional verification.

**Evidence grade does not measure wrongdoing.**

A campaign contribution, professional relationship, appointment, favorable vote, or project participation must not by itself be presented as corruption, quid pro quo, or causation.

## Campaign-finance safeguards

The campaign overlay separates:

1. contribution/payment
2. candidate or committee identity
3. transaction chronology
4. later public decisions
5. documentary evidence connecting those events

The site does not infer Step 5 from Steps 1–4.

## Deploy to GitHub Pages

1. Create a GitHub repository, for example:
   `cumberland-county-influence-map`
2. Extract this ZIP.
3. Upload all files directly to the repository root.
4. Commit to `main`.
5. Open the repository:
   **Settings → Pages**
6. Under **Build and deployment**, select:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/(root)**
7. Save.
8. GitHub will publish a site similar to:
   `https://YOUR-USERNAME.github.io/cumberland-county-influence-map/`

No backend or build process is required.

## Main files

- `index.html` — main investigative GUI
- `styles.css` — responsive visual system
- `app.js` — graph, filtering, timeline, ledger, campaign overlay and CSV logic
- `data.js` — all nodes, edges, events and source metadata
- `sources.html` — source-provenance register
- `project.json` — release metadata

## Updating the evidence

Most updates only require editing `data.js`.

Each relationship can contain:

- `id`
- `source`
- `target`
- `grade`
- `pathway`
- `relationship`
- `date`
- `amount`
- `amount_type`
- `decision`
- `evidence`
- `verified`
- `desc`
- `industry`
- `recipient_type`
- `later_decision_link`
- `sources`

## Recommended next release

Version 5.1 should ingest primary campaign-finance filings and government records line-by-line so every relevant transaction can be represented as:

`payer → recipient → amount → transaction date → filing/report ID → employer/industry → subsequent public decision chronology`

Additional high-value records:
- executed PAX-1 water/sewer agreement
- executed community-benefit agreement
- PPL/PJM interconnection documents
- Middlesex roll-call votes and recusals
- parcel deeds and ownership history
- county and township campaign reports
- CAEDC/CCIDA minutes tied to relevant projects
- court docket numbers, orders and rulings
