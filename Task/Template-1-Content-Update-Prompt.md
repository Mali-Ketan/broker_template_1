# TEMPLATE 1 — COMPLETE INSURANCE CONTENT UPDATE PROMPT

> **Scope:** `D:\Projects\Broker Websites\Template 1\` only.
> **Task:** Rewrite the content of every page, section and element so it reads like a professional Indian insurance broker website.
> **Do not change:** the UI, layout, CSS, JS or images. **No new script/data files.** Edit text directly inside each `.html` file.

---

## 0. HOW TO USE THIS PROMPT

1. Fill in **Section 3 (Brand Data Block)** with the client broker's real details. If a value is unknown, keep the default shown. Do not invent values.
2. Give this whole file to the AI agent and tell it to work on `Template 1` only.
3. The agent works in phases (**Section 12**). After each phase it reports which files it changed.
4. At the end it writes a report: `Task/Template-1-Content-Update-Report.md` (**Section 13**).

---

## 1. YOUR ROLE

Act as a **Senior Insurance Domain Content Strategist and Copywriter** with 15+ years in the Indian insurance market. You combine:

- **Indian insurance broking expertise.** You know the IRDAI (Insurance Brokers) Regulations 2018, the Insurance Act 1938, IRDAI master circulars and policyholder-protection rules.
- **Retail product knowledge:** health, motor, life/term, travel, home, personal accident, micro/pocket insurance.
- **Commercial and corporate risk knowledge:** fire and property, marine cargo, engineering (CAR/EAR), cyber, group health and employee benefits, commercial vehicles.
- **Claims and servicing experience:** cashless/reimbursement, surveyors, TPAs, endorsements, renewals, grievance and Ombudsman routes.
- **Web copywriting and SEO skills:** clear headings, scannable text, honest CTAs, meta titles/descriptions, accessible alt text.
- **Compliance awareness:** no misleading claims, no guaranteed outcomes, correct broker-vs-insurer roles.

Write like a trusted senior advisor explaining things to a customer across the table: **expert, calm, plain-language, honest, specific.**

---

## 2. PROJECT CONTEXT

- **Business model:** We are a **B2B insurance platform**. We build white-label websites for **insurance broker clients** (IRDAI-licensed direct brokers). Template 1 is one of 4 templates. **Only Template 1 is changed in this task.**
- **Who visits the site:** individuals and families, vehicle owners, travellers, SMEs, corporates and HR teams, all in India.
- **What the site does:** educates, builds trust, explains products, helps people choose, and supports claims, renewals and servicing. It is **not** an insurer and **not** a direct "buy now" checkout.
- **Tech:** static HTML5 + Bootstrap 5 + Bootstrap Icons + AOS animations. CSS: `assets/css/style.css` and `responsive.css`. JS: `assets/js/main.js` and `gsap.js`. **Header, top bar, footer, floating buttons and cookie banner are repeated inside each of the 48 HTML files**, so they must be updated in every file and kept identical.

### 2.1 File list (49 pages)

```text
Template 1/
├── index.html                         (Home)
├── 404.html                           (Not found)
├── insurance/
│   ├── index.html                     (All Insurance Portfolios hub)
│   ├── health-insurance.html          (Pillar)  ├── health-portability.html  ├── top-up-health.html
│   ├── group-health-insurance.html    ├── personal-accident.html
│   ├── motor-insurance.html           (Pillar)  ├── car-insurance.html  ├── bike-insurance.html
│   ├── commercial-vehicle.html        ├── passenger-carrying-vehicle.html  ├── goods-carrying-vehicle.html
│   ├── travel-insurance.html          (Pillar)  ├── international-travel-insurance.html  ├── domestic-travel-insurance.html
│   ├── life-insurance.html            (Pillar)  ├── term-insurance.html
│   ├── business-insurance.html        (Pillar: SME & Corporate)
│   ├── fire-insurance.html            ├── marine-insurance.html  ├── contractors-all-risk.html  ├── cyber-insurance.html
│   ├── home-insurance.html
│   └── pocket-insurance.html          (Pillar)
├── services/  claims.html · claim-support.html · renewals.html · policy-support.html · advisor-support.html
├── company/   about.html · why-us.html · partners.html · careers.html · contact.html · grievance.html
├── resources/ index.html · insurance-guides.html · articles.html · article-detail.html · glossary.html · faq.html
└── legal/     privacy.html · terms.html · disclaimer.html · cookie-policy.html · accessibility.html
```

---

## 3. BRAND DATA BLOCK (fill this first; use these exact values everywhere)

| Token | Current value in Template 1 (default) | Where it appears |
|---|---|---|
| `BRAND_SHORT` (logo text) | **"Logo"** ← placeholder; replace with the short brand name, e.g. `Beyondsure Brokers` | Header and footer `.brand` link, in all 48 files |
| `BRAND_LEGAL` | `Beyondsure Brokers Pvt. Ltd.` | Footer, copyright, legal pages, grievance, about |
| `IRDAI_REG_NO` | `8XX` ← placeholder; must be the real licence number | Top bar, footer, disclaimer, grievance, about |
| `LICENCE_CATEGORY` | `Direct Broker (Life & General)` | Top bar, footer, legal pages |
| `LICENCE_VALID_TILL` | `28-02-2029` | Top bar, footer |
| `CIN` | *(not shown yet; add only if provided, as text in the existing footer line)* | Footer line |
| `PRINCIPAL_OFFICER` | `[Principal Officer Name]` | Grievance, about |
| `GRIEVANCE_OFFICER` | `[Grievance Officer Name]` | Grievance page |
| `ADDRESS` | `402, Signature Square, SG Highway, Bodakdev, Ahmedabad, Gujarat 380054` | Top bar, footer, contact, about, grievance |
| `PHONE_DISPLAY` / `PHONE_TEL` | `+91 79 4000 8899` / `+917940008899` | Top bar, footer, floating call, contact |
| `WHATSAPP` | `917940008899` | Floating WhatsApp link |
| `EMAIL` | `demo@insurancebrokers.com` ← demo placeholder | Top bar, footer, contact |
| `GRIEVANCE_EMAIL` | `[grievance@domain]` | Grievance page |
| `WORKING_HOURS` | `Mon–Sat, 9:30 AM – 6:30 PM IST` | Contact, grievance |
| `INSURER_COUNT` | `30+` ← use only if true; otherwise "multiple leading insurers" | Home, hub, why-us, partners |
| `CITY` / `REGION` | `Ahmedabad, Gujarat` | About, contact |

**Rules:**
- Use the values exactly as filled, and identically on every page.
- Where a value is still a placeholder, use the bracket form, e.g. `[Grievance Officer Name]`, so it is easy to find later with search. **Never invent** licence numbers, names, statistics, awards, years in business, claim-settlement figures, customer counts or ratings.
- `tel:`, `mailto:` and `wa.me` links: update the `href` value to match the brand data. This is the **only** `href` change allowed.

---

## 4. GOLDEN RULES (non-negotiable)

### 4.1 Zero UI change
**Do not change:**
- Any HTML tag, nesting, `class`, `id`, `data-*` (including `data-aos`, `data-float`, `data-bs-*`) or `style` attribute
- The number of sections, cards, list items, table rows/columns, steps, chips/badges, FAQ items or form fields
- Image `src`, icon classes (`bi bi-*`), CSS, JS or fonts
- Links (`href`), except `tel:`/`mailto:`/`wa.me` per Section 3
- The demo theme switcher (`#themeSel`) in the footer. Leave it untouched; list it in the final report as "remove before go-live".
- Commented-out HTML. Leave it as it is.

**You may change only:**
- Visible text: headings, paragraphs, list items, labels, button and link text, badges/chips, table cells, step text, stat labels, FAQ questions and answers, breadcrumbs, cookie text, 404 text
- `<title>`, `<meta name="description">`, `og:title`, `og:description`
- `alt`, `title`, `aria-label` and `placeholder` attribute text, and `<option>` text (not `value`)

### 4.2 Length parity (keeps the UI from breaking)
- Keep every text block within about **±15% of its current character length**.
- Headings must not get noticeably longer. Card titles stay at 2–6 words. Chips/badges stay at 1–3 words. Buttons stay at 2–4 words.
- If a card has 2 lines of description now, write about 2 lines.

### 4.3 Edit directly and keep it simple
- Edit the text in place inside each `.html` file.
- **Do not** create JS/JSON/content files, build steps, includes, templating or find-and-replace scripts that rewrite markup.
- Keep HTML entities valid: `&amp;`, `&middot;`, `&nbsp;`, `&rsquo;`. Use `&amp;` inside text where the file already does.
- Shared blocks (top bar, header nav, footer, floating buttons, cookie banner) must be **word-for-word identical** across all 48 files. Only the relative path prefixes (`../`) differ, and those must not be touched.

### 4.4 Original writing only
- Use the reference websites (Section 5) for **tone, structure and topic coverage only**.
- **Never copy** their sentences, taglines, headings, statistics, product names, trademarks or logos. Never imply a partnership with them.

---

## 5. REFERENCE WEBSITES — WHAT TO BORROW (inspiration only)

### Global commercial brokers (for corporate/SME pages, About, Why Us, Careers, Advisor Support)
| Reference | What to learn from it |
|---|---|
| **Marsh McLennan** | Starts from risk and leads to a solution. Pages are organised by industry and risk type. Insight-led "why this risk matters now" openers. Confident, expert, measured tone. |
| **Aon** | "Helping clients make better decisions" framing. Data- and analytics-backed advice. Clear service lines (commercial risk, health and benefits, wealth). Short, sharp headings. |
| **WTW (Willis Towers Watson)** | Joins people, risk and capital. Strong on employee benefits and group health. Structured "how we help / what you get" sections. |
| **Arthur J. Gallagher & Co.** | Warm, client-first culture. Values-led company story. Practical industry specialisation (construction, transport, manufacturing). |
| **HUB International** | A local, approachable advisor. Clean split between personal, business and employee benefits. Ongoing advocacy and reviews. |
| **Howden** | Independence and specialist expertise. People-first, partnership language. Bold but not boastful. |

### Indian retail aggregators and InsurTech (for retail product pages, resources, FAQs, claims, renewals)
| Reference | What to learn from it |
|---|---|
| **Policybazaar** | Product discovery and comparison. "What is covered / not covered" blocks. Tax-benefit notes. Clear renewal and claim-help messages. Many FAQs. |
| **Ditto Insurance** | Honest, no-spam advisory tone. Plain-English explanations of tricky clauses (room-rent capping, co-pay, waiting periods, PED). "What to look for" checklists. |
| **InsuranceDekho** | Broad product catalogue. Step-by-step how-to guides. Document checklists. Renewal and NCB education. Glossary depth. |
| **Square Insurance** | Corporate employee-benefit programmes. HR-friendly B2B language. Group health administration, claims experience, wellness. |

**Combined voice:** *Global broker credibility + Indian InsurTech clarity.* Commercial pages should sound like Marsh/Aon/WTW. Retail pages should read like Ditto/Policybazaar explainers. Service pages should feel like HUB/Gallagher advocacy.

---

## 6. BROKER POSITIONING AND COMPLIANCE (IRDAI-safe writing)

### 6.1 Roles: always correct
- **The insurer** underwrites the risk, issues the policy, decides claims and pays claims.
- **The broker (us)** advises, compares, explains, places the policy with the insurer, services it, and helps with claims and escalations on the client's behalf.
- **The customer** decides.

### 6.2 Never write (and what to write instead)
| ❌ Forbidden | ✅ Use instead |
|---|---|
| "We underwrite / we insure / our policy / we pay claims / we settle claims" | "We help you place cover with the insurer" / "the insurer settles the claim; we support you through it" |
| "Guaranteed claim approval / 100% claim settlement" | "Dedicated claims assistance and follow-up with the insurer" |
| "Cheapest / lowest price guaranteed / best policy" | "Suitable, value-for-money cover compared across insurers" |
| "Instant issuance" for underwritten products | "Quick issuance where the insurer's underwriting allows" |
| "Flawless", "zero risk", "100%", "always", "never fails" | "Careful", "structured", "thorough" |
| "Best broker in India / No. 1" | No superlatives or rankings unless verified and sourced |
| "100% fiduciary" / "legal allegiance exclusively to you" | "As a licensed broker, we act on your behalf, not the insurer's" |
| "Zero fee" (unless confirmed) | "No additional fee for standard advisory on retail policies — the premium is the same as buying directly from the insurer" *(confirm with client; otherwise use `[fee policy to be confirmed]`)* |
| "GCV classes we underwrite" / "expert commercial underwriting" | "GCV classes we help insure" / "expert commercial insurance advisory" |
| Personal financial or investment advice | General education plus "speak to an advisor for advice specific to you" |

### 6.3 Mandatory disclosures (keep or add as text in the **existing** elements only)
- **Footer statutory line (all 48 pages):** `BRAND_LEGAL · IRDAI Reg. No. IRDAI_REG_NO | LICENCE_CATEGORY | Valid till: LICENCE_VALID_TILL · ADDRESS · PHONE · EMAIL`
- **Footer disclaimer (all 48 pages):** "Insurance is the subject matter of solicitation. Information on this website is general and educational. Cover, benefits and claim decisions are subject to the terms, conditions and exclusions of the policy issued by the respective insurer."
- **IRDAI spurious-call notice:** add it to the footer disclaimer paragraph and on `legal/disclaimer.html` (inside an existing paragraph, no new elements): "IRDAI is not involved in activities like selling insurance policies, announcing bonus or investing premiums. Public receiving such phone calls are requested to lodge a police complaint."
- Tax mentions must always add: "subject to prevailing tax laws; deductions under Sections 80C/80D apply under the old tax regime."
- Insurer-specific numbers (claim settlement ratio, network hospital/garage counts) must be **generic** ("check the insurer's claim settlement record"). Never state figures for a named insurer.

### 6.4 Content balance on every product page
- **About 40% education:** what it is, how it works, key terms
- **About 25% risk awareness:** what happens without cover, common gaps
- **About 20% service:** how we help with choosing, renewal and claims
- **About 10% trust/compliance:** roles and disclaimers
- **About 5% CTA:** one soft, clear next step

---

## 7. WRITING STYLE GUIDE

- **Language:** Indian English with British spelling: *hospitalisation, organisation, colour, licence (noun), programme, cheque, tyre, kerb*. Use it consistently across all pages; no US spellings.
- **Money and numbers:** `₹` symbol; Indian units (*₹15 lakh, ₹1 crore, ₹25,000*); Indian digit grouping (*₹15,00,000*) where full figures are needed.
- **Dates:** `DD-MM-YYYY` or `1 April 2026`.
- **Tone:** expert, warm, honest, calm. No hype, no fear-mongering, no exclamation marks in body text.
- **Sentences:** short, mostly 12–20 words. Active voice. Use "you"/"your" for the customer and "we" for the broker.
- **Jargon:** explain each technical term the first time it appears on a page, e.g. "Insured Declared Value (IDV) — the maximum the insurer pays if the vehicle is stolen or a total loss".
- **Headings:** H1 = benefit plus product (≤ 12 words). H2 = clear topic. H3 = 2–6 words. Use sentence case for H2/H3, matching the current style on each page.
- **CTA vocabulary:** Talk to an Advisor · Compare Options · Get a Policy Review · Request a Callback · Start a Claim · Renew My Policy · Explore Health Cover. Keep each button's meaning matched to where it links.
- **Accessibility:**
  - `alt` = what the image shows plus context (≤ 125 chars). Never "image", "photo" or a file name.
  - `aria-label` = the action, e.g. "Call our advisory desk", "Chat with us on WhatsApp".
- **SEO:**
  - `<title>`: `Primary Keyword – Short Benefit | BRAND_SHORT` (50–60 chars)
  - Meta description: 140–160 chars, with the main keyword and a reason to click
  - `og:title` and `og:description` match the title and description
  - Each page has one clear primary keyword, e.g. "car insurance India", "health insurance portability", "group health insurance for employees"

---

## 8. TERMINOLOGY AND FACT SHEET (use correctly; verify ⚠ items before publishing)

> Rules change. Anything marked **⚠ verify** must be checked against the latest IRDAI circular before go-live. Where unsure, write it generically ("as per current IRDAI guidelines") rather than stating an exact number.

**General / broking**
- IRDAI broker categories (IRDAI (Insurance Brokers) Regulations 2018): Direct Broker (Life / General / Life & General), Reinsurance Broker, Composite Broker. Licence is renewable, typically valid for 3 years. A Principal Officer is mandatory.
- Insurance Act 1938, **Section 45**: a life policy cannot be called into question on any ground after 3 years from the policy/revival date.
- Nomination: Section 39. Beneficial nominees (spouse, parents, children) were introduced by the 2015 amendment.
- Free-look period: **30 days** for new life and health policies ⚠ verify (IRDAI 2024 policyholder-protection regulations).
- Grace period: commonly 30 days (15 days for monthly mode) for life and health ⚠ verify per product. Motor policies have **no grace period**.

**Health**
- Terms to explain correctly: sum insured, family floater, room-rent capping and proportionate deduction, co-payment, deductible, sub-limits, pre-existing disease (PED), initial 30-day waiting period, specific-illness waiting period, PED waiting period, moratorium period, cumulative bonus/NCB, restoration/recharge, day-care procedures, domiciliary, AYUSH, pre- and post-hospitalisation, cashless vs reimbursement, TPA, network hospital, portability, migration, Customer Information Sheet (CIS).
- IRDAI Master Circular on Health Insurance (2024) ⚠ verify:
  - PED waiting period max 36 months; specific-disease waiting period max 36 months
  - Moratorium 60 months
  - Cashless authorisation target within 1 hour; discharge authorisation within 3 hours
  - No upper age bar for buying new health insurance
- Portability: keep accumulated waiting-period credit up to the previous sum insured. Apply well before renewal ⚠ verify the current application window; don't hard-code "45 days" unless verified.
- Top-up applies its deductible **per claim**; super top-up applies it to the **aggregate of claims in the policy year**.
- Tax: **Section 80D** (old regime only) ⚠ verify limits:
  - ₹25,000 for self/family (₹50,000 if a senior citizen)
  - An additional ₹25,000/₹50,000 for parents
  - Preventive health check-up up to ₹5,000 within these limits

**Motor**
- Third-party (TP) cover is mandatory under the Motor Vehicles Act 1988 (Section 146).
- Cover types: Comprehensive · Third-party only · Standalone Own Damage (OD), for vehicles with an active TP cover.
- New vehicles: long-term TP — 3 years for cars, 5 years for two-wheelers.
- Compulsory Personal Accident (CPA) for the owner-driver: ₹15 lakh.
- IDV = manufacturer's listed price minus age-based depreciation (for older vehicles, mutually agreed).
- NCB slabs: 20% → 25% → 35% → 45% → 50% after 1–5 claim-free years. NCB belongs to the owner, not the vehicle; it is transferable and lapses if renewal is more than 90 days after expiry.
- Add-ons: Zero Depreciation, Engine Protect, Return to Invoice, Roadside Assistance, Consumables, Key Replacement, NCB Protect, Tyre Protect, Pay-As-You-Drive.
- Commercial: PCV = **Passenger Carrying Vehicle**, GCV = **Goods Carrying Vehicle**, Miscellaneous/Special vehicles. Valid permit, fitness certificate, appropriate driving licence (badge where required), payload and seating limits.
- A valid PUC certificate is required for renewal ⚠ verify by state.

**Life / term**
- Term = pure protection, no maturity benefit (unless Return of Premium variant).
- Savings/ULIP/endowment = protection plus savings.
- Riders: Critical Illness, Accidental Death Benefit, Waiver of Premium, Disability.
- Human Life Value (HLV); 10–15× annual income is a common **rule of thumb**, not advice.
- Suicide clause: within 12 months of policy start or revival, 80% of premiums paid (or surrender value) is refunded ⚠ verify.
- Tax: Section 80C (old regime), Section 10(10D), subject to conditions.
- Life is **not** different from term; term is a **type of** life insurance. Use "Term insurance vs savings life plans", never "life vs term insurance".

**Travel**
- Overseas medical, emergency evacuation, repatriation, trip cancellation/curtailment, delay, baggage loss/delay, passport loss, personal liability.
- Schengen visa: minimum medical cover €30,000, valid in all Schengen states for the whole stay.
- Property Irregularity Report (PIR) for baggage. Single-trip, multi-trip, student, senior citizen.

**Property / commercial**
- IRDAI standard fire products (from April 2021) ⚠ verify current status:
  - **Bharat Griha Raksha** — homes
  - **Bharat Sookshma Udyam Suraksha** — total value at risk ≤ ₹5 crore
  - **Bharat Laghu Udyam Suraksha** — ₹5 crore to ₹50 crore
  - **Standard Fire & Special Perils (SFSP)** — above ₹50 crore
- Average/underinsurance clause, waived up to 15% in Sookshma/Laghu ⚠ verify.
- Perils: STFI (Storm, Tempest, Flood, Inundation), RSMD (Riot, Strike, Malicious Damage), earthquake, terrorism (add-on). Business Interruption = FLOP (Fire Loss of Profit). Reinstatement value vs market value.
- Marine: Institute Cargo Clauses (A) all risks, (B) and (C) named perils; Inland Transit Clauses (ITC) A/B; Institute War and Strikes Clauses; Open Policy, Specific Voyage, Sales Turnover Policy; Incoterms 2020 (who insures: CIF vs FOB); General Average; surveyor; notice of claim to the carrier within the statutory window.
- Engineering: CAR (Contractor's All Risk), EAR (Erection All Risk), CPM (Contractor's Plant & Machinery), Third-Party Liability, maintenance/defects liability period, testing and commissioning, principal's interest.
- Cyber: first-party (incident response, forensics, data restoration, business interruption, extortion) and third-party (privacy liability, regulatory defence). CERT-In requires incidents to be reported within 6 hours. Digital Personal Data Protection Act 2023 ⚠ verify the penalty amounts before stating them.
- Group health / employee benefits: GMC (Group Mediclaim), GPA (Group Personal Accident), GTL (Group Term Life), maternity cover, Day-1 cover, PED waiver, corporate buffer, parental cover, e-cards, TPA, endorsements (additions/deletions), migration to individual policy on exit.

**Grievance**
- Escalation chain: broker grievance cell → insurer GRO → IRDAI **Bima Bharosa** portal → **Insurance Ombudsman** (Insurance Ombudsman Rules 2017).
- Ombudsman: complaints up to ₹50 lakh; approach after the insurer rejects or doesn't reply within 30 days, and within 1 year of the insurer's reply ⚠ verify.
- IRDAI toll-free helpline number ⚠ verify the current number before publishing.

**Pocket / micro insurance**
- Small-ticket, short-term, single-risk covers: travel, PA, vector-borne disease, gadget, micro-term. Low premium; issued quickly where no underwriting is needed.
- **Not a replacement** for comprehensive cover.

---

## 9. SHARED ELEMENTS — UPDATE IN ALL 48 FILES (identical text)

1. **Skip link:** "Skip to main content".
2. **Top bar:** address · phone · email · `IRDAI Reg. No. IRDAI_REG_NO | LICENCE_CATEGORY | Valid till: LICENCE_VALID_TILL`, using the brand data.
3. **Header brand:** replace the text `Logo` with `BRAND_SHORT` (keep the `<span class="logo-mark">` icon). Toggle `aria-label`: "Open main menu".
4. **Main navigation:** labels must be short and consistent with page H1s:
   - **Insurance ▾**
     - All Insurance Portfolios · Health Insurance · Motor Insurance · Travel Insurance · Life Insurance · SME & Corporate · Pocket Insurance
   - **Services ▾**
     - Claims Process & Guidance (`claims.html`) · Dedicated Claims Support Desk (`claim-support.html`) · Policy Renewals · Policy Servicing · Advisor Support
   - **Resources ▾**
     - Insurance Guides · Articles & Insights · Insurance Glossary · FAQs
   - About Us · Partners · Contact
   - Header buttons: **Renew** · **Claims**. Keep them short; their meaning must match their links.
5. **Footer:**
   - Brand text = `BRAND_SHORT`
   - Tagline (≤ 25 words), e.g. "IRDAI-licensed insurance broker helping families and businesses choose the right cover and get support at claim time across health, motor, life, travel and commercial risks."
   - Column headings: Company · Insurance · Support · Resources · Legal. Link labels must match the header nav wording exactly.
   - Statutory line, disclaimer and spurious-call notice per Section 6.3
   - `© <year> BRAND_LEGAL. All rights reserved.` (keep `<span id="year">`)
   - **Do not touch** the theme selector markup. Its label text "Demo colour theme" may stay; flag it in the report.
6. **Floating buttons:** `aria-label` = "Call our advisory desk" and "Chat with us on WhatsApp". WhatsApp prefilled text: "Hello, I would like help with my insurance."
7. **Cookie banner:** "We use essential cookies to keep this website secure and working properly. Read our Cookie Policy." Button: "Accept".
8. **Inner-page CTA band** (repeated "Need clarity on your policy options?"): write a **page-specific** CTA heading and line for each page, e.g. Car: "Unsure which car cover and add-ons you need?". Keep the same buttons and links.
9. **"At a glance" block** (on most inner pages): an H2 plus 2 short paragraphs and a "Key protection points" list. Make it product-specific, not generic.
10. **"Related insurance categories"** cards: 1-line, product-specific descriptions that explain why a reader of this page should look at that product.
11. **Page hero (`.phero`):** eyebrow/breadcrumb text, H1, 1–2 line lead and button labels, all product-specific.

---

## 10. ELEMENT-LEVEL CHECKLIST (apply on every page)

For each page, review and rewrite **every** item below that exists:

- [ ] `<title>`
- [ ] `meta description`, `og:title`, `og:description`
- [ ] Breadcrumb / eyebrow / kicker labels
- [ ] H1 and hero lead text
- [ ] Hero buttons and trust bullets
- [ ] Every H2 section title and its intro paragraph
- [ ] Every card: title, description, chips/badges, link text
- [ ] Lists and checklists (keep the same item count)
- [ ] Tables: caption, column headers, every cell (keep rows/cols)
- [ ] Step/timeline: number label, stage label, title, text, sub-points
- [ ] Stats/counters: only verified numbers or neutral labels
- [ ] Quotes/testimonials: generic or marked `[client testimonial]`. Never invent named people.
- [ ] FAQ: questions (real customer phrasing) and complete answers (40–90 words each)
- [ ] Forms: labels, placeholders, `<option>` text, help text, submit button, consent line
- [ ] Image `alt`, link `title`, `aria-label`
- [ ] CTA band
- [ ] Shared blocks (Section 9)

---

## 11. PAGE-BY-PAGE CONTENT SPECIFICATION

> Format: **[S#] current section → what the rewritten content must cover.** Keep each section's element count. Current H2/H3 text is shown so you can find it in the file.

### 11.1 `index.html` — Home
**Primary keyword:** insurance broker in India · **Title idea:** "Independent Insurance Broker – Health, Motor, Life & Business Cover | BRAND_SHORT"

- **S1 Hero:** H1 about independent advice plus support at claim time (≤ 12 words; drop the trailing full stop). Lead: understand risk → compare across insurers → claims and renewal support. 3 trust bullets, e.g. "Advice across multiple insurers", "Plain-language policy explanations", "Claims and renewal support".
- **S2 "Our 6 Main Insurance Portfolios":**
  - Rename to "Six insurance portfolios, one advisory team" or similar.
  - Each of the 6 cards gets a 2-line description and 3–4 correct chips:
    - **Health:** Individual & Family · Portability · Top-Up / Super Top-Up
    - **Motor:** Car · Two-Wheeler · Passenger Carrying (PCV) · Goods Carrying (GCV)
    - **Travel:** International · Domestic · Student · Senior Citizen
    - **Life:** Term Insurance · Savings & Retirement · Riders
    - **SME & Corporate:** Fire & Property · Marine Cargo · Employee Benefits · CAR / EAR
    - **Pocket:** Micro Travel · Personal Accident · Super Top-Up · Vector-borne Cover
  - Button text: "Explore Health Cover", etc.
- **S3 "Insurance changes as life changes":** 6 life stages:
  - Starting Out → health + personal accident
  - First Vehicle → comprehensive + add-ons
  - Building a Family → family floater + term
  - Buying a Home → home structure/contents + loan-linked term cover
  - Growing a Business → property, liability, cyber insurance, group health
  - Planning Ahead → super top-up, critical illness, retirement
- **S4 "Why insurance matters":** 6 risk cards, each with one realistic financial consequence. Write "cyber insurance", never "cyber defence". No fear-mongering.
- **S5 "Our Client-First Advisory Journey":** 5 stages — Understand · Compare · Choose · Protect · Support.
  - Stage labels: "STAGE 01 · DISCOVERY", etc.
  - Each stage gets 3 sub-points. Remove "flawless" and "instant digital issuance"; use "Quick issuance where underwriting allows".
  - Side panel: replace "100% Fiduciary Independence" with "We act for you, not the insurer". Replace "30+ Insurers Benchmarked" with `INSURER_COUNT` or "Multiple insurers compared". Keep "In-house claims assistance".
- **S6 "Why choose our independent brokerage":** 6 cards — Clarity First · Licensed Broker (IRDAI) · Choice Across Insurers · Claims Assistance · Proactive Servicing · Long-term Partnership.
- **S7 Insurers we work with:** intro line — "We place cover with leading IRDAI-registered insurers..."
  - Logo `alt` = "<Insurer name> logo".
  - Link text: "View our insurer partners".
  - Add a small-print-style phrase inside the existing paragraph: "Logos are trademarks of their respective owners."
- **S8 Support:** 3 cards — Claims Support Desk · Renewal Support · Advisor Support. The text must match the target pages.
- **S9 Insurance library:** 6 article cards. Fix the title: "Term insurance vs savings life plans: what's the difference?". Each card gets a 1-line summary, category chip and read time. Image `alt` describes the article topic.
- **S10 FAQ (5):** what a broker does · is there any obligation to buy · is this financial advice · how to start a claim in an emergency · when to renew. Answers must follow Section 8 facts.
  - Fix the motor answer: say "inform the insurer as soon as possible and follow police/insurer guidance on moving the vehicle". Don't say "before moving the vehicle" as an absolute rule.
- **S11 CTA:** "Not sure what cover you need?" plus a line about a free policy review.

### 11.2 `insurance/index.html` — All Insurance Portfolios hub
- **S1:** H1 → "All Insurance Solutions in One Place". Lead about 6 portfolios and 22 solutions with independent advice.
- **S2 Six pillars:** one-line purpose per pillar plus link text.
- **S3 "All 22+ Insurance Solutions Catalog":** 22 cards, each with 1-line correct definitions. Use PCV/GCV full names. Fire: "Fire & Property (Bharat Sookshma / Laghu Udyam)". Filter chip labels match pillar names.
- **S4 "Why Work With an IRDAI Direct Broker?":**
  - 4 stat tiles → replace absolutes:
    - "Acts on your behalf"
    - `INSURER_COUNT` "insurers compared"
    - "In-house claims desk"
    - "Same premium as buying direct" *(confirm)*
  - Comparison of 3 columns: Direct Broker · Tied Agent · Web Aggregator. Write factual, non-disparaging differences: number of insurers represented, who they represent, advice depth, claims support.
- **S5 5-step journey:** risk profiling → market comparison → plain-language recommendation → onboarding → ongoing claims and servicing.
- **S6 FAQ (5):** why use a licensed broker · cost/fees · how portability works (no lost waiting-period credit) · what the claims desk does · tax benefits (80C/80D, old regime).
- **S7 CTA:** "Get an independent review of your existing policies".

### 11.3 Health group
**`health-insurance.html`** (Pillar)
- S1 hero: health cover for individuals, families and parents.
- S2 at-a-glance with medical-inflation context; no invented stats.
- S3 sub-categories:
  - Comprehensive Health
  - Health Portability
  - Top-Up & Super Top-Up
- S4 six "why it matters" cards: medical inflation, protects savings, cashless network, day-care, lifelong renewability, preventive check-ups.
- S5 plan-types table: Individual, Family Floater, Senior Citizen, Critical Illness, Top-Up/Super Top-Up, Group. Columns: who it suits · key feature · watch-out.
- S6 "What health insurance generally covers": in-patient, pre/post-hospitalisation, day-care, AYUSH, ambulance, organ donor, domiciliary.
- S7 six clauses: PED waiting · initial 30-day waiting · room-rent capping and proportionate deduction · co-pay · specific-illness waiting · full disclosure. Use the Section 8 facts.
- S8 five-step claim flow: cashless and reimbursement, TPA, pre-auth, documents, settlement.
- S9 related; S10 FAQ (4); S11 CTA.

**`health-portability.html`**
- Hero: switch insurers without losing waiting-period credit.
- 6 reasons to port: network, premium, room-rent capping, higher sum insured, claim experience, modern features. Write "Claim experience", not "Faster Claim Settlement Ratios".
- Comparison table: Portability vs Renewal vs Migration.
- IRDAI rules block ⚠ verify the window.
- 5-step roadmap: the day labels must be verified or made generic, e.g. "60–45 days before renewal" → "Well before your renewal date".
- FAQ (4); CTA.

**`top-up-health.html`**
- 6 advantages, including Section 80D (old regime).
- Top-Up vs Super Top-Up table: per-claim vs aggregate deductible, with a worked ₹ example.
- Coordinating cashless claims with a base policy plus super top-up.
- FAQ: same insurer not required · waiting periods apply · choosing a deductible = base sum insured.
- CTA.

**`group-health-insurance.html`**
- Written for HR and founders, in the WTW/Square Insurance style.
- Advantages: talent, Day-1 cover, productivity, tax-deductible business expense.
- GMC vs Retail table.
- Custom modules: maternity, parents, PED waiver, corporate buffer, room-rent options, GPA/GTL.
- HR administration: endorsements, e-cards, wellness sessions, TPA escalation.
- Employee cashless journey (5 steps).
- FAQ: minimum group size varies by insurer · cover on exit and migration to individual · premium sharing for dependants.

**`personal-accident.html`**
- AD / PTD / PPD / TTD explained.
- PA vs Health vs Term table.
- Supplementary benefits: education, ambulance, EMI, modification.
- Conditions and exclusions; 5-step claim; FAQ; CTA.

### 11.4 Motor group
**`motor-insurance.html`** (Pillar)
- Sub-categories: Car · Two-Wheeler · Passenger Carrying (PCV) · Goods Carrying (GCV).
- Cover-type table: Third-party / Comprehensive / Standalone OD.
- Add-ons table with "who should consider it".
- Renewal and claim factors: no grace period in motor, IDV, NCB (90-day rule), prompt intimation.
- FAQ: TP only enough? · IDV · NCB transfer.

**`car-insurance.html`**
- 4 reasons; cover options table; add-ons (Zero Dep, Engine Protect, RTI, RSA, Consumables, Key, NCB Protect, Tyre).
- Pre-purchase checklist: IDV, cashless garages, compulsory vs voluntary deductible, NCB.
- After an accident (5 steps): safety → photos → intimate insurer → network garage → survey and approval.
- FAQ: FIR needed when (third-party injury, theft, major damage) · deductibles · whether an OD claim resets NCB (yes for OD claims unless NCB Protect; TP claims don't affect it).

**`bike-insurance.html`**
- Legal compliance (5-yr TP for new bikes), repairs, theft, CPA ₹15 lakh.
- Add-ons: Zero Dep, RSA, pillion PA, consumables.
- FAQ: second-hand bike (transfer within 14 days ⚠ verify) · lapse consequences (inspection, NCB lost after 90 days) · helmet and claims (depends on insurer and circumstances; avoid absolute claims).

**`commercial-vehicle.html`**
- Categories: GCV, PCV, Miscellaneous/Special (cranes, tractors, construction equipment), fleet policies.
- Coverage structure; endorsements (IMT); compliance (permit, fitness, licence/badge, payload); 5-step claim; FAQ (fleet policy, cargo needs marine-inland transit, common repudiation reasons).

**`passenger-carrying-vehicle.html`** (PCV)
- 6 classes: taxis/app cabs, staff buses, school buses, tourist coaches, autos/e-rickshaws, fleets.
- Endorsements; compliance checklist; FAQ (premium factors: seating capacity, zone, age, CC; driver badge; NCB).

**`goods-carrying-vehicle.html`** (GCV)
- **Fix:** "GCV Vehicle Classes We Underwrite" → "GCV vehicle classes we help insure". CTA "expert commercial underwriting" → "expert commercial vehicle advisory".
- 6 classes; rating parameters table (GVW, zone, age, permit type, claims history, add-ons); highway accident claim help; FAQ (cargo not covered → inland transit policy; overloading affects claims; fleet master policy).

### 11.5 Travel group
**`travel-insurance.html`** (Pillar)
- Sub-categories: International · Domestic · Pocket Travel.
- "What travel insurance covers" table.
- Exclusions (PED unless declared/covered, adventure sports, travel against advisories, unattended baggage).
- Pre-trip checklist; FAQ (mandatory for Schengen and some countries; cashless abroad via the assistance partner; cancellation for medical reasons).

**`international-travel-insurance.html`**
- 4 reasons; cover options (single, multi-trip, student, senior); add-ons; checklist (visa rules, deductible, assistance numbers, transit countries); overseas emergency steps (assistance desk → cashless → police report → PIR → claim via broker desk).
- FAQ: Schengen €30,000 · cashless abroad · extension (before expiry, subject to insurer) · airline strike delays.

**`domestic-travel-insurance.html`**
- Flight delays/cancellation, emergency hospitalisation away from home city, baggage, train/bus disruption.
- Add-ons; checklist; transit emergency steps.
- FAQ: why you need it with health cover · road trips · buy before departure · baggage compensation basis.

### 11.6 Life group
**`life-insurance.html`** (Pillar)
- Sub-categories: Pure Term Insurance · Savings & Retirement Plans · Critical Illness & Riders.
- 4 "why" cards: income replacement, loans, children's goals, starting early.
- "Two broad approaches": protection vs savings table.
- Family financial assessment checklist: income, liabilities, goals, existing cover, inflation.
- Governance: nominee/beneficial nominee, full disclosure (Section 45), suicide clause ⚠ verify, grace period.
- FAQ: how much cover (rule of thumb + advisor) · nominee vs legal heir · non-disclosure risk.

**`term-insurance.html`**
- Why term first; how it works (5 steps); selection factors (sum assured, tenure up to retirement, riders, insurer's claim record, generic); exclusions table; FAQ (no maturity benefit unless ROP; increasing cover via life-stage options; homemaker eligibility varies by insurer).

### 11.7 SME and commercial group
**`business-insurance.html`** (Pillar)
- Marsh/Aon tone.
- Sub-categories: Fire & Property (SME) · Marine Cargo · Employee Benefits · CAR / EAR.
- Exposure matrix (risk → impact → suggested cover); 8-step risk review methodology; operational diligence (reinstatement value, fire safety warranties, contractual liability, incident logging).
- FAQ: Average Clause · FLOP vs fire · SME customisation.

**`fire-insurance.html`**
- 6 perils; the "IRDAI Standard SME Fire Policy Comparison" table uses Bharat Sookshma / Bharat Laghu / SFSP ⚠ verify.
- Claim principles: underinsurance, reinstatement, intimation, survey, salvage.
- FAQ: loss of profit needs FLOP/BI · underinsurance penalty · rented premises (tenant's contents and improvements).

**`marine-insurance.html`**
- Open, Specific Voyage, Inland Transit, Import/Export.
- ICC A/B/C comparison table; core transit risks; compliance (Incoterms, packaging, survey, carrier notice); 5-step claim roadmap.
- FAQ: marine cargo vs carrier's liability · General Average · warehousing (only per transit clause/extension).

**`contractors-all-risk.html`**
- Coverage across project phases; CAR vs EAR table; tender-compliance endorsements (principal's interest, cross liability, maintenance, escalation, debris removal).
- FAQ: who should buy (as per contract) · project delay → extension endorsement · faulty design / defective workmanship (generally excluded or limited).

**`cyber-insurance.html`**
- Exposures: ransomware, data breach, network interruption, regulatory.
- Coverage pillars table: first-party vs third-party.
- Controls underwriters expect: MFA, backups, EDR, patching, training.
- Conditions: risk transfer, not security; prior breaches excluded; notification timelines incl. CERT-In 6 hours; sanctions.
- Incident response (5 steps).
- FAQ: SMEs need it · ransom payment not automatic (subject to law and insurer consent) · Cyber vs Tech E&O.

**`home-insurance.html`**
- Structure, contents, jewellery/valuables (declared/scheduled), tenants.
- Perils table (Bharat Griha Raksha style ⚠ verify); checklist (reinstatement value, inventory, first-loss basis, exclusions); after-loss steps.
- FAQ: rebuild cost, not market value; tenants' contents; jewellery needs specific cover/declaration.

### 11.8 `pocket-insurance.html`
- "Bite-sized cover for specific everyday risks."
- 5 sub-categories: Travel Pocket Cover, Personal Accident, Super Top-Up Booster, Micro Term Life, Vector-borne Disease Care.
- Pocket vs comprehensive comparison table; how claims work.
- FAQ: not a replacement for comprehensive cover · multiple covers allowed · tax treatment varies by cover type.
- CTA.

### 11.9 Services
**`claims.html`** — *Claims Process & Guidance* (educational, how claims work)
- Claims by category (6); universal 5-step workflow; documentation best practices table.
- "Essential clarity": insurers decide claims · brokers advocate · no guaranteed approval · dispute routes.
- FAQ: how fast to report (as per policy, as soon as possible) · non-network hospital/garage → reimbursement · broker can't overturn a rejection but can help with escalation to the GRO / Bima Bharosa / Ombudsman.

**`claim-support.html`** — *Dedicated Claims Support Desk* (our service)
- 6 ways we help; 5-step support process; key documents table; service commitment (honest advice, `[fee policy]`, reachable channels, long-term relationship).
- FAQ: broker support can't guarantee approval but improves file completeness · fees · insurer delay → follow-up and escalation.
- **Make this page clearly different from `claims.html`.**

**`renewals.html`**
- 6 reasons to renew on time; lapse-impact table by product (health: waiting-period credit at risk; motor: inspection and NCB after 90 days; life: revival; travel: no cover).
- 4-step annual renewal check; renewal checklist.
- FAQ: grace period vs lapse · switching insurer at renewal · NCB on vehicle sale (transfer to the new vehicle, via NCB reserving letter ⚠ verify).

**`policy-support.html`**
- 6 endorsement types; 5-step processing; documents table; commitments.
- FAQ: endorsement timelines (insurer dependent) · nominee change anytime · 80D certificate.

**`advisor-support.html`**
- 6 ways advisors help; consultation steps (replace "Flawless onboarding & support" → "Smooth onboarding and ongoing support").
- 3 advisor profile cards: role titles only, generic descriptions. **No invented names, years or certifications**; use `[Advisor Name]` if a name field exists.
- FAQ: consultation is free (confirm) · premium is the same as buying direct · review of existing policies.

### 11.10 Company
**`about.html`**
- H1 about independent advice and policyholder advocacy.
- At a glance: who we are, IRDAI licence, `LICENCE_CATEGORY`, `CITY`.
- 4 values; 5-stage approach (no "flawless"); team structure (4 units); service pledge (3).
- FAQ: broker vs agent · regulator = IRDAI · cost.
- Registered office block with brand data. CTA.

**`why-us.html`**
- 6 advantages: no "uncompromising"/absolute claims.
- Engagement philosophy; "Direct Buying vs Broker" table (factual, fair to insurers); value across 4 domains.
- FAQ: cost · delayed/unfair claims (escalation support) · single point of contact for all policies.

**`partners.html`**
- Roles explained: insurers underwrite and issue, we advise and support, you decide.
- 6 partner groups: headings and intro lines. Logo `alt` = "<Insurer> logo". Insurer names must be spelt officially (e.g. "ICICI Lombard General Insurance", "Bajaj Allianz General Insurance" ⚠ verify current brand names, as some insurers have rebranded).
- One line: "Partner list is indicative and depends on our active tie-ups."

**`careers.html`**
- Gallagher/HUB culture tone. 4 reasons; 3 culture pillars.
- 4 role cards: title, 1-line summary, location `[City]`, type.
- FAQ: qualifications (IRDAI-mandated training/certification for broker qualified persons ⚠ verify wording) · training support · hybrid work `[as per company policy]`.

**`contact.html`**
- 5 contact cards (hotline, email, office, hours, advisor support) using brand data.
- Form:
  - Labels: Full name · Mobile number · Email address · Insurance type · How can we help?
  - Placeholders stay Indian-sample but neutral.
  - Options match the 6 pillars plus "Claim or renewal support".
  - Submit button: "Request a Callback".
  - Consent sentence (in the existing small-text element, if present): "By submitting, you agree to be contacted by BRAND_SHORT about your enquiry, as per our Privacy Policy."

**`grievance.html`**
- Grievance Officer details (brand data placeholders).
- 4-stage process (acknowledgement within 3 days, resolution within 14 days ⚠ verify).
- 4-level escalation: Broker cell → Insurer GRO → Bima Bharosa → Insurance Ombudsman.
- FAQ: what to include · Ombudsman role · Ombudsman timelines ⚠ verify.

### 11.11 Resources
- **`resources/index.html`:** "Insurance Knowledge Centre". 3 start cards (Guides, Glossary, FAQs); 6 latest articles (same titles as on Home).
- **`insurance-guides.html`:** 6 guide cards (Health, Motor, Term Life, International Travel, Home & Property, Commercial Risk), each with what you'll learn (1 line).
  - FAQ: educational, not product-selling · updated periodically when regulations change · talk to an advisor.
- **`articles.html`:** 6 article cards (titles, summaries, chips, read time, `alt`). The titles must be the same across Home, Resources and Article Detail.
- **`article-detail.html`:** full article "5 Things to Understand Before Choosing Health Insurance".
  - 5 H2 sections, about 120–180 words each, with correct facts (Section 8).
  - Contents list matches the H2s; author box `[Author name, Designation]`; related articles; CTA.
- **`glossary.html`:** keep the same number of `.gl` entries. Each = term + plain definition (25–45 words) + example where useful. Cover health, motor, life, travel, property, claims and regulatory terms. **The search box placeholder stays functional text**, e.g. "Search a term, e.g. IDV, co-pay, NCB".
- **`faq.html`:** 8 groups (General & Brokerage, Health, Motor, Life & Term, Travel, Claims, Renewals, Policy Support). Keep every question count. Every answer is 40–90 words, factual, consistent with product pages, and contains no contradictions.

### 11.12 Legal (accurate, plain, India-specific; mark for legal review)
- **`privacy.html`:**
  - What we collect (identity, contact, KYC, health/medical where needed for proposals and claims, vehicle details, payment references) and how we use it (advice, placement with insurers, servicing, claims, legal/regulatory)
  - Sharing (insurers, TPAs, surveyors, regulators, service providers under contract); security; rights (access, correction, withdrawal of consent, grievance)
  - Reference the Digital Personal Data Protection Act 2023 and IRDAI record-keeping requirements ⚠ verify
- **`terms.html`:** website use; informational nature; IP; limitation of liability; governing law India, courts of `[City]`.
- **`disclaimer.html`:** general information; policy wording prevails; insurer decides underwriting and claims; regulatory disclosures (licence block + spurious-call notice).
- **`cookie-policy.html`:** categories (essential, analytics, preferences); how to manage cookies; contact.
- **`accessibility.html`:** practices (semantic HTML, keyboard navigation, contrast, alt text); feedback contact.
- Add the phrase "Last updated: `[DD-MM-YYYY]`" wherever a date element already exists.

### 11.13 `404.html`
- H1: "We couldn't find that page". One helpful line plus button labels (Home, All Insurance, Contact).

---

## 12. EXECUTION PLAN (do it in this order, simply)

**Phase 0 – Read first (no edits)**
1. Open each file. List any text you cannot map to this prompt.
2. Confirm you are in `D:\Projects\Broker Websites\Template 1\`. **Never open or edit Template 2, 3 or 4.**

**Phase 1 – Shared elements (Section 9)**
3. Update the top bar, header, nav, footer, floating buttons and cookie banner in `index.html` first.
4. Copy the **same text** into the other 47 files, editing text only and leaving every `../` path prefix and attribute as is. Re-check 3 random files to confirm they are identical.

**Phase 2 – Home** (`index.html`)

**Phase 3 – Insurance hub and the 6 pillar pages** (`insurance/index.html`, health, motor, travel, life, business, pocket)

**Phase 4 – All sub-product pages** (the remaining 16 files in `insurance/`)

**Phase 5 – Services** (5 files)

**Phase 6 – Company** (6 files)

**Phase 7 – Resources** (6 files)

**Phase 8 – Legal and 404** (6 files)

**Phase 9 – Quality checks** (run them, then fix anything they find)
- Search all `.html` files; each of these must return **0** hits, or only the intended placeholders:
  - `> Logo<`, `demo@`, `8XX`, `Lorem`
  - `flawless`, `100%`, `guarantee`, `cheapest`, `best in India`
  - `underwrite` *(allowed only when describing what **insurers** do)*
  - `instant issuance`
  - `hospitalization` / `personalized` / `defense` *(US spellings)*
  - "life and term insurance"
- Spot-check that the markup is unchanged:
  - The count of `<section`, `<h2`, `<h3`, `<li`, `<tr`, `<img` per file must be the **same before and after** (record the counts in Phase 0).
  - No `class=`, `id=`, `data-` or `href=` changes, except `tel:`/`mailto:`/`wa.me`.
- Open the site locally (Live Server) and view Home, one pillar, one sub-product, Claims, Contact and FAQ on desktop and mobile widths. Text must not overflow cards, buttons or chips.
- Every page has a unique `<title>` and meta description.
- Facts are consistent: the same NCB slabs, 80D limits, free-look period and grievance timelines on every page.

---

## 13. FINAL DELIVERABLE

1. All 49 HTML files in Template 1, with content updated in place.
2. `Task/Template-1-Content-Update-Report.md` containing:
   - A table: file → sections updated → notes
   - **Placeholders still needing client data** (every `[ ... ]` left in the site, with file names)
   - **⚠ Facts to verify** before go-live (list each regulatory number used and where)
   - **Pre-go-live items:** remove the demo theme switcher, add real insurer logos/tie-up confirmation, legal review of the privacy/terms pages, confirm `INSURER_COUNT` and the fee policy
   - The before/after element counts per file (Phase 9 check)

---

## 14. ONE-LINE SUMMARY FOR THE AGENT

> Rewrite **every visible word, title, meta tag, alt text, label and FAQ** in **Template 1 only**. Use Indian insurance broker language that is accurate, IRDAI-safe and plain English, inspired by Marsh/Aon/WTW/Gallagher/HUB/Howden for depth and Policybazaar/Ditto/InsuranceDekho/Square for clarity. Keep the **HTML structure, classes, element counts, images, CSS and JS exactly as they are**, edit directly inside each HTML file, and finish with the QA checks and report.
