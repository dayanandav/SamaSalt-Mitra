# Data licences

| Data | Source | Licence / terms | Where |
|---|---|---|---|
| 246,068 Indian medicine brands with printed MRPs and compositions | "A-Z Medicine Dataset of India", Shudhanshu Singh, Kaggle (Nov 2022) — https://www.kaggle.com/datasets/shudhanshusingh/az-medicine-dataset-of-india — normalised by SameSalt's pipeline (github.com/darshanrajagoli/samesalt, MIT: see THIRD_PARTY_NOTICES.md) | CC BY-SA 4.0. Changes: salt names normalised to INN spelling, strengths standardised to mg, canonical composition keys and NTI flags added, converted to SQLite/D1. Any redistribution of the derived table must keep this licence and attribution. | Static files `public/meds/` served by the site (built by `data/build_meds.mjs`; D1 table `medicines` is the test fallback); `test/fixtures/*.json` samples. Credited on the site: privacy page, "Data sources" (2.0.22) |
| Jan Aushadhi (PMBJP) product basket with MRPs | Pharmaceuticals & Medical Devices Bureau of India (PMBI), Department of Pharmaceuticals, Government of India — https://janaushadhi.gov.in/product-portfolio/product-mrp-list | Public government information; reproduced with source and download date | D1 table `ja_products` (built by `data/build_ja.py`) |
| PIN code locations | India Post, All India Pincode Directory — https://data.gov.in | Government Open Data License - India | D1 table `pin_locations`, files `public/meds/kp/` (built by `data/build_pins.mjs`, `tools/kendra-files.mjs`) |
| Jan Aushadhi Kendra list | PMBI — https://janaushadhi.gov.in/locate-kendra | Public government information; reproduced with source and download date | D1 table `kendras` |

The synthetic strip images in `evals/images/` are rendered by `evals/render_strips.py` (plain text on a generic foil, no logos or real packaging artwork) and are MIT-licensed with the code.
