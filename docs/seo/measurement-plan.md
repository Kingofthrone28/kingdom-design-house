# Search-to-inquiry measurement plan

Prepared **December 12, 2026**. Start the 30/60/90-day clock from an explicitly approved release and verified instrumentation, not from this local audit. No deployment or account configuration was performed.

## Available baseline and missing evidence

Available: 30 eligible repository routes; live HTTP/sitemap sample; existing GA4 ID `G-BEKZ5DH50B`; consent-gated page views and confirmed channel inquiry events. Following approval of the [Search Console comparison report](https://app.openseo.so/p/762d5489-dccc-4fd2-bb60-77f4d1f2fd61/reports/ddc436bf-ded9-4e32-b609-10a00e52909e), fresh OpenSEO reads verified the baseline below on December 12, 2026. Property: `sc-domain:kingdomdesignhouse.com`; web search, `dataState=final`; Pacific dates. [Selected baseline evidence](search-console-baseline.json) records filters and aggregation. These are pre-release observations, not results of the local edits.

| All-country site metric | October 16–November 12 | November 13–December 10 |
| --- | ---: | ---: |
| Clicks | 3 | 4 |
| Impressions | 2,354 | 3,357 |
| CTR, clicks / impressions | 0.127% | 0.119% |
| Impression-weighted average position from daily rows | 59.0 | 48.1 |

Impressions grew 42.6%. Seven total clicks are insufficient to establish a reliable change in CTR or lead outcomes. The approved report's conservative manual nonbrand subset increased from 2,139 to 2,976 impressions, with 1 to 0 clicks; this is partial visible-query coverage, not the complete nonbrand funnel. Only 2 of 3 prior clicks and 1 of 4 latest clicks were attributable in that report's query data. Google branded classification was unavailable; retain an unknown bucket.

| Fixed US query cohort | Latest impressions | Latest clicks | Latest average position | Page focus |
| --- | ---: | ---: | ---: | --- |
| ai implementation services nyc | 109 (prior 38) | 0 | 16.0 (prior 21.5) | AI consulting |
| ai consulting services nyc | 111 (prior 51) | 0 | 22.3 (prior 25.8) | AI consulting |
| web design company freeport | 10 | 0 | 3.5 | Homepage and existing Freeport page |
| web design agency freeport | 7 | 0 | 7.4 | Homepage, Web Group and Freeport page |
| nassau county website design agency | 8 | 0 | 6.5 | Web Group |
| nassau county website design company | 3 | 0 | 6.0 | Web Group |
| nassau county web designers | 2 | 0 | 6.5 | Web Group |

The local five-query total is **30 property-level impressions**. Query×page rows sum to 31 because a property can surface multiple pages; never use that sum as the query-total baseline. For example, “web design agency freeport” has 7 query impressions but 8 across its page rows. US filters do not establish a visitor's county or city. Query wording establishes local intent only. Average position describes the reporting window, not a current live rank.

GA4 is not connected in OpenSEO. **Organic sessions, engagement, qualified inquiries, booked calls and revenue remain unknown.** Bing and CRM reporting were not available. Never replace missing data with zero. Keep full raw query and pipeline exports outside the public repository; store only privacy-reviewed commercial aggregates. No subscription purchase is needed for the work completed here.

## Approved test and follow-up

The local changes cover the AI consulting body/CTA, homepage meta/social description, and Web Group introduction/links. No URLs or page titles were changed in this follow-up. Preserve the existing Freeport page. There is no release date yet: start the experiment only after separately authorized publication, then annotate deployment and observed recrawl dates. The homepage description before this follow-up was already an unreleased audit edit; compare the full release against the actual live version, not two local drafts.

After the first **complete finalized 28-day post-release window**, repeat the seven fixed US queries above by query and separately by query×page; compare the preceding complete 28 days, mobile/desktop, and all-country context. Also retain the approved November 13–December 10 baseline as historical context. Record exact endpoints and missing-query coverage; do not interpret absent rows as proof of zero demand. Track consulting-to-development and inquiry progression through existing consented events, with accepted and human-qualified leads separately. These links do not have a new dedicated click event, so use existing service CTA events and landing-page cohorts rather than claiming a measurable section-click funnel.

This is an observational test, not a randomized experiment. If the earlier audit changes ship together, record that bundle as a confounder. At 30 days verify crawl, impressions, stable-cohort clicks/CTR/positions and inquiry delivery. At 60 days compare a second complete window and consented engagement/lead quality where available. At 90 days retain, revise or roll back based on sustained relevant traffic and qualified inquiries. Continue observation if volume is still too low; do not invent a percentage-uplift target or promise a ranking outcome.

## Exact exports to request

The verified comparison uses November 13–December 10 and October 16–November 12, 2026. Request comparable November 13–December 10, 2025 data where retained, a 90-day view and available 16-month history for seasonality. For future comparisons use the latest common **complete** reporting day and adjust endpoints for actual lag. Record property, timezone, filters, export time, row limits, anonymized/omitted rows, and tracking changes. GSC no longer requires a manual export for the connected performance dimensions; the remaining exports below fill gaps in indexing, historical coverage and post-arrival analytics.

| Source / export | Required dimensions | Required values / extra reports |
| --- | --- | --- |
| GSC Search results, Web search | `date`, `query`, `page`, `device`, `country`; page totals and query totals separately as well | Clicks, impressions, CTR, average position. Download Queries, Pages, Countries, Devices, Dates, Search appearance and Filters CSVs from the UI for each date window. For combined query×page×device/country rows use the Search Analytics API with pagination/export limits documented. Separate all-country and US views. |
| GSC indexing/crawl | Page indexing issue/reason, affected URL, last crawl where available; submitted sitemap | Export reasons and example URLs; inspect `/`, Web/AI hubs, priority services, contact and Freeport. Record user canonical, Google-selected canonical, rendered content, crawl allowed, index eligibility, coverage, manual actions/security status. GSC country data does not supply Nassau/NYC city rankings. |
| GSC generative AI | Current report's query/topic group, page, date and available platform dimensions | Export available impressions/clicks/CTR and impression-share/topic-group fields; record the report definition and inclusion setting. Confirm actual property availability rather than assuming the dashboard matches documentation. Keep separate from conventional search metrics. |
| GA4 landing-page exploration | Date/week, landing page without query string, session source/medium, default channel group, device category, country/region/city | Sessions, engaged sessions, engagement rate, average engagement time per session, users, event counts and session key-event rate. Export Organic Search separately; include known AI referrals in a separate view. Record consent coverage, thresholding and whether custom events existed in the period. |
| GA4 event exploration | Event name, normalized landing/current path, `service`, `cta`, `sourcePath`, `method`, `attributionSource`, `attributionCampaign`, `landingPath`, device | Counts and users for the reviewed funnel events below. Event count is not unique people or opportunities. Custom dimensions require configuration and are not retroactive. |
| Bing Webmaster search | Date, query, page, country/device if available | Impressions, clicks, CTR, average position; indexing/site-scan findings and sitemap status. Export dimensions separately if joint views are unavailable. |
| Bing AI Performance | Date, cited URL, grounding-query sample | Total citations, average cited pages and available trend data. Keep platform aggregation and sampling caveats. Citations do not measure answer prominence, ranking or leads. |
| Existing mail/CRM and scheduling records | Week, channel, approved service, coarse service-area bucket, qualification status, stage | Aggregate accepted submissions, duplicate/spam inquiries, qualified opportunities, scheduled/completed calls, proposals and wins. Include failure/bounce counts and an explicitly defined qualification rubric. Do not export names, emails, phone numbers, transcripts or CRM identifiers into these docs. |
| Performance/CDN | URL group, mobile/desktop, time window; verified crawler family | CrUX/GSC p75 LCP/INP/CLS if sufficient field data; PageSpeed/Lighthouse reports with device/network settings; sampled status codes and cache/WAF rejections for verified search crawlers. Do not equate user-agent spoofing with verified bot access. |

Google's current [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (checked 2026-12-12) describes generative-AI reporting and inclusion settings. Older repository docs may describe a more limited reporting model. Reconcile with the account's actual interface before recording a baseline. Bing's [AI Performance documentation](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) distinguishes citation activity from ranking and commercial outcomes.

## Funnel and event contract

| Event / metric | Definition | Lead/key-event treatment |
| --- | --- | --- |
| `page_view` | Consented page view, normalized path; controlled initial view and route changes | Arrival only |
| `service_cta_click` | Selection of contextual Contact or Jarvis CTA | Intent signal only; primary/secondary distinction is not separately encoded |
| `contact_form_start` (new) | First deliberate field edit per mounted Contact form | Form-start signal; no field value sent; not an inquiry |
| `contact_form_error` (new) | App submission result fails or throws | Diagnostic count; no free-text error, input value or stack sent. Browser-native validation blocks and every field error are not fully counted. |
| `chat_open` | Dialog opened | Not a meaningful exchange or lead |
| `chat_message_sent` | Guarded visitor submission | Engagement attempt; no transcript sent to GA |
| `chat_engaged` (new) | Two nonempty successful assistant responses in the mounted conversation; once per conversation key in the mounted app | Operational proxy for sustained exchange, **not** semantic qualification. Reload resets local reply count; fallback text from a successful API response can still qualify. |
| `demo_request_start` | Demo flow start; existing local deduplication | Not a booked demo or lead |
| `generate_lead`, `method=contact_form` | API reports success and notification accepted by SMTP | Lead key event; once per local receipt. SMTP acceptance is not inbox delivery or a human response. |
| `generate_lead`, `method=chat` | Owning API confirms CRM lead/contact acceptance | Lead key event; once per conversation. Not a booked call; downstream deal/ticket warnings still need review. |
| Qualified inquiry | Business confirms real service need, feasible service-area/delivery fit and an actionable follow-up, with budget/timing fit reviewed | Human-reviewed pipeline outcome; no GA event fabricated |
| Booked/completed call | Actual scheduling/attendance record | External pipeline outcome; Contact CTA is not a booking |

Analytics uses consent, allowlisted service/CTA/source codes and known paths. It drops query strings, form text, prompts, referrer URLs, conversation/receipt IDs and contact details. Denied-consent events are dropped, not replayed. First-party session attribution now distinguishes `chatgpt`, `perplexity`, `copilot`, `gemini` and `claude` **only when a matching referrer is present**. `google` does not distinguish blue links from AI features; `bing` does not automatically mean Copilot. Native app or missing-referrer traffic stays `unknown_direct`. Referrer-based AI classification is incomplete and cannot count citations without visits.

GA4 collection deliberately blanks `page_referrer` and sanitizes `page_location`; standard source/medium reports may underattribute or differ from the custom coarse source. Use `attributionSource`/`landingPath` for the consented custom funnel and document that this change does not reconstruct historical attribution. Optional free-text “How did you hear about us?” stays in business inquiry delivery, not analytics.

A person may submit a form and also chat. Keep channel acceptance counts separate and deduplicate people/opportunities privately in the business system. This code is not a global exactly-once transaction service. An ambiguous network failure after server acceptance can require delivery reconciliation.

## Before release: account and staging verification

1. Confirm that the existing GA4 ID belongs to KDH, record property timezone, event retention and internal/developer traffic exclusions. Mark **only confirmed `generate_lead`** as the inquiry key event. Configure approved custom dimensions; do not add free text.
2. Inspect enhanced measurement/GTM and disable overlapping automatic form/history events or other unreviewed capture. Verify one page view per route, no duplicate vendor tags, and no attribution/events before consent or after withdrawal. Do not change account settings without explicit external authorization.
3. In an isolated staging/debug property with mock mail/CRM destinations, exercise valid submission, browser validation, reCAPTCHA unavailable/rejected, SMTP failure/acceptance, API timeout, duplicate click, Jarvis failure/success and fallback Contact navigation. Do not send a test inquiry to production as part of this audit.
4. Verify only server-accepted inquiries count; accepted mail with failed visitor acknowledgment remains one business inquiry. Confirm Jarvis reopening retains conversation, Escape closes it, focus returns to trigger, and Contact fallback carries only approved context. Check keyboard/mobile UI at 375/390, 768 and 1440 px. Browser tests remain pending here.
5. Record deployment commit/time only after owner approval. Then check real response HTML, sitemap, status codes and console errors; request recrawl or IndexNow only with publishing authorization.

## Interpreting the evidence

- **Qualified nonbranded traffic:** classify GSC queries into relevant commercial nonbrand (e.g. website redesign, custom application, AI consulting/assistant with appropriate region), informational, employment, branded and irrelevant. Start branded matching with case-insensitive `kingdom\s*design\s*house|kingdomdesignhouse`; manually review “KDH” and founder-name searches because they can be ambiguous. Preserve an unclassified bucket.
- Compare clicks/impressions by query×page and mobile/desktop, US vs other country, date cohort and position bands 1–3/4–10/11–20/21+. Calculate aggregate CTR as total clicks ÷ total impressions; never average row CTRs. When combining average positions, use impression-weighting and retain the caveat that query/SERP mix changes the result.
- High impressions at positions 20+ suggest a ranking/relevance problem, not automatically poor snippets. Low CTR at comparable strong positions and relevant intent suggests snippet/value differentiation worth testing. Improved clicks with weak engaged-session or inquiry progression suggests arrival experience/fit/friction.
- Compare stable query cohorts and similar pages, record title/content release dates, query mix, seasonality and search-feature changes. Low-volume results should be reported as counts/intervals or “insufficient data,” not confident uplift. Do not use a universal CTR benchmark.
- GSC does not reveal each visitor's query to GA4. Report qualified-intent nonbrand GSC clicks and GA4 organic landing-page/lead cohorts side by side; do not claim a person-level query→lead join. Nonbrand-sourced qualified leads remain unknown unless supported by an appropriate aggregate or self-report method.
- City/region analytics are approximate and may be thresholded; validate Nassau/NYC/wider-NY delivery fit using voluntarily supplied business context. Do not collect precise location solely for attribution.

## 30/60/90-day operating plan

| Period | Work | Decision/output |
| --- | --- | --- |
| Days 0–30 | Import historical exports, define qualification, validate tags and staging delivery, approve/release focused changes, annotate date, verify crawling. Measure homepage/service lab performance; gather field data if available. | Baseline dashboard with unknowns explicit; query/page intent classification; accepted and qualified inquiry counts; first revised opportunity scores. No growth target until baseline/volume is known. |
| Days 31–60 | Compare complete 28-day windows and year-over-year context. Review relevant nonbrand clicks by position/device/market, organic landing engagement and service→inquiry progression. Fix dominant media/form friction. Add one approved evidence-backed project example if needed. | Decide whether the next investment is ranking/content, snippet differentiation or conversion delivery. Keep unmodified service pages as directional controls where feasible. |
| Days 61–90 | Repeat matched cohorts and pipeline-quality review. Reconcile duplicate/spam leads, booked/completed calls and proposals. Review AI citations/referrals independently. Re-score page priorities with measured visibility inputs. | Retain, revise or roll back weak changes; expand only justified service/vertical/local content. Report raw counts, denominators, uncertainty and lag through sales stages. |

Weekly scorecard: eligible/indexed pages; relevant nonbrand impressions and clicks; CTR/position by cohort; consented organic sessions/engagement; CTA clicks; form starts/errors; Jarvis engaged conversations; accepted inquiries by channel; qualified opportunities; booked/completed calls; proposals/wins; confirmed service area; unknown-attribution share. Do not use impressions or chat opens as the success objective.

Performance: field p75 targets are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 where sufficient data exists. Laboratory runs diagnose issues but cannot substitute for a field assessment. Record device/network settings and multiple comparable runs, plus actual transferred media. Reference: [Google Core Web Vitals guidance](https://developers.google.com/search/docs/appearance/core-web-vitals), checked 2026-12-12.

Optional AI-answer experiment: once monthly run a small fixed set of local buyer prompts on named platforms, recording date, locale, logged-in state, answer variability and cited URLs. Separate citation presence, referral visits and qualified leads. This is a qualitative sample, not search share, ranking evidence or a guarantee.
