<p align="center"><img src="logo/SamaSalt_Mitra_App_GitHub_Icon_512x512.png" width="160" alt="SamaSalt-Mitra logo"></p>

# SamaSalt-Mitra — same medicine, lower price

**Type a medicine's name (or photograph the strip or the prescription) in English, ಕನ್ನಡ or हिन्दी. SamaSalt-Mitra shows every brand with exactly the same salt, strength, form and release, ranked by price, the Jan Aushadhi generic and its government MRP, the NPPA ceiling price, and the nearest Jan Aushadhi Kendras by distance. Every lookup is counted anonymously on a public impact page.**

**Live app:** https://samasalt-mitra.samasalt-mitra-worker.workers.dev · **Impact dashboard:** [/impact](https://samasalt-mitra.samasalt-mitra-worker.workers.dev/impact) · **Privacy and data sources:** [/privacy](https://samasalt-mitra.samasalt-mitra-worker.workers.dev/privacy) · **Demo video (2:37, v1.0):** https://youtu.be/FBDnSkhKEH0

Current version: **2.0.22** (12 Dec 2026). Release history and what comes next: [`docs/ROADMAP.md`](docs/ROADMAP.md).

Started as an entry for **Code for a Billion — Bharat Agentic-AI Hackathon 2026**, Health track ([submission #24](https://github.com/karlmehta/code-for-a-billion/issues/24)), built in **AgentFoundry** ([how](#how-agentfoundry-was-used)). Field pilot with **Uttara Karnataka Sneha Loka (UKSL)**, North Karnataka ([pilot guide](docs/PILOT.md)).

![SamaSalt-Mitra on a phone: home, the result for Dolo 650 with the saving, and the answer in Kannada](docs/img/screens.png)

---

## The problem

- **Indians pay for health care out of their own pockets.** Out-of-pocket spending was **39.4% of India's total health expenditure in 2021-22** (total health expenditure ₹9,04,461 crore), per the Government's National Health Accounts estimates ([PIB, Oct 2024](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/oct/doc2024104408201.pdf)).
- **Medicines are the biggest part of that bill, and they push people into poverty.** Purchase of medicines is the single largest component of household out-of-pocket payments; in 2011-12 out-of-pocket spending on medicines alone pushed **3.09% of India's population, about 38 million people, into poverty** (Selvaraj, Farooqui & Karan, *BMJ Open* 2018;8:e018020, [PMC5988077](https://pmc.ncbi.nlm.nih.gov/articles/PMC5988077)).
- **The same molecule is sold under hundreds of brands at very different prices.** In the 246,068-product dataset SamaSalt-Mitra uses, paracetamol 650 mg tablets alone come in **522 distinct brands**, from **₹0.33 to ₹23.80 per tablet**; Dolo 650 is ₹2.28 per tablet. Nothing at the counter tells the patient that.
- **The government generic exists but people don't find it.** Jan Aushadhi (PMBJP) medicines are priced **50-80% below comparable brands**; over **18,000 Kendras** sell **2,110 medicines**, and by June 2025 Jan Aushadhi sales had saved citizens an estimated **₹38,000 crore** ([PIB backgrounder, 7 Mar 2026](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc202637814101.pdf)). The patient still has to know the generic name, that it is *exactly* the same composition, and where the nearest Kendra is.

The government's own Jan Aushadhi Sugam app searches generics by name. SamaSalt-Mitra starts from what the patient actually holds (a name, a strip or a prescription, often in a language and script they don't read), compares against **every** branded equivalent too, answers in Kannada or Hindi, and is built to be used by patients alone or **by NGO volunteers with patients**, with impact measured from day one.

## Safety rules (never broken)

- **Same salt + same strength + same form + same release only.** 650 mg never matches 500 mg; SR never matches plain; paracetamol + caffeine never matches paracetamol.
- **Ask, don't guess.** When a typed name or a photo could mean more than one medicine (a salt with no form, a brand name shared with another salt, a brand with two or more salts), the app shows choices with their salts and asks; it never picks one.
- **Never dosage advice.** Every answer ends with "check with your doctor or pharmacist before switching".
- **Narrow-therapeutic-index medicines** (warfarin, thyroxine, antiepileptics, transplant drugs, lithium, digoxin…) get a red warning and **no** cheaper option of any kind. The list only grows.
- **No model writes a price or a safety line.** Prices come only from published data; every answer is composed from templates in `public/strings.js`.
- **Incomplete data is never answered.** The 2022 brand list keeps at most two salts per brand; the 6,189 brands cut from three or more salts are marked incomplete and the patient is asked to check the strip.
- **The impact log stores no personal data** (see [Privacy](#privacy)).

These rules are tested in `test/core.contract.test.mjs` and guarded by the [test lock](#tests-and-accuracy).

## What it does

**Finding the medicine**
- **Type first.** The home screen opens on a name box (any script: `ಡೋಲೋ 650`, `पैन 40 टैबलेट`, `dolo650`, `PCM 500`), with suggestions while typing, "Did you mean…", short forms and a sounds-like index for Kannada and Hindi spellings. On phones the home screen fits one screen.
- **Or a photo.** A strip photo is read by a vision model (brand, salts, strengths, form, release); smaller photos on slow links. A **prescription photo** lists the medicine names only; nothing is priced until the patient taps one.
- **Salt + strength** works too ("Paracetamol 650 mg tablet"): choices of every verified product, Jan Aushadhi first.

**The answer**
- **Same-salt brands ranked by price per tablet**, with "save up to ₹X on one pack" (hidden for two-salt medicines, where the old data can't be trusted).
- **Jan Aushadhi generic + official MRP and drug code**, with "Is the quality the same?".
- **Government maximum price (NPPA)** when one is published for that composition.
- **Nearest Kendras by distance** (≈ km) from a PIN or "Use my location" (rounded to about 1 km, never stored), with opening hours.
- **English, Kannada or Hindi**, with a Listen button and a larger-text switch.

**After the answer**
- **Show to the pharmacist** list for the visit, with pack counts; **Show this to your doctor** (English, printable, no prices or doses); **Share**.
- **My monthly medicines:** keep the list on the phone for next month (off by default, never sent).
- **Order for pickup** from a registered Kendra by WhatsApp/SMS (nothing stored; pilot).
- **Chat** with the same tools and rules, and **Add to home screen**.
- **Works on a weak network:** the app's files stay on the phone; a check waits for the internet and runs when it returns; the same check again in a visit sends nothing.

**For partners and staff**
- **`/impact`:** anonymous figures, by month, CSV and printable report. Test traffic is never counted.
- **Kendra registry** (`/kendra`, pilot): Kendras register by email or with a Registrar; a Reviewer approves (three confirmations + a note); every action is logged. QR posters (`/poster`) open the app for that Kendra. Phone numbers are shown to test traffic only until PMBJP agrees.
- **Staff console** with roles (Registrar, Reviewer, Admin, system owner): Kendras, volunteers, and a missing-medicines list (names patients searched for that the data lacks; added from the strip and approved by another person).
- **Developer data import** (`/dev?dev=1`): new PMBI product MRP lists and NPPA ceiling lists → preview the changes → apply.
- **Volunteer mode** with a printable QR page; registered volunteers and a **WhatsApp bot** are built and run on the test site (parked on live).

### Live switches

| Feature | Live | Test site |
|---|---|---|
| Chat in the app | on | on |
| Kendra phone numbers (`KENDRA_REGISTRY`) | pilot (test traffic only) | public |
| Order for pickup (`ORDER_REQUESTS`) | pilot | public |
| Registered volunteers (`VOLUNTEER_REGISTRY`) | off | on |
| WhatsApp bot (`WHATSAPP_BOT`) | off | on |

## Architecture

```mermaid
flowchart LR
  subgraph Phone["Phone browser (mobile web, works offline)"]
    UI["index.html + app.js<br/>en / kn / hi strings<br/>sw.js keeps the app's files"]
  end
  subgraph CF["Cloudflare (free plan)"]
    W["Worker: /api/ask, /api/chat,<br/>/api/prescription<br/>agent = fixed tool plan + trace"]
    AI["Workers AI<br/>Llama 4 Scout / Mistral Small (vision)<br/>Llama 3.3 70B (text)"]
    F[("Static files public/meds/<br/>246k brands, sounds-like index,<br/>Jan Aushadhi copy, Kendras by PIN")]
    D1[("D1<br/>ja_products · kendras · pin_locations<br/>ceiling prices · staff · lookups (anonymous)")]
  end
  UI -- "name / photo (in memory only), lang, PIN" --> W
  W -- "read_strip / understand_text" --> AI
  W -- "identify · same_salt" --> F
  W -- "jan_aushadhi · ceiling · kendra" --> D1
  W -- "answer + trace" --> UI
  W -- "1 anonymous row" --> D1
  D1 --> IMP["/impact dashboard"]
```

The agent is a **fixed, auditable tool plan** — `read_strip → identify_medicine → find_same_salt → jan_aushadhi_match → ceiling_price → nearest_kendra → compose_answer` — not a free-running LLM. Models are used only to read a photo and to understand free text in any script. Every price, match and safety line comes from deterministic tools over published data. Every step is returned to the page ("How SamaSalt-Mitra worked this out").

**Staying inside the free plan.** The brand list ships as ~10,500 static files (`data/build_meds.mjs`), because a free D1 database allows 100,000 rows written a day and the list needs ~740,000. The Jan Aushadhi list is kept in memory, then in one snapshot row, then in a deployed copy; Kendras near every PIN are files too. A typical check reads about 0 database rows and writes 3, which gives a capacity of about 30,000 typed checks a day. Photos are limited to 10 per device per day plus a daily total, and every endpoint has a per-address rate limit (the address is only a counter key, never stored). Details: [`docs/OPERATIONS.md`](docs/OPERATIONS.md).

| Path | What |
|---|---|
| `worker/src/agent.js` | tool plan, trace, safety (NTI, two salts, incomplete), prescription reading |
| `worker/src/tools.js` | `identify_medicine`, `find_same_salt`, `jan_aushadhi_match`, `ceilingPrice`, `nearest_kendra`, choices ("ask, don't guess") |
| `worker/src/normalize.js` | canonical composition key — a 1:1 port of SameSalt's Python pipeline (parity test) |
| `worker/src/vision.js` | `read_strip` (vision, model fallback) and `understand_text`; prompts from `.codenow/agent-studio/prompts/` |
| `worker/src/medstore.js` | reads the static brand files (D1 fallback in tests) |
| `worker/src/index.js` | API, anonymous impact log, `/api/impact`, `/api/health` |
| `worker/src/limits.js` | rate limits and the photo limit |
| `worker/src/admin.js`, `kendra.js`, `volunteers.js`, `missing.js` | staff sign-in, roles, Kendra registry, volunteers, missing medicines |
| `worker/src/whatsapp.js`, `watext.js` | WhatsApp bot (test site) |
| `public/` | the web app: `index.html`/`app.js`, `rules.js` (what the page may show), `strings.js` (all text), `/impact`, `/kendra`, `/poster`, `/volunteer`, `/privacy`, `/dev` |
| `worker/migrations/` | D1 schema (0001–0017) |
| `data/` | the brand database (`raw/brands.db.gz`) and the official lists; builds the brand files and D1 seed SQL from SameSalt's database and the official PMBJP, NPPA and India Post lists |
| `tools/` | `backup.mjs` (D1 export + the deployed copies), `test-lock.mjs`, demo-video recorder |
| `.github/workflows/` | all tests on every push; a live-site check every few hours |

**Cost: ₹0** on Cloudflare's free plan; no paid keys.

## Tests and accuracy

- **Unit tests:** `node tools/test-lock.mjs run` → **268/268 pass** in 50 test files, plus `python test/test_build_ja.py`. They cover the core design rules, matching, strengths and forms, two-salt and incomplete brands, NTI handling, the three languages, Kendra distance, limits, caching, the database-read budget and the page layout.
- **Test lock:** `test/APPROVED.json` records every approved test file. The pre-commit hook (`git config core.hooksPath .githooks`) and CI block any commit where a test fails or a test file changed without the owner's approval.
- **Search test set:** 408 cases built from the data, including Kannada and Hindi spellings, misspellings, short forms and look-alike brands: **408/408 pass, 0 wrong matches** (`node --import ./test/register-md.mjs evals/run_search_evals.mjs`, runs on your computer with no Cloudflare use).
- **Brand audit:** all 241,990 brand names were checked against the matching rules; wrong strength matches went from 2,383 to 0. Doubtful names are kept for review.
- **End-to-end evals** (`node evals/run_evals.mjs`, [`evals/RESULTS.md`](evals/RESULTS.md)): 23/23 on 18 strip photos and 5 typed queries.
- **Honest limits:** the eval photos are **synthetic renders**, cleaner than real foil strips; real-world photo accuracy will be measured in the pilot. Brand prices are **printed MRPs from a November 2022 dataset**: they show relative price differences, but today's shelf price may differ, so the app never flags a brand as "overpriced" and the patient checks the MRP on the strip.

## Data sources

| Data | Source | Date |
|---|---|---|
| 246,068 brands: name, manufacturer, composition, printed MRP, pack | [A-Z Medicine Dataset of India](https://www.kaggle.com/datasets/shudhanshusingh/az-medicine-dataset-of-india) (Shudhanshu Singh, CC BY-SA 4.0), normalised by [SameSalt's pipeline](https://github.com/darshanrajagoli/samesalt/tree/main/pipeline); copy in `data/raw/brands.db.gz` | Nov 2022 |
| Jan Aushadhi products + MRPs: 2,439 listed, **1,914 loaded** | PMBI: [janaushadhi.gov.in — product MRP list](https://janaushadhi.gov.in/product-portfolio/product-mrp-list) | 11 Oct 2026 |
| Jan Aushadhi Kendras: **19,986** | PMBI: [janaushadhi.gov.in — locate Kendra](https://janaushadhi.gov.in/locate-kendra) | 12 Oct 2026 |
| Government ceiling prices | NPPA: [nppa.gov.in](https://nppa.gov.in) | when loaded |
| PIN code locations | India Post All India Pincode Directory, [data.gov.in](https://data.gov.in) (Government Open Data License – India) | — |

The app shows the list date under every Jan Aushadhi price and Kendra list. Of 2,439 Jan Aushadhi products, 525 (multivitamins, devices, unclear strengths) are left out on purpose rather than guessed (`data/build_ja.py`). Kendras are shown by PMBJK code and address, because the official name column is often the licensee's personal name. Credits are on the [privacy page](https://samasalt-mitra.samasalt-mitra-worker.workers.dev/privacy#sources); licences in [DATA_LICENSE.md](DATA_LICENSE.md).

## Privacy

- Photos are read in memory and **never stored**.
- Per lookup, the impact log stores: time, matched medicine, per-unit prices, the saving for one pack, language, the **first 3 digits** of the PIN if typed, how the medicine was found, self/volunteer mode (an approved volunteer's code only), a random per-browser token for counting unique users, and the optional "did you switch?" answer.
- The photo limit keeps a random device code and a count, deleted after 2 days. Rate limits use the address only as a counter key.
- **No names, phone numbers, IP addresses, user agents or precise locations.** "Use my location" is rounded to about 1 km and not stored; "My monthly medicines" stays on the phone.
- Test traffic (evals, developer checks with `?dev=1`, localhost) is flagged and **excluded from every number on /impact**.

Full text in English, Kannada and Hindi: [/privacy](https://samasalt-mitra.samasalt-mitra-worker.workers.dev/privacy).

## How AgentFoundry was used

The project was developed in the **AgentFoundry desktop IDE** (details: [`docs/AGENTFOUNDRY.md`](docs/AGENTFOUNDRY.md)).

- **SMART-Code** reviewed the Kannada and Hindi strings; 12 of 17 suggestions were applied (transcript in `docs/agentfoundry/`).
- **Agent Studio:** the agent's tool plan, guardrails and models are in `.codenow/agent-studio/agents/samasalt-mitra.json`.
- **Prompts** `read_strip`, `understand_text` and `read_prescription` are authored in AF's Prompts store and bundled into the Worker as-is.
- **Evals and Runs:** the `understand-text` suite (12/12) runs in AF's Evals tab; eval runs are written as AF run JSONL (`.codenow/runs/`) and replayed in the Runs tab, which found and fixed a strip-composition bug.

## Run it yourself

Prerequisites: Node 22+, Python 3.11+ and a free Cloudflare account. The brand database is included as `data/raw/brands.db.gz` (from [SameSalt](https://github.com/darshanrajagoli/samesalt), MIT; data CC BY-SA 4.0); the build scripts unpack it to `data/build/` by themselves.

```bash
git clone https://github.com/dayanandav/SamaSalt-Mitra && cd SamaSalt-Mitra
git config core.hooksPath .githooks                                        # test lock

# brand files (public/meds/, ~10.5k files, uploaded by wrangler deploy)
node data/build_meds.mjs

# tests
node tools/test-lock.mjs run

# Cloudflare: database
cd worker && npm install
npx wrangler login
npx wrangler d1 create samasalt-mitra            # put the id in wrangler.toml
npx wrangler d1 migrations apply samasalt-mitra --remote

# Jan Aushadhi data: the official files are in data/raw/ (see data/raw/README.md)
cd .. && python data/build_ja.py --products data/raw/ja_products_2026-10-11.csv --list-date 2026-10-11
cd worker && npx wrangler d1 execute samasalt-mitra --remote --file ../data/build/ja.sql -y
cd .. && python data/build_ja.py --kendras data/raw/kendras_2026-10-12 --list-date 2026-10-12
cd worker && for f in kendras meta-ja; do npx wrangler d1 execute samasalt-mitra --remote --file ../data/build/$f.sql -y; done

# deployed copies (Jan Aushadhi list, Kendras by PIN): made by the backup, before each deploy
cd .. && node tools/backup.mjs
cd worker
npx wrangler dev        # local (all local traffic is flagged as test)
npx wrangler deploy     # https://samasalt-mitra.<your-subdomain>.workers.dev
```

Test site: `npx wrangler deploy --env staging` ([`docs/TESTING.md`](docs/TESTING.md)). Running the live service (monitoring, backups, free-plan limits): [`docs/OPERATIONS.md`](docs/OPERATIONS.md). Own domain: [`docs/DOMAIN.md`](docs/DOMAIN.md).

## Pilot

A field pilot with **Uttara Karnataka Sneha Loka (UKSL)**, an NGO in North Karnataka, with volunteers using volunteer mode with patients. Disclosure: the builder's father is a trustee of UKSL. The volunteer guide in English and Kannada is in [`docs/PILOT.md`](docs/PILOT.md). Usage numbers are on the [impact page](https://samasalt-mitra.samasalt-mitra-worker.workers.dev/impact) only.

## Contact and authors

- **Primary contact and maintainer:** Dayananda V — GitHub [@dayanandav](https://github.com/dayanandav). Contact through GitHub for questions, data corrections or partnership requests.
- **Original author:** Darshan Prakash Rajagoli — GitHub [@darshanrajagoli](https://github.com/darshanrajagoli). He started this project (first version, Oct 2026) and wrote [SameSalt](https://github.com/darshanrajagoli/samesalt), whose matching pipeline and brand database it uses.

## License

Code: [MIT](LICENSE). Includes code and data from [SameSalt](https://github.com/darshanrajagoli/samesalt) (MIT, Copyright (c) 2026 Darshan Rajagoli): see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Data: see [DATA_LICENSE.md](DATA_LICENSE.md) (the brand dataset is CC BY-SA 4.0). SamaSalt-Mitra is an information tool, not medical advice.
