# Insurance Terms Glossary — improvement plan

`glossary.rebuildrelief.com` · Astro 6 static · 158 pages · written 2026-10-20

**Status when this plan was written:** builds clean, 157 term pages + 1 index, DNS not
pointed, estate awaiting SLT/legal sign-off. Nothing is live, so **every fix below is
cheaper now than it will ever be again** — there are no rankings to protect, no URLs to
preserve, and no indexed compliance breaches to retract.

Every number in this document traces to a file in this repo, a file in
`rr-blog-standards/`, or a page fetched during the research pass. Where something could
not be verified it is labelled **UNVERIFIED** and must not be published until it is.

---

**The one-paragraph version.** The glossary is a real asset with three categories of
problem, in this order: (1) **it is not publishable today** — the canonical URL on every
page points at the wrong domain, the mandatory RG234 disclaimer and AFSL identification are
absent from all 158 pages, and a build script sitting in the repo will silently revert 117
pages of compliance edits if anyone runs it; (2) **three published facts are wrong**, found
by checking fourteen, including an ICA catastrophe threshold that does not exist and AFCA
caps that are two years stale; (3) **126 of 157 pages carry an in-body sales section**,
which breaches the rule that a page must be useful to a reader who never contacts Rebuild
Relief. Thinness — median 230 words, zero sources, zero internal body links — is real but
is the *fourth* problem, not the first. Roughly two weeks of work with no new content
closes 1 and 3; the differentiated roofing cluster is the moat worth funding after that.

---

## 0. The three things that block launch

Before any content work, three defects would waste the whole asset if the site went live
as-is.

### 0.1 Every canonical URL points at the wrong domain

The real domain is **`glossary.rebuildrelief.com`**. The code says `.com.au` in three
places:

| File | Line | Value |
|---|---|---|
| `astro.config.mjs` | 7 | `site: 'https://glossary.rebuildrelief.com.au'` |
| `src/layouts/BaseLayout.astro` | 12 | `const siteUrl = 'https://glossary.rebuildrelief.com.au'` |
| `src/pages/terms/[slug].astro` | 26 | `const siteUrl = 'https://glossary.rebuildrelief.com.au'` |

That one string propagates into `<link rel="canonical">`, `og:url`, `og:image`, all 158
sitemap entries (`dist/sitemap-0.xml` confirms `https://glossary.rebuildrelief.com.au/`),
and every `url` / `inDefinedTermSet` field in the JSON-LD. Launching like this points
every page's canonical at a host that does not resolve — the standard outcome is that
Google drops the pages. This is not a cosmetic bug.

`learn.rebuildrelief.com` has the identical bug (`astro.config.mjs:7` →
`https://learn.rebuildrelief.com.au`). **Check all seven subdomains before the estate
goes live.** Fixing it here and leaving the other six is the "fix the pointer, not the
symptom" failure.

**Fix:** one `SITE_URL` constant, imported by the config and both templates. Do not
leave three copies of the same string — that is the fork that caused this.

### 0.2 `scripts/generate-terms.mjs` is a live second source of truth

205 KB / 988 lines holding a **stale copy of 117 of the 157 term bodies**, and its final
loop does `writeFileSync` over `src/content/terms/*.md` unconditionally.

The copies in it pre-date the three compliance commits (`7f2c78e Compliance Fixes`,
`7a275c1 Compliance adjustments`, `aba33b0 Compliance adjustments for approval`). Compare
`act-of-god`:

- script: `"...ensuring your insurer properly assesses all storm and hail damage..."`
- markdown: `"...helping to make sure your insurer thoroughly assesses storm and hail damage..."`

and `additional-living-expenses`:

- script: `"your insurer **should** cover your temporary accommodation"`
- markdown: `"your insurer **may** cover your temporary accommodation, subject to your policy terms"`

Anyone who runs `node scripts/generate-terms.mjs` silently reverts every compliance
softening on 117 pages, with no error and no diff review. That is precisely the banned
pattern in `~/CLAUDE.md` ("Never fork a source of truth — edit it in place").

**Fix:** move it to `_scrap/retired_generate-terms.mjs` this hour. The markdown files are
the source of truth. If a bulk editor is ever needed again it must *read and rewrite* the
markdown, never regenerate it from an embedded copy.

### 0.3 The mandatory RG234 block is absent from all 158 pages

`rr-blog-standards/data/rules.mjs` rules **E1, E2, E3, E5** are hard blocks. None are
satisfied anywhere on this site.

The footer in `BaseLayout.astro:102` currently reads:

> "This glossary is for general information purposes only and does not constitute legal,
> financial, or insurance advice. The information may not reflect the most current legal
> or regulatory developments. Rebuild Relief is not a law firm and does not provide legal
> advice. For advice specific to your situation, consult a licensed professional."

Missing, all six required elements from E2 plus E3:

- licensed claims management service
- every claim unique and assessed on its own merits
- results vary / we do not guarantee any outcome
- past performance is not indicative of future results
- claims are determined by insurers
- `ClaimsCo Pty Ltd trading as Rebuild Relief (ACN 648 518 165, AFSL 530925, ABN 78 648 518 165)`

The CTA is also non-conforming (rule E5). Term pages say *"We manage the process from
start to finish so you can focus on what matters"* with a button reading **"Contact
Rebuild Relief"** → `https://rebuildrelief.com.au`. The approved wording is
`CTA_BODY` + `CTA_BUTTON` = **"Book in a free roof inspection"** →
`https://www.rebuildrelief.com.au/contact`. "so you can focus on what matters" is a
peace-of-mind construction (rule C6, hard).

**Fix:** a single `<Disclaimer />` component rendering `DISCLAIMER` verbatim and a single
`<Cta />` rendering `CTA_BODY`/`CTA_BUTTON`/`CTA_URL` verbatim, both in `BaseLayout`, both
in normal body text at normal size (rule E4 — no shrinking, no greying, no toggle). Pull
the strings from `rr-blog-standards/data/rules.mjs` rather than retyping them; rule H4
exists because retyped licence numbers are a recurring error.

---

## 1. Current-state audit

### 1.1 The honest quality distribution

Body prose only, frontmatter excluded (`wc -w` across the whole files gives ~45,284; the
rendered prose is less):

| Metric | Value |
|---|---|
| Term pages | 157 |
| Total body words | **39,114** |
| Median | **230 words** |
| Mean | 249 words |
| Shortest | `act-of-god` — 174 |
| Longest | `proximate-cause-doctrine` — 489 |

Distribution:

| Band | Pages | Share |
|---|---|---|
| under 200 words | 39 | 25% |
| 200–249 | 63 | 40% |
| 250–299 | 17 | 11% |
| 300–349 | 23 | 15% |
| 350–399 | 9 | 6% |
| 400+ | 6 | 4% |

**The verdict, plainly: 102 of 157 pages (65%) are under 250 words, and the median page is
230 words.** That is not catastrophic — a glossary is allowed to be short, and the worst
pages here are not spun gibberish; they are coherent, correctly-structured, plausible
Australian insurance explanations. But it is not a 157-page moat either. It is 157
competent encyclopaedia stubs, and at this scale with this little differentiation the
thin-content risk is real.

What makes the risk real is not the word count on its own. It is the combination:

1. **Zero citations. Not one.** `grep -l 'http' src/content/terms/*.md` → **0 files**.
   `grep -l '](' ` → **0 files**. There is not a single external link or named source
   across 39,114 words about financial services regulation, Australian legislation,
   building standards and claim timeframes. Rule D1 asks for a minimum of 4 named sources
   per article and D2 restricts them to primary sources. The glossary has none.
2. **Zero internal links in body prose.** Also 0 files. The only interlinking is the
   `relatedTerms` chip row the template renders at the bottom.
3. **Uniform template shape.** Median 5 H2s per page; 80 of 157 pages have ≤3 prose
   paragraphs and are otherwise bullet lists under headings. The pattern is identical
   enough across 157 pages that it reads as generated — which it was
   (`scripts/generate-terms.mjs`).
4. **The lead paragraph duplicates the meta description.** The template renders
   `entry.data.definition` as a lead blockquote (`[slug].astro:87-89`) and then
   `<Content />` opens by restating the same sentence. `ridge-capping` is typical:
   frontmatter *"The shaped tiles or metal pieces installed along the ridge (peak) of a
   roof…"*, body line 1 *"**Ridge capping** refers to the shaped tiles or metal sections
   that sit along the highest point (ridge)…"*. Every page ships a near-duplicate opening.

So: the content is not filler in the sense of being empty, but it is undifferentiated,
unsourced and self-similar at scale. That changes the plan — the first content job is
**not** writing 100 more terms. It is making the existing 157 defensible: sources,
internal links, and a reason each page exists that Investopedia does not already serve.

**And there is a worse finding than thinness.** Fourteen of the most prominent factual
claims on the site were put through a primary-source check (§3.5). **Three came back
factually wrong** — an invented "$10 million" ICA catastrophe threshold that does not exist
in any form, AFCA compensation caps superseded since 1 January 2024 and understated by
about 13%, and a hail-size table whose "Giant 60mm+" band contradicts the Bureau of
Meteorology's actual 5 cm threshold. A fourth is cited to the wrong instrument, a fifth is
materially incomplete in the insurer's favour, and a sixth describes a binding industry
code as "voluntary". That is a **21% hard-error rate on a sample chosen for prominence
rather than at random**, and the other 143 pages share the same
generative provenance with no verification at all. For a licensed financial services
business publishing to homeowners mid-claim, that is the single most important sentence in
this document.

### 1.2 The best pages

Genuinely good, worth keeping almost as-is and using as the template:

| Page | Words | Why |
|---|---|---|
| `proximate-cause-doctrine` | 489 | Correctly states the dominant-cause test, has a three-row scenario table contrasting insurer vs policyholder positions that is specific to hail claims, and connects it to ICA s54. This is the best page on the site. |
| `strata-title` | 487 | Names the actual Queensland statute (*Body Corporate and Community Management Act 1997*), distinguishes standard/building/volumetric/group title formats, and explains the three-layer insurance stack. Real local expertise. |
| `partial-loss` | 476 | Clean threshold explanation, specific to hail. |
| `body-corporate` | 462 | Correct Queensland framing. |
| `ridge-capping` / `flashing` / `fascia` / `pointing` / `sarking` | 440–371 | The roofing components are the strongest cluster. Concrete, specific, correct, with material tables and genuine failure-mode detail ("pointing failure", "re-bedding and re-pointing are often needed even when the caps themselves are intact"). This is the part of the glossary nobody else has — Investopedia will never write about ridge capping, and no Australian insurer glossary covers roof anatomy. |

**That is the differentiation, and it is being under-exploited.** The roofing cluster is
the only part of this glossary that could not be copied off III.org or MoneySmart.

### 1.3 The worst pages

| Page | Words | Problem |
|---|---|---|
| `act-of-god` | 174 | Shortest page, and it contains a literal duplicated clause from a botched hand-edit: *"though coverage varies between policies and specific exclusions may apply, **though specific exclusions may apply**"*. Also: "Act of God" is not a term Australian policies actually use, which the page itself admits in its last sentence — so the page exists to say the term is not used. |
| `retention` | 210 | Half the page is about *insurer-side reinsurance retention*, which no Queensland homeowner will ever search for. Wrong audience. |
| `blanket-cover` | 191 | Generic, no Queensland angle beyond one bolted-on sentence, and its `relatedTerms` points at `multi-property-insurance`, which does not exist. |
| `assignment-of-benefits` | 195 | A US construct. The page says so: *"AOB arrangements are less common in Australia than in the US."* |
| `deductible` | 256 | A US term, 33% token-overlap with `excess`, and both contain the same worked example with different numbers. Should be a redirect, not a page. |
| `hail-damage` | 274 | **The single most important term on the site, and one of the weakest.** Bullet lists only, no sources, and a hail-size table whose bands ("Small 10–20mm / Medium 20–40mm / Large 40–60mm / Giant 60mm+ → Catastrophic damage") appear to be invented rather than taken from the Bureau of Meteorology's actual severe (≥2 cm) and giant (≥5 cm) thresholds. See §3.4. |
| `scope-of-works` | 301 | The hub term — 46 inbound `relatedTerms` references, more than any other page — and it is 301 words of bullets with no sources. Also has a broken sentence: *"Our building knowledge helps identify gaps and the repair cost reflects current market conditions."* |
| `no-claim-bonus` | 286 | Contains a **duplicated sentence from an incomplete compliance edit**: *"For significant hail damage (roof replacement, extensive repairs), the claim amount **will** far exceed any premium increase. For significant hail damage, the claim amount **may** far exceed any potential premium impact."* The hedged rewrite was pasted in without deleting the unhedged original. |

### 1.4 Text defects (mechanical, cheap to fix)

| Defect | Count | Example |
|---|---|---|
| `--` where an em dash belongs, rendering literally | **19 files** | `proximate-cause-doctrine`, `material-damage`, `cyclone-rating`, `apra`, … |
| Doubled word | 1 | `defect-liability-period:43` — "documenting any issues **and and** working to have" |
| Duplicated clause | 1 | `act-of-god:20` (above) |
| Duplicated sentence | 1 | `no-claim-bonus:40` (above) |
| US spelling in a term name *and* a permanent slug | 5 files | `repair-authorization` → should be `repair-authorisation` on an `en-AU` site |
| Broken grammar from compliance edits | several | `scope-of-works:48`, `no-claim-bonus:40` |

The last three categories all have the same cause: the compliance passes were hand-edits
over generated text, done without re-reading the sentence afterwards.

### 1.5 The term graph is broken

Measured across all 157 files:

| Metric | Value |
|---|---|
| `relatedTerms` references declared | 733 |
| Average outbound per page | 4.67 |
| **Dangling references (slug does not exist)** | **30, across 13 unique slugs** |
| **Pages with zero inbound `relatedTerms`** | **36** |
| Reciprocal links (directed count) | 206 of 733 (28%) |
| **Cross-term names mentioned in body prose, unlinked** | **1,694** |
| Terms never mentioned in any other page's body | 45 |

The dangling slugs are:

`building-insurance` (×11), `claims-process` (×6), `coverage-types` (×3), `documentation`,
`insurance-broker`, `multi-property-insurance`, `insurance-agent`, `underwriter`,
`non-disclosure`, `policy-voiding`, `maintenance`, `loss-of-use`, `policy-limit`.

Three of those (`claims-process`, `coverage-types`, `documentation`) are **category names
mistaken for slugs**. `building-insurance` is an eleven-time typo for
`home-building-insurance`. None of this produces a build error, because
`[slug].astro:17-19` filters `allTerms` by the id list and silently drops misses — so a
page declaring six related terms can render three, and nobody notices.

The 36 zero-inbound pages include some of the best content on the site: `fascia`,
`material-damage`, `partial-loss`, `proximate-cause-doctrine`, `qbcc`, `solar-panel-damage`,
`subsidence`, `statutory-declaration`, `impact-damage`, `make-safe`, `scaffolding`,
`xactimate`, `wrongful-denial`.

**The 1,694 figure is the headline.** The word "claim" appears 301 times in other pages'
bodies, "policy" 169, "hail damage" 107, "excess" 82 — none of them linked. Every one of
those is a free internal link that would turn 157 orphans into a graph, and it can be done
with a remark plugin rather than by hand.

### 1.6 What the templates do and don't do

`src/pages/terms/[slug].astro` and `src/pages/index.astro` are the only two routes.

**Does well:**

- Clean static output. Zero JS bundle (everything is `is:inline`), one 53 KB CSS file, term
  pages average ~27 KB. This will be fast.
- `BreadcrumbList` JSON-LD and a visible breadcrumb.
- A `relatedTerms` chip row plus a "More in {category}" block of up to 8 siblings — so
  every page has ~12 outbound internal links even though the body has none.
- Dark mode with no flash, a Cmd+K palette, A-Z jump nav, live client-side filtering by
  text and category on the index.
- `lang="en-AU"`.

**Does not do:**

- **No `og-default.png`.** `BaseLayout.astro:14` references `/og-default.png`; `public/`
  contains only `favicon.ico` and `favicon.svg`. Every share card on 158 pages 404s.
- **No category hub pages.** Categories exist only as a client-side filter on the index.
  There is no `/category/claims-process/` route — but `BreadcrumbList` position 2 emits
  `https://…/#property-damage`, and the index has no such anchor (its anchors are
  `#letter-X`). **The category breadcrumb is a dead link on all 157 pages, and the broken
  URL is also asserted in structured data.** The sibling `learn.` app already has a
  `src/pages/category/[category].astro` — this app should have the same.
- **No letter pages.** `/#letter-A` is a fragment on a 250 KB single page.
- **Cmd+K only works on the index.** `BaseLayout.astro:153` builds `termsData` from
  `.term-card` elements, which only exist on the index. On all 157 term pages the palette
  opens and says *"Navigate to the glossary index to enable search."* A search box in the
  global header that does nothing on 157 of 158 pages is a product defect.
- **No `robots.txt`.** Not in `public/`, not in `dist/`.
- **No `lastmod` in the sitemap.** `@astrojs/sitemap` is emitting `<loc>` only.
- **No author, reviewer, "last reviewed" date, methodology page, sources page, or `about`
  page.** Insurance is a YMYL topic. 158 pages of regulated financial-services content
  with no named accountability and no review date is the single biggest E-E-A-T gap here.
- **Fonts loaded render-blocking from `fonts.googleapis.com`.** Self-host Inter.
- **No FAQ, no "key takeaways", no pronunciation, no "also known as" / alias field, no
  "see also" distinct from "related", no usage-in-a-sentence, no last-updated.**

---

## 2. Competitive and best-practice findings

Research pass run 2026-10-20. Pages were fetched, not recalled. Where a page could not be
fetched it is marked and **no findings are claimed from it**.

**Could not be fetched — nothing below rests on these:** the UK ABI glossary
(`abi.org.uk` — Cloudflare bot wall, 403 to both WebFetch and a real browser), QBE
Australia's insurance-terms page (403), and `content.naic.org/glossary-insurance-terms`
(only the consumer glossary was retrieved). Investopedia blocked WebFetch and had to be
measured in a browser.

### 2.1 The headline finding: the Australian per-term SERP is uncontested

Every authoritative Australian and institutional glossary publishes as **one page with no
per-term URLs**:

| Source | URL | Words per definition | Per-term URL? |
|---|---|---|---|
| ASIC MoneySmart | `https://moneysmart.gov.au/glossary` | 26–35 | **No** — single page, A–Z headings |
| Insurance Council of Australia | `https://insurancecouncil.com.au/resource/abcs-of-general-insurance-2/` | 37–52 | **No** — one page, A–W, ~80 terms, same-page anchors only |
| Triple-I (III.org) | `https://www.iii.org/glossary` | 25–60 | **No** — tab filter, ALL-CAPS headings, anchors only |
| NAIC | `https://content.naic.org/consumer_glossary.htm` | **12** | **No** — client-side letter filter |

Two further details that matter:

- **Triple-I's glossary is currently an SEO liability, not a competitor.** The old
  `/resource-center/iii-glossary/{LETTER}` URLs now return a genuine Triple-I 404 page
  (verified in-browser; Google's index still carries them). Triple-I migrated to Pantheon
  in 2026 — the sitemap still leaks `live-triplei2026.pantheonsite.io`. And
  `/services/glossary/D` returns a **93-word shell** because the content is
  client-rendered; a crawler on first paint sees almost nothing. Triple-I has no JSON-LD on
  its glossary at all.
- The ICA and MoneySmart definitions are 26–52 words with **no cross-linking** (ICA bolds
  related terms but links only to on-page anchors).

So: no authoritative body in Australian general insurance holds an indexable per-term page.
The per-term SERP is held by brokers, law firms and content farms. **157 properly-built
indexable term pages face no authority competition in this market.** That is the actual
opportunity, and it is bigger than the current build is treating it as.

What it does *not* mean: that merely having 157 URLs wins. See §2.3.

### 2.2 Term-page architecture worth borrowing

| Source | Words | Per-term URL | Schema | In-body internal links |
|---|---|---|---|---|
| Investopedia | **1,683** | yes | `Article` | 18 (≈1 per 90 words) + ~30 related cards |
| VIU by HUB | **1,639** | yes | `WebPage` | 14 |
| Square One | ~1,100–1,200 | yes | not checked | 5 related |
| Law Insider | 657 | yes | `Article` | **2** |
| Cornell LII Wex | ~350 | yes | not checked | 2–3 + 5 category tags |
| Yates Anderson | **239** | yes | **`DefinedTerm` + `DefinedTermSet` + `BreadcrumbList`** | 1 related + 1 practice page |
| **This glossary today** | **median 230** | **yes** | `DefinedTermSet` (wrong way round, §6) | **0** |

**Investopedia** — `https://www.investopedia.com/terms/d/deductible.asp` (note: that URL
now serves *tax* deductible, titled "Understanding Tax Deductibles"; the structure is
representative regardless). Measured in-browser: 1,683 body words, 13 H2 + 7 H3, 18 in-body
`/terms/` links. Block order:

1. Expandable **table of contents** (8 anchors)
2. H1
3. Author byline + full bio + "Learn about our editorial policies"
4. **"Updated September 21, 2026"**
5. **"Fact checked by [name]"** + reviewer bio — *a different person from the author*
6. **A discrete one-sentence `Definition` block**
7. **KEY TAKEAWAYS** — 5 bullets
8. Body H2s, plus an "IMPORTANT" callout
9. **4 FAQ headings**, then **"The Bottom Line"**
10. **"ARTICLE SOURCES"** citation section
11. Four-level category taxonomy trail
12. ~30 "Related Articles" cards with thumbnails, category and author

**Borrow:** the discrete one-sentence Definition block (item 6), Key Takeaways, the named
author + *named separate fact-checker* + visible "Updated" date, the sources section, and
the category trail. **Reject:** 1,683 words per term — that is a 157×1,683 = 264,000-word
commitment nobody is going to fund, and it is not what wins these queries.

**VIU by HUB** — `https://www.viubyhub.com/insurance-terms-glossary/a/actual-cash-value`,
1,639 words, the most complete *commercial* template found. Section skeleton:

> H1 → *What is X?* → *How does X work?* → *How is X calculated?* → **Real-world example:
> X in action** → **X vs. Y comparison** → *Can you get a higher payout?* → *Common uses of
> X in insurance* → **Things to consider if you have an X policy** → **FAQs (3)** →
> **Related Terms (5)** → CTA

Two details worth stealing outright. First, the opening paragraph is **scenario-first, not
definition-first** — it literally opens *"Imagine losing something valuable such as a roof
after a storm…"*, which is this glossary's exact use case. Second, *"Things to consider if
you have an X policy"* is the conversion bridge — it establishes the problem before the
ask. Also instructive: VIU puts letters in the **URL path**
(`/insurance-terms-glossary/a/actual-cash-value`) without needing letter hub pages.

**Cornell LII Wex** — `https://www.law.cornell.edu/wex/deductible`, ~350 words, and
**this is the best structural model for a 157-term set**. One H1, then the term defined in
**three separate legal contexts** (insurance / tax / general), inline links to other Wex
terms, then **five category tags** at the bottom, then a provenance line: *"[Last reviewed
in July of 2021 by the Wex Definitions Team]"*. Index architecture is a **hybrid** — a flat
single-page A–Z of every term at `/wex/wex_articles` **plus** subject taxonomy hubs
(Business law, Constitutional law, …).

Wex at 350 words is not thin. Law Insider at 657 words is. That difference is the whole
lesson of §2.3.

**Law Insider** — `https://www.lawinsider.com/dictionary/deductible`, 657 words, 3 content
H2s, `@type: Article`, and only **2 internal links on the entire page**. 85–90% of it is
scraped contract language ("Based on 535 documents", then 8–10 definition variants each
with a document-frequency count). The hub at `/dictionary` has **no A–Z index at all** —
usage-ranked discovery only ("Person 652k", "Business Day 538k"). **Reject this model
entirely.** It reads directly against Google's scaled-content-abuse language, and it
survives on corpus uniqueness and domain authority rather than page quality — neither of
which this subdomain has.

**Yates Anderson** — `https://yatesanderson.com/glossary/actual-cash-value`, a US
insurance litigation firm. Only 239 words, genuinely thin, and I would expect it to be
vulnerable. But it ships **the only correct `DefinedTerm` + `DefinedTermSet` +
`BreadcrumbList` markup found in the wild** (quoted in §6.1) and the tightest conversion
architecture in the sample (§7). Borrow the schema and the routing, not the length.

**Square One** — `https://www.squareone.ca/resource-centres/insurance-glossary/actual-cash-value`,
a Canadian insurer, ~1,100–1,200 words. Ships a **pronunciation guide and part of speech
("Noun")**, and uses a recurring named persona for worked examples ("Sandra's couch").

### 2.3 What Google actually says — and what it does not

Verbatim from `https://developers.google.com/search/docs/essentials/spam-policies`:

> "Scaled content abuse is when many pages are generated for the primary purpose of
> manipulating search rankings and not helping users."

and, in the examples:

> "Using generative AI tools or other similar tools to generate many pages without adding
> value for users"
>
> "Scraping feeds, search results, or other content to generate many pages (including
> through automated transformations like synonymizing, translating, or other obfuscation
> techniques), where little value is provided to users"
>
> "Stitching or combining content from different web pages without adding value"

Also on that page: *"Doorway abuse is when sites or pages are created to rank for
specific, similar search queries."*

**The policy hinges on primary purpose and added value, not page count.** 157 pages is not
inherently abuse. But this glossary *was* machine-generated from a single script (§0.2),
has zero sources, zero internal links and a near-identical shape on every page — and that
combination is what the policy describes. The defence is not more words; it is
differentiation.

From `https://developers.google.com/search/docs/fundamentals/creating-helpful-content`,
the lines that decide this:

> "Does the content provide original information, reporting, research, or analysis?"
>
> "Does the content provide substantial value when compared to other pages in search
> results?"
>
> "Does the content present information in a way that makes you want to trust it, such as
> clear sourcing, evidence of the expertise involved, background about the author or the
> site?"
>
> "Is this content written or reviewed by an expert or enthusiast who demonstrably knows
> the topic well?"

Warning signs it names: *"the content is primarily made to attract visits from search
engines"* and *"producing lots of content on many different topics in hopes that some of it
might perform well in search results"*.

**This is why Investopedia ships a named author, a named fact-checker, an "Updated" date
and an editorial-policy link on every term page.** It is a direct answer to the
"Who, How and Why" framework in that document. This glossary currently ships none of
those four things on any of its 158 pages (§1.6).

**The defence, concretely:** Queensland hail and storm claim specificity, worked examples,
real PDS and Code wording, roof anatomy nobody else covers, named authorship, and visible
review dates. None of that requires 1,683 words a page.

### 2.4 Two findings that save wasted effort

**There is no `DefinedTerm` rich result, and FAQ markup is dead.** Both verified from
Google's own docs, and both would otherwise have absorbed real build time.

The complete supported list at
`https://developers.google.com/search/docs/appearance/structured-data/search-gallery` is:
Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&A,
Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver,
Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app,
Speakable, Subscription and paywalled content, Vacation rental, Video.

`DefinedTerm` is not in it. **There is no glossary or definition rich result.** FAQ is
absent from the gallery entirely, and
`https://developers.google.com/search/docs/appearance/structured-data/faqpage` carries,
verbatim, a May 2026 notice — *"This feature will no longer appear in Google Search
starting May 7, 2026"* — a June 2026 confirmation that it no longer shows, and a changelog
line recording that the documentation itself was removed. HowTo was fully deprecated in
September 2023.

**So:** implement `DefinedTerm`/`DefinedTermSet` for entity clarity and AI-answer citation,
not for a rich result. The only rich results actually available to these pages are
**Breadcrumb** (which is in the gallery, and which this site already emits — albeit
pointing at a dead URL, §1.6) and **Article**. Write FAQ sections for humans and for
AI-answer extraction; skip `FAQPage` markup.

### 2.5 Featured snippets — what is evidence and what is folklore

**Google publishes no format or length guidance at all.**
`https://developers.google.com/search/docs/appearance/featured-snippets` says only that
*"Google systems determine whether a page would make a good featured snippet"*, with no
opt-in and no markup. The only controls are negative (`nosnippet`, `max-snippet`), and
even then: *"Using a low max-snippet setting doesn't guarantee that Google will stop
showing featured snippets."*

Everything else is practitioner research and is labelled as such:

- **Ahrefs**, `https://ahrefs.com/blog/featured-snippets/`, sample of **2 million featured
  snippets**: 12.3% of queries show one; 8.6% of clicks go to it; **30.9% of featured
  snippets rank in position one** — meaning roughly 69% come from positions 2–10. *The
  snippet is winnable without the top spot.* Their guidance: match the format already on
  the SERP, and for definitions *"define your topic succinctly in two to three
  sentences."* They also state you do **not** need a "what is" H2 to win a paragraph
  snippet, which contradicts common advice.
- **Semrush**, `https://www.semrush.com/blog/featured-snippets/`: *"For paragraph snippets,
  this means crafting a 40-50 word response that is clear and direct."* **Caveat worth
  stating plainly:** the widely-repeated "40–60 words" figure could not be traced to a
  source; the article itself says **40–50** and cites **no study and no sample size**.
  Treat 40–60 as folklore.
- **PAA**, `https://www.semrush.com/blog/how-to-maximize-people-also-ask-seo-opportunities-study/`,
  study of **1,000,000 US desktop keywords**: PAA appears on ~40–42% of SERPs and triggers
  most on *what / why / when / where / who* queries. Recommendation: use the PAA question
  **verbatim as a subheading** and answer it immediately underneath.

**The defensible spec for these 157 pages:** a **40–50 word plain-prose definition
paragraph as the first body text**, before any heading beyond the H1, with no list
formatting. Investopedia's discrete `Definition` block is the cleanest implementation of
exactly that. Use question-shaped H2s for the *secondary* questions, where Semrush's PAA
data supports them — but do not rely on an H2 to carry the lead definition, because Ahrefs'
2M-snippet sample says it is not needed.

### 2.6 Internal linking at scale

Google, primary:

- **Crawlable links** — `https://developers.google.com/search/docs/crawling-indexing/links-crawlable`:
  *"Generally, Google can only crawl your link if it's an `<a>` HTML element with an `href`
  attribute."* On anchor text: *"Good anchor text is descriptive, reasonably concise, and
  relevant to the page that it's on"* — avoid "Click here", "Read more".
- **Link architecture** —
  `https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure`:
  *"Google generally doesn't look at the structure of URLs to work out the structure of a
  site. Instead, it analyzes the linkages between pages to gain insights about the relative
  importance of different pages on a site."* And: *"If category pages don't include direct
  links to all products in a category, Googlebot might not find all of your products by
  crawling alone."*
- **Pagination** —
  `https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading`:
  *"Give each page a unique URL"*; *"Don't use the first page of a paginated sequence as the
  canonical page"*; and *"Google no longer uses"* `rel="next"`/`rel="prev"`.

**Conclusion for a 157-term set: do not paginate the index.** One hub listing all 157 as
real `<a href>` links puts every term one click from the hub and carries no pagination
canonical risk. The current single-page index is the right call — it just needs category
hubs alongside it (§6.2), which is exactly Wex's hybrid.

What the real glossaries do, and one thing none of them do:

- Investopedia: hand-placed contextual in-body links at ~1 per 90 words, semantically
  chosen (`adjusted gross income (AGI)`, `Schedule A`, `Form 1040`), plus a category trail,
  plus ~30 image-card related articles as *entry points* rather than a footer list.
- Wex: flat single-page A–Z of every term **plus** subject hubs **plus** five category tags
  on each term page.
- VIU: one hub with per-letter H2 anchors and every term linked directly on it.
- Law Insider: 2 links per page and no A–Z at all. The weakest model in the sample.

**No credible source — Google or practitioner — endorses automatic first-mention
linking, and none of these products do it.** This matters for §1.5: the 1,694 unlinked
cross-term mentions are a genuine opportunity, but auto-linking all of them would produce
exactly the generic, non-descriptive anchors Google's guidance warns about, and would put
301 links to `claim` across the corpus. The fix in §6.3 is a **curated** first-mention
link per page, capped, not a blanket regex.

---

## 3. Compliance review

A glossary is unusually exposed under RG234 because it *defines the regulated words*. The
rule set at `rr-blog-standards/data/rules.mjs` was written for blog articles, but every
hard block in section C applies here, and two of them are triggered by the very structure
of the site.

**Nothing on this site has been through the compliance-reviewer agent or a human signer.**
The three git commits named "Compliance Fixes" / "Compliance adjustments" / "Compliance
adjustments for approval" were a self-review pass, and §1.4 shows they were done by hand
over generated text without re-reading. They softened a lot of the worst wording; they did
not catch the structural problems below.

### 3.1 The structural breach: 126 of 157 pages carry a sales section

Measured: **126 of 157 term pages contain a Rebuild Relief promotional block**; 31 do not.
The headings:

| Heading | Pages |
|---|---|
| `## How Rebuild Relief Helps` | 33 |
| `## Rebuild Relief Tip` | 24 |
| `## Rebuild Relief's Approach` | 10 |
| `## Rebuild Relief's {Role/Position/Perspective/Expertise/Experience/…}` | ~59 one-offs |

Rule **A2** — *"the service is mentioned in the Conclusion and the CTA only — nowhere
else"*, and *"compliance blocks articles that read as an ad dressed as advice"*. Rule
**C1** — the cumulative-impression test (hard) is applied to the title plus every heading
read on their own. On a 230-word page, a heading reading "How Rebuild Relief Helps" is
roughly 20% of the visible structure. Read the H1 + H2 set of `wear-and-tear` on its own:

> Wear and Tear · Examples of Wear and Tear · Wear and Tear vs Insured Damage · The Wear
> and Tear Defence in Hail Claims · Challenging Wear and Tear Arguments · The Legal
> Position · **Rebuild Relief's Experience**

That is a definition page that ends in a pitch, on 126 pages.

**Recommendation — and this is the single biggest content decision in the plan: delete the
in-body Rebuild Relief section from all 126 pages.** The definition becomes genuinely
neutral reference content; the commercial message moves entirely into the one approved
`<Cta />` block below the article, which is where rules A2 and E5 want it. This *also*
removes most of the individual breaches in §3.2, because almost all of them live inside
those sections. It is a deletion, not a rewrite — fast, and it makes the pages better as
SEO assets, not worse: neutral definitional content is what earns the links and the
featured snippets.

Three pages are the exception and should keep a (rewritten) RR paragraph because the term
*is* the service: `claims-management`, `authority-to-act`, and the new `roof-inspection`
page proposed in §4.

### 3.2 Hard breaches, page by page

Rule references are to `rr-blog-standards/data/rules.mjs`. "HARD" = a block.

#### C2 — "assessor" used for Rebuild Relief's own people (HARD)

The single most serious category. RR has **roof inspectors** who carry out **roof
inspections**. "Assessor" is a qualification the team does not hold, and "loss
assessor"/"loss adjuster" is only ever the insurer's, and you must say whose it is.

| File | Line | Current | Rewrite |
|---|---|---|---|
| `material-damage.md` | 46 | "**Our assessors** document whether hail impacts have compromised protective coatings…" | "Our roof inspectors record whether hail impacts have affected protective coatings…" |
| `flashing.md` | 48 | "**Our assessors** check every junction and penetration point…" | "Our roof inspectors check every junction and penetration point…" |
| `impact-damage.md` | 37 | "coordinates detailed impact assessments using **qualified roof assessors**" | "arranges roof inspections and records every point of impact" |
| `roof-tile.md` | 46 | "We work with **experienced roof assessors** who inspect tile-by-tile" | "Our roof inspectors examine the roof tile by tile" |
| `wear-and-tear.md` | 51 | "work with **qualified assessors** to help distinguish…" | "our roof inspectors record the damage pattern so the insurer's assessor can consider it" |
| `damage-assessment.md` | 37 | "We conduct thorough **independent** damage **assessments** before the insurer's assessor arrives" | **double breach — C2 and C7.** "We carry out a roof inspection and record what we find before the insurer's loss assessor attends." |
| `make-safe.md` | 42 | "Our trusted contractors document the damage they observe" | fine, but "trusted" is an unsubstantiated endorsement — drop it |

Also: the three pages `assessor`, `adjuster` and `loss-assessor` each define an
insurer-side role and then attach a Rebuild Relief section to the bottom. **`loss-assessor`
is the highest-risk page on the site**: it defines a loss assessor as someone "hired by
the policyholder… to independently assess damage and advocate for a fair claim
settlement", gives a comparison table whose "Purpose" row reads "**Maximise** fair
settlement", and then ends with "Rebuild Relief provides claims management services…
advocating on behalf of homeowners". A reader — or a regulator — will read that page as RR
saying it is a loss assessor. It is the exact thing rule C2 exists to prevent.

**Fix for that cluster:** rewrite `assessor`, `adjuster` and `loss-assessor` so each one
states *whose* the role is in the first sentence, remove the RR section entirely (per §3.1),
drop "Maximise" from the table, and add the new `loss-adjuster` and `roof-inspector` pages
from §4 so the distinction is drawn explicitly on its own page rather than implied.

#### C7 — independence / adversarial framing (HARD)

RR acts for the homeowner as a licensed claims manager. It may not call itself
independent, unbiased, or on the homeowner's side against the insurer. A *third party* can
be called independent; we cannot, and we cannot call our own evidence independent either.

| File | Line | Current | Rewrite |
|---|---|---|---|
| `damage-assessment.md` | 37 | "We conduct thorough **independent** damage assessments" | "We carry out our own roof inspection and record what we find" |
| `material-damage.md` | 46 | "We commission **independent** damage assessments" | "We arrange a building report from a qualified building consultant" (name whose it is) |
| `partial-loss.md` | 50 | "commissioning thorough **independent** inspections" | same treatment |
| `letter-of-demand.md` | 41 | "We provide detailed damage assessments, **independent** reports…" | "…reports from qualified building consultants" |
| `expert-determination.md` | 44 | "including **independent** damage assessments" | same |
| `roof-tile.md` | 46 | "We **fight** for fair replacement scopes" | "We set out the replacement scope we consider the damage requires" |
| `dispute-resolution.md` | 41 | "prepared to escalate through IDR and AFCA **when insurers are not acting fairly**" | "If the claim is not resolved, the next steps are the insurer's internal dispute resolution process and then AFCA." |
| `cosmetic-damage.md` | 40 | "We advocate strongly for homeowners **when insurers try to classify** damage as merely cosmetic" | "Where damage is recorded as cosmetic, we set out the evidence on whether the protective coating has been affected." |
| `pointing.md` | 50 | "we **push back when insurers try to minimise** this essential repair item" | neutral restatement |
| `scaffolding.md` | 40 | "If an insurer **tries to exclude or reduce**…" | "If scaffolding is not included in the scope, we set out the access requirement and the standard it is required under." |

`independent-expert.md` and `joint-expert.md` use "independent" correctly — of a
third party — and should keep it. The word is only a problem when it is attached to
Rebuild Relief or to Rebuild Relief's own evidence. Count: **25 files use "independent"**;
most are legitimate, the seven above are not.

#### Quasi-regulatory claims (C4-adjacent, HARD)

Saying RR enforces the law against insurers misrepresents the role and implies a power RR
does not have.

| File | Line | Current | Rewrite |
|---|---|---|---|
| `asic.md` | 45 | "We **hold insurers accountable to the regulatory standards set by ASIC**." | "ASIC sets the conduct standards insurers must meet. If you believe your claim is not being handled to those standards, the escalation path is the insurer's internal dispute resolution process, then AFCA." |
| `code-of-practice.md` | 47 | "We monitor insurer compliance with the Code of Practice and **hold them accountable** when standards are not met." | "The Code Governance Committee monitors compliance with the Code. A Code breach can be reported by the policyholder." |
| `utmost-good-faith.md` | 46 | "We monitor insurer conduct **against the standard of utmost good faith**" | neutral restatement of the duty, no RR role |

#### C5 / C8 — guarantees and superlatives (HARD)

| File | Line | Phrase | Action |
|---|---|---|---|
| `claims-management.md` | 46 | "As **Queensland's specialist** hail and storm damage claims managers, we… work toward **the best possible outcome** for every homeowner." | Delete the sentence. Both halves breach C8. |
| `colorbond.md` | 10 | "Colorbond is **Australia's most popular** steel roofing and cladding material" | Either cite BlueScope saying it, or write "a widely used Australian steel roofing and cladding material". |
| `hail-damage.md` | 44 | "South East Queensland is **one of Australia's highest-risk areas** for severe hailstorms" | Needs an ICA or BoM source, or delete. |
| `subsidence.md` | 38 | "giving your claim the **strongest possible** foundation" | Delete. |
| `index.astro` | 60 | "We handle **everything** from lodgement to settlement, **working toward a fair outcome** for every client." | Replace with approved `CTA_BODY`. |

#### C6 — peace of mind / stress relief (HARD)

Three instances, all implying an assured emotional benefit:

| File | Line | Phrase |
|---|---|---|
| `claims-management.md` | 30 | "**Stress reduction**: Particularly valuable after a major weather event" (a bullet in "Why Use a Claims Manager") |
| `catastrophe-event.md` | 40 | "We manage the entire claims process **so you can focus on your family**." |
| `[slug].astro` | 152 | "We manage the process from start to finish **so you can focus on what matters**." |

Also in `claims-management.md:29`: "**Better outcomes**: Professional negotiation often
results in more comprehensive repair scopes" — an outcome representation with no basis.
Delete the whole "Why Use a Claims Manager" list; it is a sales list inside a definition.

#### D7 — catastrophe declaration described as if it were an outcome (HARD)

`catastrophe-event.md` explains ICA declarations across 265 words and **never says that a
declaration is not a decision on any individual claim**. Rule D7 requires that to be said
in the same breath, every time, because readers conflate the two. Its "Impact on Your
Claim" section goes straight to "Claims may be fast-tracked for urgent cases".

**Add, verbatim-style:** *"A catastrophe declaration records where and when a
large-scale event occurred and triggers a coordinated industry response. It is not a
decision on any individual claim — your insurer still assesses your claim on its own
merits under your policy."*

The same line is needed wherever CAT declarations are mentioned: `natural-disaster`,
`storm-damage`, `insurance-council-of-australia`.

#### C9 / D2 — unsourced dollar figures

**28 files contain dollar figures.** Two different problems:

*Worked examples* (`average-clause`, `co-insurance`, `depreciation`, `deductible`,
`franchise-excess`, `underinsurance`, `betterment-clause`) are hypotheticals and are fine
— but they must be labelled as hypothetical, because at present they read as typical
values. Add a lead-in: *"As a worked example, using round numbers —"*.

*Asserted cost ranges with no source* are a real problem. These are presented as fact and
a homeowner will anchor on them:

| File | Figure |
|---|---|
| `hydrology-report:37` | "$2,000-$10,000+" for a hydrology report |
| `independent-expert:39` | "$1,000-$5,000+" |
| `quantity-surveyor:38` | "$2,000-$8,000+" |
| `building-code-compliance:26` | "$10,000-$50,000" |
| `elevated-work-platform:23` | "$300-$800" |
| `emergency-repairs:34` | "$500-$2,000" |
| `temporary-repairs:38` | "$500-$3,000+" |
| `underpinning:35-36` | "$5,000-$15,000", "$15,000-$100,000+" |
| `replacement-value:40` | "$5,000-$20,000+" |
| `excess:37` | "a full roof replacement costing **$15,000-$30,000** makes a $750 excess relatively minor" |
| `tropical-cyclone:26-27` | "$1.4" / "$1.7" (billion, presumably) in cyclone damage |

Rule D2 bans unattributed statistics outright, and rule C9 permits industry figures only
when sourced. **Either source every one of these to a named primary document, or delete
them.** Deleting is the cheaper option for most.

`no-claim-bonus:40` is worse than unsourced — *"for major hail damage claims **worth
$10,000+**"* attaches a value to the claims RR handles, which edges into C9's "dollar
figures about us".

#### E6 — the excess-contribution trigger

`excess`, `deductible` and `franchise-excess` all discuss the excess in detail. Rule E6:
if the excess contribution is mentioned **at all**, the full approved excess-contribution
paragraph from the Disclaimers & Checklist tab must go in. None of these pages mention
RR's excess contribution, so E6 is not currently triggered — **but it will be the moment
anyone adds a line about it.** Flag it in the content brief so a future writer does not
trip it.

### 3.3 The systemic risk nobody has named yet: advice

This is the finding most likely to matter to legal, and it is not in the blog rule set
because blog articles do not do it.

Several pages tell the reader **whether to lodge a claim**:

- `excess.md:30` — *"If your damage is close to or less than your excess amount, **it may
  not be worth claiming**. Consider: the excess amount vs the repair cost; impact on your
  claims history; potential premium increases at renewal."*
- `no-claim-bonus.md:33-40` — an entire section headed *"When to Claim Despite NCB
  Impact"*, plus a Rebuild Relief section weighing claim value against premium impact.
- `cash-settlement.md:38` — *"It can be helpful to obtain your own repair quotes before
  deciding on a cash settlement offer"* (this one is well-hedged and probably fine).
- `wear-and-tear.md:40-45` — a numbered list headed *"Challenging Wear and Tear
  Arguments"* ending *"5. **Argue that** even if some wear existed, the hail event caused
  the specific damage."*
- `premium.md:41` — *"The cheapest premium is not always the best value. Consider:"*
- `broker.md:38` — *"Brokers are particularly valuable for… when you want independent
  advice"* and *"a good broker **can ensure** your policy has adequate storm cover"*.

Recommending whether to claim, whether to accept a settlement, or which policy to hold is
**personal advice about a financial product**. RR's AFSL (530925) covers claims handling
and settling; whether it authorises personal advice is a question for the licensee, not
for me. Until that is answered, the safe position is:

- Describe the trade-off factually and stop. *"Whether a claim is worth lodging depends on
  the repair cost, your excess and your policy terms."*
- Never use "you should", "it may not be worth", "consider", "argue that", "the best
  value".
- Add a general-advice warning to the standing disclaimer — the approved `DISCLAIMER`
  already carries *"general information only and is not personal financial, legal or
  insurance advice"*, which is why §0.3 matters so much.

**Open question for legal in §8.** Do not publish `excess`, `no-claim-bonus`, `premium` or
`broker` until it is settled.

### 3.4 Factual claims that need verification before publish

Stated as fact, uncited, and consequential if wrong. These fourteen were put through a
primary-source verification pass; **the results are in §3.5, and two of them came back
wrong.** Read §3.5 before touching any of these pages.

| Page | Claim | Check against |
|---|---|---|
| `catastrophe-event:15` | ICA declares a catastrophe when "insured losses are expected to exceed **$10 million**" | ICA's own declaration framework — including whether it uses tiers (Significant Event vs Insurance Catastrophe) and whether a dollar threshold exists at all |
| `afca:31`, `dispute-resolution:23`, `ombudsman:37-38` | AFCA caps of **$1,085,000** and **$561,000** | AFCA's own published monetary limits. These are **indexed annually on 1 January** — even if correct today they will be wrong next year, so they must carry an "as at" date or be replaced with a link |
| `internal-dispute-resolution:17`, `dispute-resolution:16` | insurer "must respond within **30 calendar days**" | ASIC RG 271 and the current General Insurance Code of Practice |
| `code-of-practice:16-18` | acknowledge in **10 business days**, decide within **4 months** | the current Code — and state which version, since the Code has been revised |
| `code-of-practice:4` | the Code is a "**voluntary** industry code" | It binds subscribing insurers. "Voluntary" understates it and is arguably misleading |
| `qbcc:16-17` | QBCC licence threshold **$3,300** | QBCC's own site |
| `wear-and-tear:47` | "Under Australian insurance law, an insurer **generally cannot refuse a claim solely because** the property had some pre-existing wear" | A bare legal proposition with no authority. Either cite ICA s54 / case law or delete |
| `proximate-cause-doctrine:39` | summary of **ICA s54** | legislation.gov.au — the summary reads accurate but must be checked |
| `strata-title:33` | body corporate "generally required to insure the building for **full replacement value**" | *Body Corporate and Community Management Act 1997* (Qld) — name the provision |
| `statutory-declaration` | who may witness a Qld statutory declaration | Oaths Act 1867 (Qld) — the witnessing rules have been amended; a stale list here is actively harmful |
| `hail-damage:35-40` | hail size bands "Small 10–20mm / Medium 20–40mm / Large 40–60mm / **Giant 60mm+**" | BoM's actual thresholds — severe thunderstorm ≥2 cm, giant hail ≥5 cm. If BoM says 5 cm, the table's "Giant 60mm+" is **wrong** and should be rebuilt on BoM's bands |
| `colorbond:14` | "visible damage from hailstones as small as **25mm**" | BlueScope TB-32, which `rr-blog-standards` already cites |
| `afca:10` | AFCA replaced FOS on **1 November 2018** | AFCA — this one is almost certainly right |
| `liability:21`, `public-liability:14` | home policy liability cover of "$10-20 million" / "$10-30 million" | Needs a cited product comparison or deletion |

Verification results from the research pass are folded into §3.5 where they came back.

### 3.5 Verification results — three published facts are wrong

Checked 2026-10-20 against primary sources only. **Three of the fourteen claims in §3.4 are
factually wrong, one is cited to the wrong instrument, one is materially incomplete, and
one mischaracterises a binding code as voluntary.** All of them sit in the most-linked
parts of the site.

#### ✗ WRONG — the ICA catastrophe threshold does not exist

`catastrophe-event.md:14-18` states the ICA declares a catastrophe when "insured losses are
expected to exceed **$10 million**". **There is no dollar threshold anywhere in the ICA's
framework.** The figure appears to have been invented.

What the ICA actually operates is a **two-tier** system — **Significant Event (SE)** and
**Insurance Catastrophe (Cat)** — numbered by year and order (Cat 261, SE 262), with a
third tier, **Extraordinary Catastrophe**, declared by the ICA Board. Their stated
criteria, verbatim:

> "The Insurance Council's criteria for declaring Insurance Catastrophes and Significant
> Events are based on factors including geographical spread, the number and/or cost of
> expected claims, and complexity of clean-up and recovery operations."

> "A Significant Event may be escalated to an Insurance Catastrophe if there is a material
> increase in claim numbers or complexity, if the geographical spread of this event is
> extended, or in consultation with insurers."

Declarations are also not limited to natural disasters — the Bondi attack and the Middle
East conflict were declared Significant Events.

Sources: `https://insurancecouncil.com.au/news-hub/current-catastrophes/`;
`https://insurancecouncil.com.au/wp-content/uploads/2026/08/21529_ICA_CAT-Report_2026_Final-single-pages.pdf`
(criteria at p. 21, tiers at p. 2);
`https://insurancecouncil.com.au/resource/q-what-are-the-guidelines-for-declaring-an-extraordinary-catastrophe/`.

**Action:** delete the $10 million line entirely and rebuild `catastrophe-event` around the
three real tiers and the real criteria. This also answers §4.3's `significant-event`
question — the tier **does** exist and is worth its own page. And it makes the rule D7
sentence from §3.2 doubly necessary: three tiers, none of which is a decision on any
individual claim.

#### ✗ WRONG — the AFCA caps are superseded

`afca.md:31`, `dispute-resolution.md:23` and `ombudsman.md:37-38` publish **$1,085,000**
and **$561,000**. Those are pre-2024 figures. Current, read live from AFCA:

| | Published figure | **Correct figure** |
|---|---|---|
| Claim limit | $1,085,000 | **$1,263,000** |
| Compensation cap, most direct financial loss | $561,000 | **$631,500** |
| General insurance broking | — | $316,000 |
| Uninsured third-party motor | — | $19,000 |
| Indirect financial loss per claim | — | $6,300 |
| Non-financial loss per claim | — | $6,300 |

Effective **"From 1 January 2024"**, and still current — AFCA indexes every three years, so
there was no 2025 or 2026 change. Interest and limited costs may be awarded on top.

`afca.md` also omits the lodgement deadline. AFCA, verbatim:

> "if you have already complained directly to your financial firm through its internal
> dispute resolution (IDR) process, and they replied, then you should complain to us within
> two years of getting this response."

— or six years from when the complainant first became aware of the loss, whichever comes
first, with discretion to extend in special circumstances. `afca.md:40` currently says only
"Time limits apply for lodging complaints", which is useless to a reader and is one of the
genuinely decision-relevant facts on the page.

Sources: `https://www.afca.org.au/about-afca/publications/how-we-resolve-complaints-and-our-rules`;
`https://www.afca.org.au/what-to-expect/the-process-we-follow`. (AFCA 403s non-browser
fetchers; read through a real browser.)

**Action:** correct all three pages, add the two-year limit, and **date-stamp the figures
on the page** — "as at 1 January 2024" — because they will be indexed again and a bare
number with no date will silently go stale. This is the argument for the `updated` /
`reviewedBy` frontmatter in §5.2 C1.

#### ✓ CORRECT — keep, but tighten and cite

**IDR response: 30 calendar days.** Right on both counts.
General Insurance Code of Practice 2020 **para 147**: *"We will make a decision about your
Complaint within 30 Calendar Days."* And **ASIC RG 271.56** (enforceable): *"A financial
firm must provide an IDR response to a complainant no later than 30 calendar days after
receiving the complaint."* RG 271's clock starts on the day of receipt regardless of
whether it is a business day.
Sources: `https://insurancecouncil.com.au/wp-content/uploads/2023/11/2023-COP_UPDATE_October_FINAL.pdf`;
`https://download.asic.gov.au/media/3olo5aq5/rg271-published-2-september-2021.pdf`.

**Code claim timeframes: 10 business days and 4 months.** Both correct — para 76 (decide
within 10 Business Days once all information is in) and para 77 (decision within 4 months).
Also worth adding: para 70 (progress updates at least every 20 Business Days) and para 90
(catastrophe claims finalised within 1 month carry a 12-month right of review even after a
release is signed) — both genuinely useful and neither is currently on the site.

> **Two corrections to how the Code must be described.**
>
> First, `code-of-practice.md:4` calls it a **"voluntary industry code"**. Cite it as the
> **General Insurance Code of Practice 2020 (October 2023 update)**, in force since
> 5 October 2021, and binding on subscribing insurers.
>
> Second — and this is a trap for whoever writes the deepening pass — **the redrafted Code
> is NOT in force.** It was out for public consultation 24 June – 21 July 2026 and the ICA
> publishes no commencement date. Any "auto-acceptance at 12 months" or revised-timeframe
> figures circulating from 2026 come from the **draft**. Quote the 2020 Code only, and name
> the version every time.
>
> Third: the 12-month timeframe (para 78) applies **only** to an **Extraordinary
> Catastrophe** (Board-declared), fraud, customer non-response, communication difficulty
> beyond the insurer's control, or customer-requested delay. An ordinary declared Cat does
> **not** trigger it. Writing "12 months for catastrophe-affected claims" would be wrong.

**QBCC $3,300.** Correct. QBCC defines building work as work "valued over $3,300", and
defines value as *"The reasonable cost to a consumer of having the work carried out by a
licensed contractor on the basis that materials, labour and GST are included"* — worth
adding, because homeowners routinely assume it excludes materials. Also add the **$1,100**
hydraulic services design threshold and the **any-value** categories (drainage, plumbing
and drainage, gas fitting, chemical termite management, fire protection, completed
residential building inspection, building design, site classification, mechanical
services). Source: `https://www.qbcc.qld.gov.au/resources/building-work`.

**BoM hail thresholds. Correct — and they prove `hail-damage`'s table wrong.** BoM,
verbatim: *"A thunderstorm is classified as severe if it produces any: large hail – **2 cm
or more** in diameter…"* and *"We call a severe thunderstorm 'very dangerous' when it
produces: giant hail – **5 cm or more** in diameter…"*. BoM's own damage bands: crop damage
<20 mm, vehicle damage >20 mm, widespread damage from giant hailstones >50 mm. Australian
record: 160 mm at Yalboroo, Qld, 19 October 2021.

`hail-damage.md:35-40` currently publishes invented bands — "Small 10–20mm / Medium 20–40mm
/ Large 40–60mm / **Giant 60mm+**". **Giant is 50 mm, not 60 mm**, and the band names are
not BoM's. Rebuild the table on BoM's actual thresholds and cite the page. Source:
`https://www.bom.gov.au/resources/learn-and-explore/severe-weather-knowledge-centre/thunderstorms`.

#### ⚠ CORRECT BUT INCOMPLETE — s54 and the body corporate obligation

**ICA s54 (`proximate-cause-doctrine.md:39`, `wear-and-tear.md:47`).** The summary is
broadly accurate but materially incomplete, and the gaps favour the reader in a way that
could mislead. From Compilation No. 32 (compilation date 01/03/2024):

- **s54(1)** does not simply bar refusal — the insurer *"may not refuse to pay the claim by
  reason only of that act **but the insurer's liability in respect of the claim is reduced
  by the amount that fairly represents the extent to which the insurer's interests were
  prejudiced as a result of that act.**"* The reduction is the point, and the glossary omits
  it.
- **s54(2)** expressly **allows** refusal *"where the act could reasonably be regarded as
  being capable of causing or contributing to a loss"*. The glossary does not mention this
  at all.
- **s54(3)** then rescues the insured *"where the insured proves that no part of the loss…
  was caused by the act"*.
- s54(5) protects acts necessary to protect safety or preserve property; s54(6) confirms
  "act" includes an omission, so the existing "act or omission" wording is fine.

**`wear-and-tear.md:47` is the real problem.** It asserts, with no authority, that *"an
insurer generally cannot refuse a claim solely because the property had some pre-existing
wear"* — which, read against s54(2), is too strong to state flatly. Either rewrite it
around the actual structure of s54 with the citation, or delete it. Do not leave a bare
legal proposition on a page a worried homeowner may act on.
Source: `https://www.legislation.gov.au/C2004A02944/latest/text` (s54 at p. 65).

**Body corporate full replacement value (`strata-title.md:33`, `body-corporate.md`).** The
obligation is real but **cited to the wrong instrument**. It is not in the BCCM Act 1997 —
it is in the regulation modules made under it. Standard Module (current as at 1 August
2025):

- **s197(1)** — *"The body corporate **must insure, for full replacement value**— (a) the
  common property; and (b) the body corporate assets."*
- **s198(2)** — building format or volumetric format plan: full replacement value for each
  building containing a lot in the scheme.
- **s199(2)** — standard format plan: only each building sharing a **common wall** with an
  adjoining lot.
- Cover must extend to *"costs incidental to the reinstatement or replacement… including
  the cost of taking away debris and the fees of architects and other professional
  advisers"*, and *"must provide for the reinstatement of property to its condition when
  new"* — directly relevant to betterment arguments on strata hail claims.
- **s200(2)** — an independent valuation of full replacement value at least every 5 years.

**Action:** cite as *"the BCCM Act 1997 and its regulation modules (Standard Module
Regulation 2020, ss 197–200)"*. The s199 common-wall distinction is a genuinely useful
detail nobody else publishes plainly and is worth its own paragraph.
Source: `https://www.legislation.qld.gov.au/view/pdf/inforce/current/sl-2020-0233`.

#### ⚠ `statutory-declaration` — the law changed and the brief's own Act name was wrong

Witnessing is governed by the **Oaths Act 1867 (Qld)**, current as at 1 February 2024.

- **s16B** — paper declarations signed in person may be witnessed by: a justice,
  commissioner for declarations or notary public (State, Commonwealth or another State); a
  lawyer; a conveyancer or other person authorised to administer an oath; or a person
  prescribed by regulation.
- **Electronic signing or witnessing by audio-visual link requires a "special witness"** —
  s16C (electronic signing in physical presence) and s31S (*"A document may be witnessed by
  audio visual link only if the witness is a special witness"*).
- **s12** defines special witness: an Australian legal practitioner; a government legal
  officer witnessing in the course of government work; a JP or Cdec approved by the chief
  executive; a JP or Cdec employed by the law practice that prepared the document; a notary
  public; or a JP/Cdec employed by the public trustee for a public trustee document.

The regime was inserted by the **Justice and Other Legislation Amendment Act 2021 (Qld)**
(2021 No. 23), replacing the repealed COVID-19 emergency response regulation. **There is no
"Oaths and Other Legislation Amendment Act"** — that name was wrong in my own research
brief, which is a small lesson in not naming a statute from memory.

**UNVERIFIED:** the exact proclamation commencement date. The amending Act says only
*"commence on a day to be fixed by proclamation"* and the reprint carries no endnote table.
Do not publish a commencement date until it is sourced.

Sources: `https://www.legislation.qld.gov.au/view/pdf/inforce/current/act-1867-012`;
`https://www.legislation.qld.gov.au/view/whole/html/asmade/act-2021-023`.

#### Still unverified — do not publish

- `colorbond.md:14` — "visible damage from hailstones as small as 25mm". Check BlueScope
  **TB-32**, which `rr-blog-standards` already cites.
- `afca.md:10` — AFCA replaced FOS on 1 November 2018. Almost certainly right; not checked.
- `liability.md:21` / `public-liability.md:14` — "$10–20 million" / "$10–30 million" home
  liability cover. No source. Delete or cite.
- Every cost range in §3.2's table.

#### What this says about the other 143 pages

Three of the fourteen highest-profile factual claims were checked and found **wrong**; a
fourth was mis-cited, a fifth incomplete, a sixth mischaracterised. That is a **21%
hard-error rate on a sample chosen for prominence, not at random** — and the sample was
checkable precisely because those claims were specific. The other 143 pages carry the same
generative provenance and have had no verification at all.

**That, not the word count, is the strongest argument for item C4 in the backlog.** An
unsourced page is not merely undifferentiated; on this evidence roughly one in seven of its
checkable assertions is wrong. For a licensed financial services business publishing to
homeowners mid-claim, that is the finding that matters most in this document.

### 3.6 Compliance process recommendation

The glossary has no compliance gate at all. It needs the same one the blog has:

1. Every term page, new or edited, goes through the **`compliance-reviewer` agent** before
   a human signer. It runs the regulator and customer lenses and returns Ship /
   Ship-with-follow-ups / Block with the offending phrase quoted.
2. A machine check in CI, modelled on rule H2's thirty-second grep: fail the build on
   `assessor` within 200 characters of `we|our|Rebuild Relief`, on `guarantee` outside the
   approved disclaimer, and on `peace of mind|stress free|hassle free|independent`
   co-occurring with Rebuild Relief. Cheap, deterministic, and it stops the next
   regeneration from reintroducing what §0.2 already proved can happen.
3. Rows on the Compliance Approval Sheet with owner, date, and channel — one per term, or
   one per batch if legal accepts batching 157 definitions.

---

## 4. Gap list

### 4.1 The two missing terms that matter most

**`roof-inspection` / `roof-inspector`.** A 157-term insurance glossary published by
Rebuild Relief **does not define the one job Rebuild Relief actually does, using the one
word it is allowed to use.** `grep -i "roof inspect"` finds four incidental mentions and no
page. Meanwhile the glossary gives full pages to `assessor`, `adjuster`, `loss-assessor`,
`field-assessment`, `desktop-assessment` and `damage-assessment` — six pages about other
people's inspections and none about RR's.

This is simultaneously:

- the **compliance fix** — it gives rule C2's approved vocabulary a canonical home to link
  every other page to;
- the **highest-commercial-intent keyword in the entire backlog** —
  `rr-blog-standards/data/research.mjs` line 25 records `insurance roof inspections` at
  **138 GSC impressions, average position 10.7**, annotated *"one place off page one — the
  cheapest win available"*, and `data/kw-planner-2026-10-20.tsv` line 6 puts `roof
  inspection` at **1,000 avg monthly searches, High competition, top-of-page bid
  $7.24–$28.02**. Paid traffic for that term is expensive; the organic position is 10.7.

Build it as a small cluster: `roof-inspection` (the process), `roof-inspector` (the role,
contrasted with assessor/adjuster), and `free-roof-inspection` (answering cluster 2's *"is
a roof inspection free"*, *"what does a free roof inspection include"*, *"roof inspection
cost australia"*). This is the conversion spine of §7.

**`loss-adjuster`.** `research.mjs:59` lists `what is a loss adjuster` and annotates it
*"Defines the word we are not allowed to use about ourselves. Doubles as a compliance
asset."* There is a `loss-assessor` page and an `adjuster` page, but no page whose H1 is
"Loss Adjuster" — so the exact-match query has nothing to rank. Writing it is the cleanest
way to draw the assessor/adjuster/inspector distinction once, in public, and link all three
roles to it.

### 4.2 Already covered by the backlog — verify, don't rewrite

These keyword-backlog items already have a page; the job is sourcing and depth, not
creation:

| `research.mjs` keyword | Existing page |
|---|---|
| `scope of works insurance claim` (line 60) | `scope-of-works` — 301 words, no sources. Hub term, 46 inbound links. Deepen it first. |
| `catastrophe declaration insurance meaning` (line 127) | `catastrophe-event` — plus the D7 fix in §3.2 |
| `what is a claims management service` (line 119) | `claims-management` — needs the C8/C6 rewrite first |
| `make safe repairs insurance` (line 61) | `make-safe` |
| `insurance excess roof claim` (line 58) | `excess` — blocked on the §3.3 advice question |
| `cash settlement vs repair insurance` (line 54) | `cash-settlement` exists; the **comparison** page does not |

### 4.3 Missing terms, prioritised

Priority is keyword evidence first, then compliance value, then completeness. Everything
in **P1** has a named evidence line in `research.mjs` or the Keyword Planner export.

**P1 — evidence-backed, build first (14 terms)**

| Term | Evidence |
|---|---|
| `roof-inspection` | `research.mjs:25` — 138 impressions, pos 10.7; KP `roof inspection` 1,000/mo |
| `roof-inspector` | compliance keystone (rule C2); KP has `roof assessor` at 10/mo and High competition — the inspector framing is uncontested |
| `free-roof-inspection` | `research.mjs:33-39` — cluster 2, seven keywords, "highest commercial intent of anything on the site" |
| `loss-adjuster` | `research.mjs:59` — named compliance asset |
| `insurers-preferred-repairer` / `builder-of-choice` | `research.mjs:55` — *"do i have to use my insurers builder"*, answerable from the Code |
| `wind-damage` | `research.mjs:102` — *"already a section in the Bribie Island article — deserves its own"* |
| `fallen-tree-damage` | `research.mjs:103` — *"Entirely uncovered"* |
| `whirlybird` (roof vent) | `research.mjs:80` — *"Roof vents dent before sheeting. Zero competition."* |
| `skylight` | `research.mjs:79` — *"Narrow, uncontested, genuinely useful"* |
| `polycarbonate-roofing` | `research.mjs:78` — *"Patios and carports crack before the roof does"* |
| `storm-chaser` | `research.mjs:117` — drafted once, never published. Protects homeowners; strong trust signal |
| `claims-advocate` | `research.mjs:118` — *"Careful — rule C7, we cannot claim independence"* |
| `mould-remediation` | `research.mjs:99` — 46 impressions across two queries, positions 68 and 73 |
| `water-ingress` | `research.mjs:65` *water stain on ceiling*, `:71` *ceiling sagging after rain* — `water-damage` exists but not the symptom vocabulary |

**P2 — roof anatomy, the differentiated cluster (12 terms)**

This is the part no competitor glossary has. `batten`, `purlin`, `valley-gutter`,
`downpipe` (split out of `gutters-and-downpipes`), `eave`, `soffit`, `barge-board`,
`gable`, `insulation`, `roof-membrane`, `tile-profile` / `discontinued-profile`,
`colour-match`. Each one is a line item a homeowner meets in a scope of works and cannot
look up anywhere.

**P3 — claim mechanics the reader actually meets (14 terms)**

`cash-in-lieu`, `like-for-like`, `ex-gratia` (distinct from the existing
`gratuitous-repairs`), `without-prejudice`, `spot-repair`, `re-roof` vs
`roof-restoration`, `builders-margin`, `preliminaries`, `trade-rates`, `tarping`,
`hail-gauge`, `chalk-test`, `test-patch`, `home-warranty-insurance` (the QBCC scheme —
QBCC has a page, the scheme does not).

**P4 — dispute and regulation completeness (8 terms)**

`vulnerable-customer` and `financial-hardship` (both named in `code-of-practice` but
undefined), `significant-event` (**verified in §3.5 — the tier is real**; ICA runs
Significant Event / Insurance Catastrophe / Extraordinary Catastrophe, and nothing on the
site explains the difference), `afca-determination`, `idr-response`, `non-disclosure` and
`misrepresentation` (both already dangling `relatedTerms` targets), `storm-definition`
(policies define "storm" differently and it decides claims), `gradual-damage` /
`maintenance-exclusion` / `pre-existing-damage` (the three exclusion arguments that
actually get used against hail claims).

**Do not build P2–P4 until P1 is live and §0 and §3 are closed.** Adding 34 more pages to
a site with 157 unsourced ones multiplies the thin-content exposure rather than reducing
it.

### 4.4 Terms to retire or merge

Removing weak pages is as valuable as adding strong ones. Six near-duplicate pairs,
measured by token overlap (Jaccard on 4+ character words):

| Pair | Overlap | Action |
|---|---|---|
| `afca` / `ombudsman` | 0.373 | `ombudsman` → 301 to `afca`. AFCA replaced the Ombudsman; two pages is a stale distinction |
| `liability` / `public-liability` | 0.345 | Merge into `public-liability`, redirect |
| `new-for-old` / `replacement-value` | 0.340 | Keep both but make each one genuinely about its own distinction; today they say the same thing |
| `deductible` / `excess` | 0.333 | `deductible` → 301 to `excess`. "Deductible" is the US word; the page says so in its own first line |
| `average-clause` / `co-insurance` | 0.327 | `co-insurance` → 301 to `average-clause`. In Australian property insurance the mechanism is "average"; "co-insurance" means something different in US health cover and the page half-conflates them |
| `emergency-repairs` / `temporary-repairs` | 0.308 | Merge under `emergency-repairs`, with `make-safe` as the third sibling clearly differentiated |

Also reconsider: `act-of-god` (the page's own conclusion is that Australian insurers do
not use the term), `retention` (half of it is reinsurance theory aimed at the wrong
reader), `assignment-of-benefits` (a US construct the page admits is uncommon here),
`blanket-cover` (no Queensland homeowner angle). Keep them only if rewritten to answer the
question a homeowner would actually have; otherwise retire them. Four fewer weak pages is
a better signal than four more.

Net effect of §4: **−10 weak pages, +14 evidence-backed ones in P1**, for a site of ~161
stronger pages rather than 157 weak ones plus 34 more.

---

## 5. Prioritised backlog

Ranked by impact ÷ effort. Sizes: **S** ≤ half a day, **M** 1–3 days, **L** a week or more.
Every item carries a compliance note because on this site almost everything touches RG234.

### 5.0 Gate — nothing ships until these are done

| # | What | Size | Depends on | Compliance |
|---|---|---|---|---|
| G1 | Fix the `.com.au` → `.com` domain in `astro.config.mjs:7`, `BaseLayout.astro:12`, `[slug].astro:26`. One shared `SITE_URL` constant, not three copies | **S** | — | None, but launching without it wastes the asset |
| G2 | Retire `scripts/generate-terms.mjs` to `_scrap/retired_generate-terms.mjs` | **S** | — | **Critical** — it silently reverts 117 pages of compliance edits |
| G3 | `<Disclaimer />` component rendering `DISCLAIMER` verbatim from `rr-blog-standards/data/rules.mjs`, in `BaseLayout`, normal body text | **S** | — | **E1, E2, E3, E4 — all hard blocks** |
| G4 | `<Cta />` component rendering `CTA_BODY` / `CTA_BUTTON` / `CTA_URL` verbatim. Replaces the CTA in `[slug].astro:149-163` and `index.astro:172-189` | **S** | — | **E5 hard block; C6 (both current CTAs breach it)** |
| G5 | Delete the in-body Rebuild Relief section from 126 of 157 pages (keep and rewrite on `claims-management`, `authority-to-act`) | **M** | G3, G4 | **A2, C1 — clears most of §3.2 in one pass** |
| G6 | Run every page through the `compliance-reviewer` agent; log rows on the Compliance Approval Sheet | **L** | G5 | **H6, H7 — the final gate** |
| G7 | Human/legal sign-off on the §3.3 advice question before `excess`, `no-claim-bonus`, `premium`, `broker` publish | **S** (for us) | §8 Q1 | Potentially a licensing issue, not a wording one |
| G8 | **Correct the four confirmed factual errors in §3.5** — the invented ICA "$10 million" threshold (`catastrophe-event`), the superseded AFCA caps (`afca`, `dispute-resolution`, `ombudsman`), the wrong "Giant 60mm+" hail band (`hail-damage`), and the Code described as "voluntary" (`code-of-practice`) | **S** | — | **Rule D6 — and a misstated regulator is the worst error in the category.** These are published as fact today |

G1–G5 and G8 are about two days of work and they are the difference between an asset and a
liability. **Do not start §5.1 before they are done.**

### 5.1 SEO technical — highest impact per hour on the whole plan

| # | What | Size | Depends on | Compliance |
|---|---|---|---|---|
| T1 | **Fix the term-page JSON-LD** — it is currently backwards (§6.1). Each page should be a `DefinedTerm` with `inDefinedTermSet`, not a `DefinedTermSet` containing one term | **S** | G1 | Google's SD policy: *"Your structured data must be a true representation of the page content"* |
| T2 | **Fix the dead category breadcrumb** on all 157 pages. `[slug].astro:50` emits `/#property-damage`; no such anchor exists. Build real `/category/{slug}/` hubs and point breadcrumbs at them | **M** | — | None. But a broken URL asserted in structured data is a policy issue |
| T3 | **Create `og-default.png`.** `BaseLayout.astro:14` references a file that does not exist — every share card on 158 pages 404s. Better: per-term OG images generated at build | **S** / **M** | G1 | Rule F3 — must not imply a claim outcome. Text-on-brand only, no roof photos |
| T4 | **Make Cmd+K work on term pages.** Emit a static `/terms-index.json` at build and have the palette fetch it, instead of scraping `.term-card` elements that only exist on the index | **S** | — | None |
| T5 | `robots.txt` with the sitemap reference | **S** | G1 | None |
| T6 | `lastmod` in the sitemap, driven by a real `updated` frontmatter field | **S** | C1 below | None |
| T7 | Self-host Inter; drop the two `fonts.googleapis.com` preconnects and the render-blocking stylesheet | **S** | — | None. **Do not change the typeface** — self-host the same one |
| T8 | 301 redirect map for the §4.4 merges (`deductible`→`excess`, `ombudsman`→`afca`, `co-insurance`→`average-clause`, `liability`→`public-liability`, `temporary-repairs`→`emergency-repairs`). Netlify `_redirects` | **S** | §4.4 decision | None |
| T9 | Fix the 30 dangling `relatedTerms` and make the template **fail the build** on an unresolvable id instead of silently dropping it | **S** | — | None. This is the defect that hid itself for 157 pages |
| T10 | Add 36 missing inbound links so no page is a graph orphan | **S** | T9 | None |

T1, T2, T9 and T10 together are under two days and fix the "157 orphans" problem that is
the biggest structural weakness after compliance.

### 5.2 Content — in strict order

| # | What | Size | Depends on | Compliance |
|---|---|---|---|---|
| C1 | **Add a frontmatter contract**: `definition` (40–50 words, snippet-targeted), `alternateName[]`, `sources[]`, `author`, `reviewedBy`, `updated`, `seeAlso[]`. Extend `content.config.ts` with required Zod fields so an unsourced page **cannot build** | **S** | — | Rule D1/D2 enforced by the type system rather than by memory |
| C2 | **Mechanical text fixes** — 19 files with literal `--`, `and and` in `defect-liability-period:43`, the duplicated clause in `act-of-god:20`, the duplicated sentence in `no-claim-bonus:40`, the broken sentence in `scope-of-works:48`, `authorization`→`authorisation` (+ 301) | **S** | T8 | None |
| C3 | **Rewrite the 40–50 word `definition` on all 157 pages** so the lead paragraph is the snippet answer, and **delete the body sentence that restates it** (currently every page ships a near-duplicate opening) | **M** | C1 | Rule C1 — the definition is the most-read line and carries the cumulative impression |
| C4 | **Source the top 25 pages** — `scope-of-works` (46 inbound), `claim` (40), `sum-insured` (34), `hail-damage` (28), `storm-damage`, `damage-assessment`, `exclusion`, `premium`, `cash-settlement`, `roof-damage`, `cosmetic-damage`, `colorbond`, `afca`, `code-of-practice`, `insurance-contracts-act`, `catastrophe-event`, `qbcc`, `excess`, `wear-and-tear`, `proximate-cause-doctrine`, `strata-title`, `body-corporate`, `landlord-insurance`, `make-safe`, `utmost-good-faith`. Minimum 4 primary sources each, inline `<!-- Source: … -->` comments and a visible References block | **L** | C1, §3.4 | **Rules D1, D2, D3, D5, G6. This is the single biggest content job in the plan** and the main thin-content defence |
| C5 | **Verify every remaining factual claim.** §3.5 did fourteen and found **three wrong, one mis-cited, one incomplete, one mischaracterised** — a 21% hard-error rate on a prominence-chosen sample. The other 143 pages have had no verification at all. Add the s54 completeness fix, the BCCM regulation-module citation, and the Oaths Act witness split from §3.5 | **M** | G8, C1 | Rule D6. This is the finding that most needs a human to see |
| C6 | **Delete or source all 28 files' dollar figures** (§3.2). Label the worked examples as hypothetical | **S** | — | **C9, D2** |
| C7 | **P1: write the 14 evidence-backed new terms** (§4.3), starting with `roof-inspection`, `roof-inspector`, `free-roof-inspection`, `loss-adjuster` | **L** | G1–G5, C1 | Each needs the full gate. `claims-advocate` and `storm-chaser` need extra care — C7 and C8 |
| C8 | **Retire/merge the 10 weak pages** in §4.4 | **S** | T8 | None |
| C9 | **Deepen the roofing cluster** — `ridge-capping`, `flashing`, `fascia`, `pointing`, `sarking`, `roof-tile`, `colorbond`, `gutters-and-downpipes` — to 500–700 words with BlueScope / Bristile / ARTA / Australian Standards sourcing. **This is the only differentiated content on the site** and it is the cheapest moat available | **M** | C1, C4 | Rule D2 — manufacturer technical documents are explicitly acceptable sources |
| C10 | **P2 roof anatomy, 12 terms** (§4.3) | **M** | C9 | Low risk — these are physical components, not regulated concepts |
| C11 | **P3 claim mechanics, 14 terms** | **L** | C7 | Medium — `cash-in-lieu`, `ex-gratia`, `without-prejudice` all touch claim outcomes |
| C12 | **P4 dispute and regulation, 8 terms** | **M** | C5 | High — every one is a regulatory claim needing a primary source |

### 5.3 Product and engineering

| # | What | Size | Depends on | Compliance |
|---|---|---|---|---|
| P1 | **Named author + named reviewer + visible "Last reviewed" date on every page**, from the C1 frontmatter. This is the highest-value E-E-A-T item on the list and it is nearly free once C1 exists | **S** | C1 | Rule E3-adjacent — accountability is also a regulatory good |
| P2 | **`/about` and `/sources` pages** — who writes this, how it is reviewed, which primary sources are used, and the AFSL identification. Directly answers Google's "Who, How and Why" | **S** | G3 | **E3** |
| P3 | **Category hub pages** `/category/{slug}/` — 8 routes, each an intro paragraph plus its terms. Wex's hybrid model (§2.2) | **M** | T2 | Intro copy is a new RG234 surface — gate it |
| P4 | **Curated first-mention internal linking** — a remark plugin that links the **first** mention of up to 5 curated terms per page, with the term name as anchor text. **Not** a blanket regex over all 1,694 mentions (§2.6) | **M** | T9 | None |
| P5 | **"Key takeaways" block** (3–5 bullets) from a new frontmatter field, rendered above the body | **S** | C1 | Highest-visibility lines on the page — full C1 cumulative-impression check |
| P6 | **CI compliance grep** (§3.6) — fail the build on `assessor` near `we/our/Rebuild Relief`, on `guarantee` outside the disclaimer, on `peace of mind|stress free|hassle free`, and on `independent` co-occurring with Rebuild Relief | **S** | G5 | Makes rule H2 deterministic instead of remembered |
| P7 | **Per-term OG image generation** at build (term name on brand background) | **M** | T3 | F3 |
| P8 | **Glossary → blog / `learn.` cross-links** once the `learn.` cannibalisation question (§8 Q3) is settled | **M** | §8 Q3 | None |
| P9 | **Analytics** — the subdomain has none. At minimum: outbound clicks on the CTA, so the glossary's contribution to inspection bookings is measurable rather than assumed | **S** | G4 | Privacy/consent per the main site's policy |

### 5.4 The recommended first two weeks

1. **Days 1–2:** G1, G2, G3, G4 — the launch gate.
2. **Days 3–5:** G5 (delete 126 sales sections), C2 (text fixes), T9/T10 (term graph), T1
   (schema), T5 (robots).
3. **Days 6–8:** C1 (frontmatter contract + Zod enforcement), P1 (author/reviewer/date),
   P2 (`/about`, `/sources`), T3/T4 (OG image, working search).
4. **Days 9–10:** T2 + P3 (category hubs and a breadcrumb that works), C3 (rewrite 157
   definitions to the 40–50 word spec), C6 (dollar figures), C8 (merges) + T8 (redirects).
5. **Then, and only then:** C4 (source the top 25) and C7 (the P1 terms), which are the two
   genuinely large jobs and the two that actually move rankings.

Everything before step 5 is roughly two weeks and takes the site from *liability* to
*publishable*. Steps 1–4 contain no new content at all — which is the point.

---

## 6. Schema and technical SEO

### 6.1 The structured data is backwards

Current output on every term page (`dist/terms/ridge-capping/index.html`, verbatim):

```json
{"@context":"https://schema.org","@type":"DefinedTermSet",
 "name":"Rebuild Relief Insurance Glossary",
 "url":"https://glossary.rebuildrelief.com.au",
 "hasDefinedTerm":{"@type":"DefinedTerm","name":"Ridge Capping","description":"…",
   "url":"https://glossary.rebuildrelief.com.au/terms/ridge-capping/",
   "inDefinedTermSet":"https://glossary.rebuildrelief.com.au"}}
```

Three problems:

1. **The page claims to *be* the term set.** The top-level entity is `DefinedTermSet` with
   one member. So 157 pages each assert that they are the same set, at the same URL, each
   containing exactly one different term. There is no `@id`, so nothing reconciles them.
   The page is about a `DefinedTerm`; that should be the top-level entity.
2. `inDefinedTermSet` is a bare URL string rather than a reference to a node, so nothing
   links the term to the hub's set.
3. The URLs are all `.com.au` (§0.1), and the `BreadcrumbList` position-2 `item` points at
   `#property-damage`, **a fragment that does not exist on the index** — marking up a
   destination that is not there, against Google's policy that *"your structured data must
   be a true representation of the page content."*

**The fix**, modelled on the only correct implementation found in the wild
(`https://yatesanderson.com/glossary/actual-cash-value`) — stable `#term` / `#set`
fragment `@id`s, a stub set repeated on each term page so the page is self-contained, and
`alternateName` carrying synonyms:

```json
{"@context":"https://schema.org","@graph":[
 {"@type":"DefinedTerm",
  "@id":"https://glossary.rebuildrelief.com/terms/excess/#term",
  "name":"Excess",
  "alternateName":["Deductible","basic excess","policy excess"],
  "description":"<the 40–50 word definition, verbatim from frontmatter>",
  "url":"https://glossary.rebuildrelief.com/terms/excess/",
  "termCode":"excess",
  "inDefinedTermSet":{"@type":"DefinedTermSet",
    "@id":"https://glossary.rebuildrelief.com/#set",
    "name":"Rebuild Relief Insurance Glossary",
    "url":"https://glossary.rebuildrelief.com/"}},
 {"@type":"BreadcrumbList","itemListElement":[
  {"@type":"ListItem","position":1,"name":"Glossary","item":"https://glossary.rebuildrelief.com/"},
  {"@type":"ListItem","position":2,"name":"Financial Terms","item":"https://glossary.rebuildrelief.com/category/financial-terms/"},
  {"@type":"ListItem","position":3,"name":"Excess","item":"https://glossary.rebuildrelief.com/terms/excess/"}]}]}
```

The hub at `/` keeps the full `hasDefinedTerm` array of all 157 — with the same
`@id: …/#set` so the stubs resolve to it — and should also carry `about`, `inLanguage:
"en-AU"`, `dateModified`, and `publisher` as an `Organization` with the AFSL/ABN
identification.

`alternateName` is where the Australian/American terminology divergence belongs: excess ↔
deductible, average clause ↔ co-insurance, roof inspector vs assessor vs loss adjuster.
That is a better home for it than 157 separate near-duplicate pages (§4.4).

**Set expectations honestly: this earns no rich result.** `DefinedTerm` is not in Google's
supported gallery (§2.4). It is worth doing for entity disambiguation and AI-answer
citation, and because the current markup is actively wrong — not because it will draw a
SERP feature. The only rich results available here are **Breadcrumb** and **Article**, and
`Organization` on the hub.

Also add, per page: `Article`/`WebPage` with `datePublished`, `dateModified`, a named
`author` and a named `reviewedBy`. That is what makes the helpful-content "Who, How and
Why" answerable in markup as well as on the page.

### 6.2 Making 157 pages read as one coherent set

Four layers, cheapest first. The target is that no page is reachable only from the single
250 KB index.

**Layer 1 — fix the graph that already exists.** 30 dangling `relatedTerms`, 36
zero-inbound pages, 28% reciprocity. Fix the 13 bad slugs, add inbound links for the 36
orphans, and make reciprocity a build-time rule: if A declares B, B gains A. Then make the
template **throw** on an unresolvable id (T9) — the silent drop in `[slug].astro:17-19` is
why nobody noticed 30 broken references across 157 pages.

**Layer 2 — category hubs.** Eight routes at `/category/{slug}/`, matching the eight
`content.config.ts` categories (Property & Damage 28, Financial Terms 28, Legal &
Compliance 27, Claims Process 24, Coverage Types 16, Policy Basics 15, People & Roles 12,
Documentation 7). Each gets a real intro paragraph — which is also the only place in the
architecture where a category can be explained. This fixes the dead breadcrumb (T2),
gives every term a second parent, and copies Wex's flat-A–Z-plus-subject-hubs hybrid. The
sibling `learn.` app already has `src/pages/category/[category].astro` to copy.

**Layer 3 — curated in-body links.** 1,694 unlinked cross-term mentions exist. **Do not
link them all.** Linking every one would put 301 links to `claim` and 169 to `policy`
across the corpus, with the same generic anchor text each time, which is what Google's
anchor-text guidance warns against, and no product in §2.2 does it. Instead: a remark
plugin that links the **first mention only**, capped at **five curated terms per page**,
chosen for semantic relevance rather than frequency — Investopedia's ~1 link per 90 words,
which on a 230-word page is 2–3 links. The curation list lives in one file, edited in
place.

**Layer 4 — term clusters with real hub pages.** The eight categories are an
administrative taxonomy, not how a homeowner thinks. Add 4–6 genuine topic hubs that read
as guides and link down into the terms:

- *Roof anatomy and what hail does to each part* — the differentiated cluster
- *Who's who in a claim* — inspector / assessor / adjuster / builder / QS, which is also
  the compliance-critical distinction
- *How a claim is decided* — peril, proximate cause, exclusions, wear and tear
- *What you get paid* — sum insured, indemnity vs replacement, betterment, cash settlement
- *When it goes wrong* — IDR, AFCA, wrongful denial

Each hub is a legitimate ranking target in its own right for a head term, and each gives
15–25 terms a contextual parent. **Confirm against §8 Q3 first** — several of these overlap
`learn.rebuildrelief.com` directly.

### 6.3 Canonical and indexation

- **One canonical host.** `glossary.rebuildrelief.com`, trailing-slash URLs as built.
  Self-referencing canonicals on all 158.
- **301s, not canonicals, for the §4.4 merges.** Netlify `_redirects`, written at the same
  time as the merge, never after.
- **`robots.txt`** with `Sitemap: https://glossary.rebuildrelief.com/sitemap-index.xml`.
- **`lastmod` from a real `updated` field** — not the build timestamp. A sitemap claiming
  all 158 pages changed on every deploy is noise.
- **Do not paginate the index** (§2.6).
- **Watch for duplication against the merged pages before launch,** not after — there is no
  index to clean up yet, which is the one real advantage of DNS not being pointed.

### 6.4 Performance — already fine, do not break it

Zero JS bundle (all scripts `is:inline`), one 53 KB CSS file, term pages ~27 KB, index
250 KB. The only avoidable cost is the render-blocking Google Fonts stylesheet (T7).
Self-host Inter — **the same typeface**, no substitution.

---

## 7. Conversion

### 7.1 What is there now, and why it fails twice

Two CTAs, both non-compliant and both weak.

Term pages (`[slug].astro:149-163`): heading *"Need help with your insurance claim?"*,
body *"Rebuild Relief specialises in hail and storm damage claims management across
Queensland. We manage the process from start to finish so you can focus on what
matters."*, button **"Contact Rebuild Relief"** → `https://rebuildrelief.com.au`.

Index (`index.astro:172-189`): *"We handle everything from lodgement to settlement,
working toward a fair outcome for every client."*, button **"Get in Touch"**.

Compliance: *"so you can focus on what matters"* breaches C6, *"working toward a fair
outcome"* is an outcome representation, and neither uses the approved `CTA_BODY` /
`CTA_BUTTON` / `CTA_URL`, which is rule E5 — a hard block.

Conversion: both ask for "contact" — the highest-friction, least-specific action available
— and both point at the homepage rather than `/contact`, so the reader lands somewhere
generic and has to find the form themselves. The glossary's entire commercial purpose is a
free roof inspection booking, and the word *inspection* appears in neither CTA.

### 7.2 The compliant conversion spine

The approved wording from `rr-blog-standards/data/rules.mjs` does the compliance work
*and* the conversion work at once, which is the useful thing about it:

> Rebuild Relief manages insurance claims for homeowners, **the roof inspection is free**,
> and any repair work is carried out by a licensed builder if your insurer approves the
> claim.
>
> We manage the claim and keep the record. Your insurer decides the outcome.
>
> → **Book in a free roof inspection** → `https://www.rebuildrelief.com.au/contact`

That is friction-reduction framing — the same mechanism as Square One's *"It only takes 5
minutes… less time than it takes to wait in line for coffee"* (§2.2) — except it states a
verifiable fact ("the roof inspection is free") rather than an emotional benefit. It is
both the most compliant and the highest-converting option available, and it requires no
creative work. Paste it verbatim; rule H4 exists because retyped boilerplate goes wrong.

### 7.3 Three layers, in order of value

**Layer 1 — the free action, before the ask.** Rule B7: *"Next Step is one concrete action
the reader can take today… something they can do themselves, for free, without us. The
inspection is mentioned last."* This is both a compliance requirement and the single best
conversion mechanic on a glossary page, because it converts a reader who was not going to
contact anyone today into someone who has already started.

One per term, specific to the term, and it writes itself from the content:

| Term | Next step |
|---|---|
| `ridge-capping` | "From the ground or a window, photograph the ridge line of your roof end to end. Stay off the roof." |
| `scope-of-works` | "Ask your insurer for a copy of the scope of works in writing, and check whether gutters, flashing and ridge capping appear as separate line items." |
| `excess` | "Find the excess figure on your policy schedule — it is usually on the first page." |
| `product-disclosure-statement` | "Download your insurer's current PDS and search it for the word 'storm'." |
| `cosmetic-damage` | "Photograph the same roof sheet from two angles in direct sunlight; coating damage shows up differently in raking light." |

Every one of those mentions a safety line where a roof is involved (rule C14) and costs
the reader nothing.

**Layer 2 — term → the right destination, not a generic contact page.** This is Yates
Anderson's pattern (§2.2): every term routes to one named service page rather than to
"contact us". Here the destinations are thin because the glossary sits on its own
subdomain and RR's site is Framer — which is exactly why the `roof-inspection` /
`roof-inspector` / `free-roof-inspection` cluster from §4.1 matters. It gives the glossary
an on-domain, compliant, high-intent destination that every one of the 157 pages can link
to in body prose, rather than bouncing readers straight off to `rebuildrelief.com.au`.

Route the clusters:

- Roof anatomy terms → `free-roof-inspection`
- Assessor / adjuster / inspector terms → `roof-inspector`
- Scope, variation, Xactimate, QS → `scope-of-works`
- IDR, AFCA, wrongful denial → the dispute pathway hub

**Layer 3 — the "what this means for you" bridge.** VIU's *"Things to consider if you have
an X policy"* section (§2.2) is the conversion bridge that establishes the need before the
ask. **Use it with care here** — it is also precisely where §3.3's advice problem lives.
The compliant form states the factors without recommending: *"What this depends on: the
repair cost, your excess, and how your policy defines storm. Your insurer assesses the
claim on its own merits."* Never *"you should"*, never *"it may not be worth"*.

### 7.4 What not to do

- **Do not gate the definition.** None of the six products studied do. Answer the query
  fully, then offer the service.
- **Do not add an exit-intent popup or an interstitial.** On a 230-word definitional page
  it would be the dominant element, and the cumulative-impression test (C1) reads the whole
  first impression, not just the body.
- **Do not put the CTA above the definition.** Rule A2: *"useful even to a reader who never
  contacts Rebuild Relief."*
- **Do not describe an individual claim outcome** to make the CTA land — rule A4, hard, and
  no testimonials without their own written consent and disclaimer.
- **Do not add urgency.** Rule C12: time limits are set by the policy and the insurer, not
  by us.

### 7.5 Measure it

The subdomain currently has **no analytics at all**, so the glossary's contribution to
bookings is unmeasurable and therefore unarguable. Minimum viable: outbound-click tracking
on the `<Cta />` with the source term in the query string, so the question "which terms
produce inspections" can actually be answered in three months instead of debated. That is
item P9, and it is half a day.

---

## 8. Open questions for Aiden

**Q1 — the advice question, and the only one that is genuinely blocking.**
Several pages currently tell a reader whether to lodge a claim, whether to accept a
settlement, or which policy to hold (§3.3 — `excess`, `no-claim-bonus`, `premium`,
`broker`, `wear-and-tear`). Does AFSL 530925 authorise personal advice, or is RR
authorised for claims handling and settling only? If the latter, those five pages need to
be rewritten to describe factors without recommending, and the general-advice warning
needs to be explicit in the standing disclaimer. **This needs the licensee's answer, not
mine, and four pages should not publish until it arrives.**

**Q2 — does the whole glossary go to compliance as one asset, or page by page?**
157 pages × the RG234 checklist is not a realistic line-by-line review. Options: (a) sign
off the *template* plus the standing disclaimer and CTA once, then review only the 25
highest-risk pages individually; (b) batch by category; (c) all 157. I recommend (a) with
the CI grep from §3.6 as the standing control, but the compliance officer decides the
scope, not us.

**Q3 — `glossary.` vs `learn.` — which one owns a query?**
`learn.rebuildrelief.com` already has 12 guides averaging ~960 words, including
`understanding-excess-payments`, `scope-of-works-explained`,
`common-insurance-exclusions`, `understanding-afca-complaints`, `what-is-hail-damage` and
`emergency-make-safe-guide` — every one of which has a competing term page on `glossary.`.
Two subdomains, no cross-links, no canonical relationship, competing for the same queries.
Proposed split: **glossary = definitional ("what is X", 300–700 words, one concept);
learn = procedural ("how do I X", 900–3,000 words, a process)**, with mandatory
bidirectional links. Needs a decision before §6.2 Layer 4 (topic hubs), because the hubs
would otherwise duplicate `learn.` outright.

**Q4 — author and reviewer names.**
Google's helpful-content guidance asks who wrote this and who checked it, and Investopedia
answers with a named author *and* a separately named fact-checker on every page (§2.2).
Who are those two people here? "Rebuild Relief" as a corporate byline is permitted under
the blog rules, but a named, credentialed reviewer is the biggest available E-E-A-T gain on
a YMYL topic and it costs nothing but a decision.

**Q5 — how much content investment is this actually getting?**
The three realistic shapes: (a) **fix and hold** — close §5.0 and §5.1, publish 157
sourced-but-short pages, ~2–3 weeks; (b) **fix and differentiate** — add C4, C9 and the 14
P1 terms, ~6–8 weeks, and the roofing cluster becomes a genuine moat; (c) **full build** —
all of §4.3, ~190 sourced terms, a quarter of work. My recommendation is (b): (a) leaves
the thin-content exposure substantially in place, and (c) spends on P2–P4 breadth before
the differentiated roofing cluster has been exploited.

**Q5b — and the one that follows from §3.5: is a full fact-check funded, or does the site
launch partially verified?** 14 claims checked, 3 wrong, 3 more defective. Verifying all 157 pages properly
is a real cost (item C5, M–L). The alternative is launching 143 unverified pages under an
AFSL. The middle option is to verify the 25 pages in item C4 and `noindex` the rest until
they are done — which is unattractive but honest, and it is available precisely because
nothing is indexed yet. **This is a risk-appetite call for the licensee, not an SEO
trade-off, and I do not think it should be made implicitly by just shipping.**

**Q6 — does the glossary get its own `/contact` or keep bouncing to the Framer site?**
Every CTA currently leaves the subdomain. The approved CTA URL is
`https://www.rebuildrelief.com.au/contact`, so that is settled for the button — but it
means the glossary can never measure or optimise the final step. Worth knowing whether a
lightweight booking surface on the subdomain is on the table, or whether handing off to
Framer is permanent.

**Q7 — `repair-authorization` is spelled the American way in a permanent slug.**
Rule G1 says the slug is permanent once published. Nothing is published yet, so this is
free to fix now and costs a 301 later. Confirm the rename to `repair-authorisation`.

**Q8 — the estate-wide `.com.au` bug.**
It is in `glossary.` and confirmed in `learn.`. The other five subdomains were not checked
as part of this plan. Someone should check all seven in one pass before the estate goes
live, rather than each app's plan rediscovering it — that is the "fix the pointer" rule.

---

## Appendix — how the numbers in this plan were produced

Reproducible from the repo root. No figure in this document came from memory.

| Figure | How |
|---|---|
| 157 terms, 158 pages | `ls src/content/terms/ \| wc -l`; `find dist -name index.html \| wc -l` |
| 39,114 body words, median 230 | body-only word count per file, frontmatter stripped |
| 0 citations, 0 internal body links | `grep -l 'http' src/content/terms/*.md`; `grep -l '](' src/content/terms/*.md` |
| 733 `relatedTerms` refs, 30 dangling, 36 orphans, 28% reciprocal | frontmatter parse + graph walk across all 157 |
| 1,694 unlinked cross-term mentions | each term name matched against every other term's body |
| 6 near-duplicate pairs | Jaccard similarity on 4+ character word sets, threshold 0.30 |
| 126 pages with an RR section | `grep -L "Rebuild Relief" src/content/terms/*.md` inverted |
| 80 pages with ≤3 prose paragraphs | line classification per file (bullet / heading / prose) |
| 28 files with dollar figures | `grep -l '\$' src/content/terms/*.md` |
| Competitor word counts and page structure | fetched 2026-10-20; URLs in §2 |
| Google policy quotations | fetched 2026-10-20 from `developers.google.com/search/docs/…` |
