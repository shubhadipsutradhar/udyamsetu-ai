# UdyamSetu AI
**GHCI 2027 Round 2 | Founder's Edge: GenAI for Equitable Entrepreneurship**

UdyamSetu helps a first-time or small-town founder move from an idea to a concrete next action. The fictional starter profile is a homemade snack business in Siliguri with a ₹10,000 budget. No claim of real market validation or funding is made.

## Quick start (Windows, macOS or Linux)
1. Install Node.js 22 or newer from https://nodejs.org/.
2. Clone this repository (`git clone https://github.com/shubhadipsutradhar/udyamsetu-ai.git`) or download the ZIP from Code → Download ZIP. Open a terminal in the project folder.
3. Run `npm start` (no dependencies to install).
4. Open **http://127.0.0.1:3000** in Chrome or Edge.
5. Run `npm test` to run the included Node tests.

### Enable live GenAI before recording the submission
1. Obtain a Gemini API key from Google AI Studio: https://aistudio.google.com/apikey.
2. Copy `.env.example` to `.env` (Windows PowerShell: `Copy-Item .env.example .env`; macOS/Linux: `cp .env.example .env`).
3. Set `GEMINI_API_KEY` to your key and `GEMINI_MODEL` to a supported text model available to your account. Default: `gemini-3.8-flash`. Never commit the key.
4. Restart `npm start`. The sidebar reports configuration, not proven availability. In Idea Lab or AI Co-founder, tick consent and click generate. Check the result label **Live Gemini response**.
5. If the key/model/network is unavailable, or consent is off, the app returns an explicitly labeled guided template. The template is deterministic, not GenAI; mentor fallback does not answer arbitrary questions. A real live-API smoke test with your key is still required.

## What works today
| Feature | Status |
|---|---|
| Responsive workspace; editable founder profile; progress checklist | Implemented; local browser storage |
| English, Bengali, Hindi labels and templates | Implemented; dynamic user-entered values remain as entered |
| Idea pressure-test, pitch and customer-message drafts | Implemented guided templates + configurable real Gemini API |
| Mentor question interface | Live Gemini when enabled; generic actionable template otherwise |
| Price, unit contribution, projected revenue/profit, break-even and budget gap | Deterministic formulas; no AI arithmetic required |
| Official-resource search and ranked reference retrieval | Implemented; five curated resource summaries, keyword retrieval, not live scraping or embedding-based RAG |
| Local inventory add, remove, decrement | Implemented; no order processing or payments |
| Text download, clipboard, optional voice question and read-aloud | Implemented browser APIs; speech availability, language voices, permission and possible browser-provider processing vary |
| API consent, secret isolation, optional Basic Auth, validation, rate limit, CSP, no raw prompt logs | Prototype safeguards; not a security audit |
| Actual grant submission, eligibility matching, verified competitor/market sizing, public shop checkout, human mentor matching | Proposed only |
| Account sync, encrypted database, continuous corpus refresh, vector search, production multi-tenant authentication | Proposed only |

## Design and technical approach
Browser (HTML/CSS/ES modules) sends a validated profile, task, language, optional question and affirmative consent to Node HTTP API. Browser localStorage retains profile/checklist/inventory locally until reset. No database; outputs remain in memory. Backend applies size/rate/origin checks, calculates metrics, selects relevant official source summaries by keyword, then combines them with the prompt to the Gemini REST endpoint if configured and consented. Model output is displayed as escaped plain text; official URLs come from the curated file, never the model. The model can still hallucinate: it is guidance only. No system executes the model's advice or submits forms.
- API: GET /api/health and POST /api/generate (kind: plan/pitch/chat/message; lang: en/bn/hi; profile; query; consent).
- Formulas: contribution = price - variable cost; revenue = price × units; estimated profit = contribution × units - fixed cost; break-even = ceil(fixed cost/contribution) when positive; illustrative budget gap = max(0, fixed + batch variable cost - initial budget).
- Sample ₹80 price, ₹45 variable cost, ₹1,500 monthly fixed cost, 100 monthly units: ₹35 contribution, 43 units break-even, ₹8,000 revenue, ₹2,000 estimated profit. Excludes tax, financing and unexpected costs. No actual sales.
- Source corpus: public/resources.json. Curated public links, not scraped or complete. Relevant entries are ranked by exact keyword matches, with general resources included. This is lightweight retrieval-augmented prompting; it is not a vector database or live verification.
- Official resources: https://udyamregistration.gov.in/ (MSME registration), https://www.myscheme.gov.in/ (scheme discovery), https://www.gst.gov.in/ (GST), https://foscos.fssai.gov.in/ (food registration/licensing), https://champions.gov.in/ (MSME support). Verify current applicability at the official portal and with qualified advisors.
- Provider docs: https://ai.google.dev/gemini-api/docs/text-generation and https://ai.google.dev/gemini-api/docs/api-key.
- No real users were tested. Source links and summaries should be reviewed before real deployment.

## Privacy and security
No identifiers are required. Do not enter Aadhaar, PAN, email, bank information or personal contact data. A basic pattern filter blocks some such values before API calls; it is not comprehensive. The server has no persistent prompt database or raw request logging. Browser storage is not encrypted and may be visible on a shared device. Reset deletes the demo workspace locally (sample is restored). A consenting live request transmits business profile, query, computed metrics and curated source summaries to Gemini, subject to provider terms. Browser voice services may separately process audio. Use text if privacy is important. Key stays on server; .env is ignored. CSP, output escaping, request body limits, JSON-only API, origin check, rate limit and optional Basic Auth are implemented. Default server binds localhost. For a public deployment set a strong APP_PASSWORD, expose only over HTTPS, use per-user auth and tenant isolation, configure quotas, audit logs without PII, threat-test, and rotate secrets. Basic Auth is a demo access gate, not production identity management.

## GHCI 2027 Round 2 submission

Public source repository: https://github.com/shubhadipsutradhar/udyamsetu-ai

The presentation, architecture diagram, demonstration script and test checklist are in [docs/](docs/). The repository does not include a private .env or API key. The live Gemini demonstration requires your own key and a successful API smoke test. The video recording and competition portal submission are separate tasks.

## Proposed scale plan and evaluation
Pilot with local self-help groups and college entrepreneurship cells. Use consented task-completion studies with English/Bengali/Hindi participants. Measure time to first actionable plan, correct break-even calculation, task completion, source click-through, comprehension and hallucinated eligibility claims; disaggregate by language. No outcome metrics are claimed. Add PostgreSQL with tenant-scoped access, refreshable official-source index with dates, model cache only for non-sensitive public context, queue/concurrency budgets, human review and multilingual feedback. Enable mentor referrals and a public catalog only after pilots.
