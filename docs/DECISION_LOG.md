# PaintSwitch decision log

Last updated: 2026-12-01

This log records material approved decisions. Dates are approval dates when supplied; otherwise the entry identifies when the decision was first documented as confirmed. Preserve superseded entries and link their replacements.

## D-001 — Standalone PaintSwitch brand

- **Date:** 2026-07-11
- **Status:** Confirmed
- **Decision:** PaintSwitch is a standalone consumer brand completely separate from Jen Contracting. Never use Jen Contracting branding, “powered by Jen,” shared identity, or any customer-facing connection.
- **Reason:** Establishes the governing brand boundary and prevents customer confusion.
- **Consequences:** All customer-facing identity, copy, metadata, experiences, and future integrations must present PaintSwitch independently. D-035 later establishes a Jen Contracting DBA relationship for internal/legal structure only; it does not permit any Jen branding, “powered by” language, shared identity, or implied customer-facing connection.
- **Supersedes:** Any prior undocumented assumption that PaintSwitch could be customer-facing as part of, shared with, or powered by Jen Contracting. No prior decision ID is documented.

## D-002 — DMV launch market

- **Date:** 2026-07-11
- **Status:** Confirmed
- **Decision:** Launch in the DMV. Exact cities, counties, ZIP codes, travel zones, and service boundaries remain TBD.
- **Reason:** Establishes the regional launch focus without inventing unsupported coverage details.
- **Consequences:** Product and marketing may refer to the DMV, but address eligibility and travel rules cannot be enforced or promised until approved. D-034 later prioritizes Virginia for the public beta without creating a Virginia-only service boundary.
- **Supersedes:** None documented.

## D-003 — Technology-driven mainstream positioning

- **Date:** 2026-07-17
- **Status:** Confirmed
- **Decision:** Position PaintSwitch as mid-market, convenience-first, technology-first, and technology-driven mainstream, not as an extension of Jen Contracting's luxury positioning.
- **Reason:** Aligns the brand with a clear, accessible, technology-enabled buying experience.
- **Consequences:** Product and messaging should emphasize convenience, clarity, speed, and mainstream accessibility without inheriting Jen Contracting positioning.
- **Supersedes:** Any prior working assumption that PaintSwitch should inherit Jen Contracting's luxury positioning. No prior decision ID is documented.

## D-004 — Paint supplied by PaintSwitch

- **Date:** 2026-07-17
- **Status:** Confirmed
- **Decision:** PaintSwitch supplies the paint.
- **Reason:** Establishes responsibility for a core project input.
- **Consequences:** Pricing, operations, and customer expectations must treat paint as PaintSwitch-supplied. Exact brands, grades, finishes, and allowances remain TBD.
- **Supersedes:** None documented.

## D-005 — Hybrid labor model

- **Date:** 2026-07-17
- **Status:** Confirmed
- **Decision:** Labor uses a hybrid model of employee and subcontractor crews.
- **Reason:** Establishes the approved high-level workforce model.
- **Consequences:** Future operating, scheduling, quality, compliance, and customer-experience requirements must support both crew types without making unapproved promises about assignment.
- **Supersedes:** None documented.

## D-006 — Four marketed services with controlled sales lanes

- **Date:** 2026-07-29 for marketed services and sales-lane limits. Residential interior as the operational V1 is Confirmed; its exact earlier historical source date remains uncertain and the rule was reaffirmed on 2026-08-01.
- **Status:** Confirmed
- **Decision:** Residential interior painting is the operational V1 for instant firm pricing and checkout. Market interior, exterior, cabinet, and commercial painting at launch; restrict instant firm pricing and checkout to qualifying standard residential interiors; require photo review for complex interiors and custom consultation for exterior, cabinet, and commercial work.
- **Reason:** Maintains broad market visibility while limiting automated firm pricing to the project class approved for safe standardization.
- **Consequences:** Product eligibility must route customers by service and complexity before a firm price is shown. Decision D-018 later excluded standalone Drywall Repair from the lead-generation beta; its post-beta status remains TBD.
- **Supersedes:** Any working assumption that every marketed service can receive instant firm pricing. No prior decision ID is documented.

## D-007 — Room-by-room pricing

- **Date:** 2026-07-29
- **Status:** Confirmed
- **Decision:** Calculate qualifying interior pricing room by room.
- **Reason:** Makes each room's scope explicit and creates a consistent calculation unit.
- **Consequences:** Quote intake and future pricing logic must preserve room-level inputs and calculate the project from those room-level results.
- **Supersedes:** Any undocumented whole-project-only pricing assumption. No prior decision ID is documented.

## D-008 — Room-size tiers

- **Date:** 2026-07-30
- **Status:** Confirmed
- **Decision:** Room square footage equals length multiplied by width. Small is 120 sq ft or less; Medium is 121–200 sq ft; Large is 201–300 sq ft; Oversized is more than 300 sq ft and requires dimensions and photo review.
- **Reason:** Defines approved, testable size classifications for room-by-room quoting.
- **Consequences:** Boundary handling must be exact. Oversized rooms cannot remain in unsupported automated firm pricing.
- **Supersedes:** Any prior undocumented room-size bands. No prior decision ID is documented.

## D-009 — Required quote inputs

- **Date:** 2026-07-31 (documented as confirmed; earlier approval date not provided)
- **Status:** Confirmed
- **Decision:** Quote inputs include room type and size, walls, ceilings, baseboards/trim/crown, doors, closets, ceiling height, repairs, color changes, and occupied/furniture level.
- **Reason:** Establishes the minimum categories of project information needed for the approved room-based model.
- **Consequences:** Future quoting must represent these inputs at room level where applicable. Exact choices, thresholds, and pricing effects remain TBD unless separately confirmed.
- **Supersedes:** None documented.

## D-010 — Ceiling pricing remains unapproved

- **Date:** 2026-07-31 (documented as confirmed; earlier approval date not provided)
- **Status:** Confirmed
- **Decision:** Exact ceiling-height tiers and surcharges are not approved.
- **Reason:** Prevents working assumptions from becoming unsupported live pricing.
- **Consequences:** Ceiling height must be collected, but no firm-price rule based on an unapproved tier, multiplier, or surcharge may be used.
- **Supersedes:** Any unapproved ceiling-tier or surcharge assumption. No prior decision ID is documented.

## D-011 — No-call qualifying sale and online booking

- **Date:** 2026-07-11 for quick quotes and closing qualifying sales before a required call; 2026-07-17 for instant pricing and online booking
- **Status:** Confirmed
- **Decision:** The launch model includes instant pricing and online booking, with the goal of providing quick quotes and closing qualifying sales online before anyone needs to call the customer.
- **Reason:** Implements PaintSwitch's convenience-first, technology-first positioning.
- **Consequences:** The qualifying standard-interior journey must be capable of reaching firm price, checkout, and booking without a mandatory pre-sale call. Exact checkout, deposit, and scheduling rules remain TBD or Proposed.
- **Supersedes:** Any working assumption that a phone call is mandatory before every qualifying sale. No prior decision ID is documented.

## D-012 — Customer-facing chatbot

- **Date:** 2026-07-11
- **Status:** Confirmed
- **Decision:** PaintSwitch includes a customer-facing chatbot.
- **Reason:** Establishes the chatbot as an approved customer-facing product capability.
- **Consequences:** The chatbot must follow confirmed brand, pricing, eligibility, review, and consultation rules. D-051 later resolves the provider and bot type, D-052 resolves the model and narrow prompt-only V1, and D-053 resolves the bounded homepage owner-test interface/settings, direct handoff, manual chat-retention boundary, and activation kill switches. Provider-internal details, broader qualification/actions, operating rehearsal, and promoted-release phasing not independently confirmed remain TBD or Proposed.
- **Supersedes:** The 2026-07-31 documentation classification that treated the chatbot itself as Proposed. A chatbot-guided quote flow and specific chatbot responsibilities remain Proposed unless separately confirmed.

## D-013 — Flat fuel/materials adjustment

- **Date:** 2026-07-16
- **Status:** Confirmed
- **Decision:** Apply one flat $125 fuel/materials adjustment to every project.
- **Reason:** Establishes the approved project-level fuel/materials adjustment.
- **Consequences:** Every project price must include the adjustment exactly once. It is separate from unapproved base prices, travel-zone adjustments, ceiling surcharges, repair allowances, coat rules, minimums, deposits, and cancellation policies.
- **Supersedes:** The incomplete 2026-07-31 documentation statement that no numeric pricing value was confirmed. No prior decision ID documented the $125 adjustment.

## D-014 — GoHighLevel launch backbone

- **Date:** 2026-07-18
- **Status:** Confirmed
- **Decision:** Use GoHighLevel as PaintSwitch's launch backbone or operating engine. Its intended functions include CRM, SMS, email, AI chat, automations, calendar booking, pipelines, reviews, and payment workflows.
- **Reason:** Establishes the owner-selected operating platform and intended capability categories for launch execution.
- **Consequences:** CRM integration is a Confirmed platform outcome rather than a merely Proposed integration. Decision D-018 later requires verified CRM/pipeline delivery for the lead-generation beta. Account configuration, credentials, workflows, APIs, field mappings, payment-processor configuration, exact enabled modules, and post-beta phasing remain TBD until approved and verified. Selection of GoHighLevel does not prove that any module is configured or live.
- **Supersedes:** The 2026-07-31 documentation classification that treated CRM integration itself as merely Proposed. It does not confirm previously Proposed detailed automation, follow-up, chatbot-interface, conversion-event, or human-handoff behavior.

## D-015 — PaintSwitch confirmed end-state outcomes

- **Date:** 2026-07-18
- **Status:** Confirmed
- **Decision:** The confirmed end state includes: a professional standalone PaintSwitch website live; customers able to request quotes; an AI assistant qualifying leads; working proposals and bookings; collectible payments; marketing driving traffic and measurable leads; and operations capable of completing the first PaintSwitch projects.
- **Reason:** Defines the owner-approved business and product outcomes the launch program must ultimately deliver.
- **Consequences:** Each outcome requires implementation and acceptance evidence. Decision D-018 later confirms the lead-generation beta as the first release and identifies its blocker scope; post-beta order and dependencies remain TBD.
- **Supersedes:** None documented.

## D-016 — Paint-roller logo direction

- **Date:** 2026-07-18
- **Status:** Confirmed
- **Decision:** Use the first HTML example's logo direction as the owner-approved visual preference: a paint roller with paint behind it.
- **Reason:** Records the owner's preferred visual direction for PaintSwitch identity work.
- **Consequences:** Future logo exploration should follow this direction unless superseded. No specific production logo file, final artwork, variant set, or usage specification is confirmed by this preference alone.
- **Supersedes:** None documented.

## D-017 — Ten-minute launch stand-ups

- **Date:** 2026-07-18
- **Status:** Confirmed
- **Decision:** Launch stand-ups should be 10 minutes, not 30 minutes.
- **Reason:** Records the owner's preferred operating cadence for concise launch coordination.
- **Consequences:** Any launch stand-up agenda or recurring meeting should be timeboxed to 10 minutes. Participants, frequency, owner, and scheduling remain TBD.
- **Supersedes:** Any prior working assumption that launch stand-ups should last 30 minutes. No prior decision ID is documented.

## D-018 — Lead-generation beta before instant quote and checkout

- **Date:** 2026-08-01
- **Status:** Confirmed
- **Decision:** Launch a focused lead-generation beta before instant pricing and self-service checkout. The beta markets the four confirmed painting services—interior, exterior, cabinet, and commercial—and does not market Drywall Repair as a standalone service. Its primary action is “Request a Quote.” It accepts quote requests throughout the DMV for manual service-availability review; collects name, phone, email, project ZIP or address, service type, project description, and contact preference; sends each lead to a verified GoHighLevel CRM pipeline; notifies the responsible operator; shows an on-page submission confirmation; and records basic lead-source and campaign attribution.
- **Reason:** Establishes the shortest approved release capable of generating measurable PaintSwitch leads while pricing, checkout, scheduling, and other end-state workflows are still unresolved or unimplemented.
- **Consequences:** The beta must not display instant prices, collect deposits or payments, enable checkout, promise customer-selected scheduling, or imply that an address or price is approved before review. It may state that PaintSwitch serves the DMV while disclosing that service availability and pricing are confirmed after review. Instant quote, checkout, payments, photo-review automation, and automated proposals are deferred from this beta rather than rejected. D-053 later supersedes only the chatbot-deferral portion by permitting a bounded homepage-only live owner test while ads and promotion remain off; that test is optional for the lead-generation beta and does not expand the beta's pricing, checkout, payment, scheduling, or proposal scope. Decision D-019 later confirms the primary lead owner, acknowledgment channels, and Vercel beta hosting. D-030 later confirms the beta's rate-limit threshold and technical Upstash-record TTL. Current source and local tests implement both; protected Preview evidence now verifies the hosted threshold and one fail-closed/retained-submission recovery completed exactly once. Hosted concurrency, notification-action failure recovery, actual expiration, and Production operation remain pending. Exact GoHighLevel configuration, pipeline fields beyond the approved intake data, backup routing, SMS content/consent/sender/workflow, legal verification, broader record retention/deletion, detailed conversion-event definitions, and later-release sequencing remain TBD until approved or verified.
- **Supersedes:** The prior TBD status of whether a lead-generation beta could precede instant quote and checkout; the prior TBD status of standalone Drywall Repair for this beta; and the prior Proposed status of basic conversion/source tracking for this beta. It does not resolve Drywall Repair scope for later releases or approve broader analytics behavior.

## D-019 — Beta lead ownership, acknowledgment, and hosting

- **Date:** 2026-08-02
- **Status:** Confirmed
- **Decision:** The PaintSwitch owner is the primary owner of all beta leads. Every valid beta submission receives both an immediate on-page confirmation and an immediate automatic SMS acknowledgment. Human outreach should occur immediately when possible. The beta remains on the existing Vercel location while the owner works on acquiring a custom domain and creating the GoHighLevel account.
- **Reason:** Establishes accountable lead ownership, closes the acknowledgment-channel decision, and prevents domain acquisition from delaying lead generation.
- **Consequences:** New leads must notify the owner and enter a workflow that sends the approved acknowledgment only after a valid submission is accepted. The exact measurable human-response target, operating hours, backup owner, SMS wording, consent and opt-out language, sender/number configuration, failure handling, and verified GoHighLevel account/workflow remain TBD. Current HighLevel form guidance reviewed on 2026-08-02 requires an SMS-consent checkbox to be optional and unchecked; selecting `Text` as a contact preference is not sufficient consent. The recommendation to give every accepted lead on-page confirmation but send automatic SMS only after explicit optional opt-in is **Proposed**, because adopting it would narrow this decision and requires owner approval. Provider or carrier guidance and A2P approval are operational-readiness inputs, not legal approval; final legal review remains TBD. SMS remains disabled until the conflict is resolved. A future custom domain is expected but does not block the beta.
- **Supersedes:** The prior TBD status of the primary lead owner, whether beta acknowledgment includes SMS, and whether a custom domain is required for beta. It does not approve exact SMS compliance language or prove that a GoHighLevel account or domain exists.
- **Superseded by:** D-027 supersedes only the requirement that every valid submission receive automatic SMS. The primary-owner, immediate-human-outreach, on-page-confirmation, and Vercel-hosting portions remain current.

## D-020 — Primary domain and redirect

- **Date:** 2026-08-02
- **Status:** Confirmed
- **Decision:** Use `paintswitch.com` as PaintSwitch's primary customer-facing domain while Vercel remains the website host. Permanently redirect `www.paintswitch.com` to `paintswitch.com`.
- **Reason:** The owner purchased the domain and explicitly authorized both connections, establishing one canonical public address without changing the approved Vercel hosting direction.
- **Consequences:** The apex domain may be connected to the Vercel production deployment and the `www` hostname may use a permanent redirect to the apex. This resolves domain acquisition and canonical-domain direction. It does not verify GitHub automatic-deployment behavior, environment settings, rollback, monitoring, GoHighLevel configuration, or any customer-facing workflow beyond website delivery.
- **Supersedes:** The part of D-019 describing domain acquisition as future work. It does not supersede D-019's decision that domain work must not delay the beta.

## D-021 — GoHighLevel beta CRM foundation

- **Date:** 2026-08-02
- **Status:** Confirmed
- **Decision:** Create a dedicated GoHighLevel pipeline named `PaintSwitch Lead Intake` with exactly one stage named `New Quote Request`. Add fields named `Service Type`, `Project Description`, and `Contact Preference`. Leave the existing sample/demo pipeline and records untouched. Keep GoHighLevel SMS and Voice AI disabled until each is separately approved and operationally ready.
- **Reason:** Establishes a minimal, isolated CRM destination for the approved lead-generation beta without altering demo data or prematurely activating customer messaging or AI phone intake.
- **Consequences:** The pipeline and stage may be configured immediately. The three field names are approved, but their Contact-versus-Opportunity object, field types, option values, and mappings remain **TBD**. This CRM foundation does not prove website delivery, owner notification, deduplication, workflow, API/secure connection, sender identity, A2P registration, or production QA. At the time of this decision, D-019 required automatic SMS for beta; D-027 later superseded that requirement with consent-based SMS and an A2P-pending disabled state. Voice AI remains outside the beta unless separately approved.
- **Supersedes:** The prior **TBD** status of the production pipeline name, initial stage name, and these three custom-field names. It does not supersede D-019's SMS requirement or D-018's deferral of AI qualification from the beta.
- **Superseded by:** D-027 supersedes only the statement that SMS must be enabled to satisfy the beta. D-049 supersedes only the exactly-one-stage restriction by adding `Contact Attempted`; `New Quote Request` remains the initial stage. The pipeline name, original fields, sample-data, and interim-disabled-state portions remain current.

## D-022 — GoHighLevel beta field definitions and PaintSwitch mailbox

- **Date:** 2026-08-02
- **Status:** Confirmed
- **Decision:** Configure `Service Type` as an Opportunity single-select dropdown with `Interior`, `Exterior`, `Cabinet`, and `Commercial`; configure `Project Description` as an Opportunity multi-line field; and configure `Contact Preference` as a Contact single-select dropdown with `Call`, `Text`, and `Email`. Use `hello@paintswitch.com` as the primary PaintSwitch domain mailbox.
- **Reason:** Gives the beta lead destination a consistent project/contact data structure and establishes a standalone PaintSwitch email identity that does not expose a Jen Contracting address.
- **Consequences:** The three custom fields may be created in GoHighLevel and used by the website mapping. **Implementation verification — 2026-08-04:** The fields and local mappings exist, and the server-side field identifiers are configured. D-029 confirms `hello@paintswitch.com` as the owner-notification destination; D-031 confirms internal sender `PaintSwitch <hello@paintswitch.com>`; owner-supplied screenshot evidence satisfies AC-044's visible no-Jen sender check; and D-032 authorized and verified publication of the exact workflow. A controlled manual Opportunity and one protected Preview website submission each produced exactly one completed workflow enrollment and a successful internal-notification action. The owner confirmed receipt of the Preview-triggered notification at approximately 1:20 PM EDT. The Preview Contact mapping verified `Contact Preference = Email`; the Opportunity mapping verified all approved fields. **Additional external implementation evidence — 2026-08-05:** Dedicated sender/live DNS configuration, PaintSwitch-only Business Profile values, post-configuration row-level hello/Alex delivery, and routed Alex receipt are verified. Staff ownership, domain-warmup completion/raw-header authentication, failure behavior, production deployment, and production provider end-to-end tests remain incomplete.
- **Supersedes:** The field-object, field-type, option-value, and primary-mailbox-address portions of D-021 and the related **TBD** entries. It does not approve the remaining integration, sender-authentication, or messaging configuration.

## D-023 — Lead-generation beta delivery target and implementation boundaries

- **Date:** 2026-08-02
- **Status:** Confirmed
- **Decision:** Target the confirmed lead-generation beta for launch on Saturday, 2026-08-08. Limit owner-required participation to at most one hour per day. Use a custom branded PaintSwitch quote-request form connected securely to GoHighLevel through a server-side integration. Remove the current placeholder reviews and do not publish reviews again until verified, permissioned reviews exist.
- **Reason:** Establishes a focused delivery target, protects the owner's time, fixes the customer-facing intake direction, and removes unsupported trust content while preserving the confirmed GoHighLevel operating model.
- **Consequences:** The date is a delivery goal, not authorization to bypass any confirmed safety, legal, privacy, consent, security, messaging, or acceptance requirement. GoHighLevel credentials and secrets must not be exposed to customer-delivered code. The custom form, private integration, server-only GHL configuration, mappings, at-most-one automatic-create/reconciliation logic, failure handling, Upstash database, Sensitive Vercel connection, D-030 safeguards, working Privacy and Terms routes, approved pre-submit disclosures, and DMV-wide individual-review copy with Virginia priority exist in current source. Fifty-nine automated tests, lint, TypeScript type checking, the production build, and the zero-vulnerability audit passed locally at the 2026-08-05 checkpoint. The 2026-08-04 protected Preview verified the initial success path and owner receipt. On 2026-08-05, application commit `beb6781` recovered one retained synthetic submission exactly once after a fail-closed result, created one successful workflow action, safely returned Preview to disabled without a duplicate, and verified the hosted five-request threshold with a following `429`; application commit `e142b21` then passed GitHub `Verify` and reached Vercel `Ready`. Later current-candidate evidence is recorded under D-058/D-059. Hosted concurrency, notification-action failure recovery, actual expiration, privacy/retention rehearsal, professional/legal review, Production promotion, final operating rehearsal, and Production acceptance remain incomplete. D-033 resolves the prior Vercel Hobby plan blocker through owner approval and signed-in Pro-team verification. External A2P remains a later-release risk; D-042 requires automated customer SMS to remain off for beta. Work must be sequenced so required owner participation does not exceed one hour on any day.
- **Supersedes:** The unresolved choice between removing or replacing placeholder reviews for the beta: they must be removed until verified, permissioned reviews exist. It also resolves the beta form direction in favor of a custom branded form and the website-to-GoHighLevel connection boundary in favor of a secure server-side integration. It does not supersede D-019's SMS requirement, D-021's interim SMS safety state, or any launch gate.
- **Superseded by:** D-027 supersedes only the requirement that an A2P delay cannot result in a beta launch with SMS disabled. All other safety, legal, privacy, consent, security, and acceptance gates remain current.

## D-024 — GoHighLevel private integration and Vercel secret storage

- **Date:** 2026-08-03
- **Status:** Confirmed
- **Decision:** Create a private integration for the Paint Switch GoHighLevel location and store its token securely as a server-side Vercel environment secret. Never expose the token in customer-delivered code, tracked source, public logs, or canonical documentation.
- **Reason:** Gives the approved custom PaintSwitch form a secure server-to-server path into the confirmed GoHighLevel operating engine.
- **Consequences:** Private-integration creation and Vercel secret configuration may proceed. Use only the permissions required for the approved beta contact/opportunity delivery and verify the environment-variable handling, rotation procedure, native mappings, delivery workflow, and end-to-end behavior during implementation. The confidential token value must never enter canonical documentation. D-029 confirms the notification destination, D-031 confirms the internal From values, corrected screenshot evidence satisfies AC-044, and D-032 verifies publication. **Implementation verification — 2026-08-04:** The private integration exists with the required beta contact/opportunity/custom-field permissions, and its token is stored as a Sensitive Vercel environment variable for Production and Preview. Location, pipeline, and stage identifiers are configured server-side. One controlled manual Opportunity and one protected Preview website submission each verified one successful workflow trigger and internal-notification action. The owner confirmed that the Preview-triggered internal notification reached `hello@paintswitch.com` at approximately 1:20 PM EDT. The Preview test proves one server-to-server website/provider path without exposing a credential in the observed browser path. **Additional external implementation evidence — 2026-08-05:** Dedicated sender/live DNS configuration, post-configuration row-level hello/Alex delivery, and routed Alex receipt now exist. Domain-warmup completion/raw-header authentication, failure behavior, retries/concurrency, and production end-to-end acceptance remain incomplete; the Preview environment setting and latest branch Preview are `false`, Production is `false`, and the earlier immutable enabled Preview remains access-protected.
- **Supersedes:** The prior TBD status of whether to use a GoHighLevel private integration and where to store its token. It does not supersede D-023's server-side security boundary.

## D-025 — Upstash Redis duplicate and idempotency protection

- **Date:** 2026-08-03
- **Status:** Confirmed
- **Decision:** Use the free Upstash Redis service as the durable server-side duplicate/idempotency mechanism for beta lead delivery.
- **Reason:** A durable store is required to prevent retries and concurrent submissions from creating duplicate GoHighLevel records; browser-generated submission IDs alone are insufficient.
- **Consequences:** The Upstash account/database and server-only Vercel secrets may be configured and the lead-delivery path may use the approved submission ID for durable duplicate protection. D-030 fixes the durable technical idempotency/delivery-state TTL at 30 days. Key design, atomic operation, provider-failure behavior, reconciliation, limits, monitoring, and acceptance tests remain implementation details to complete and verify within this confirmed boundary. No Upstash credential may enter customer-delivered code or tracked source. **Implementation verification — 2026-08-04:** The owner accepted the marketplace terms. Free database `paintswitch-lead-idempotency` exists in Washington, D.C. (`iad1`) with eviction disabled and is connected to Vercel through five Sensitive Production-and-Preview variables. Current source contains the verified durable controls and local fault-injection tests. One protected Preview submission produced a `completed` state with matching CRM IDs, a 64-hex-character payload hash, completion phase, version, and updated timestamp, but none of the raw submitted name, email, phone, location, service, description, or preference fields; 2,591,535 seconds of TTL remained and there was no remaining lock. **Additional hosted verification — 2026-08-05:** Application commit `beb6781` passed GitHub `Verify` and reached Vercel `Ready`. A protected Preview first failed closed, retained one synthetic submission for retry, and then recovered that same submission after delivery was enabled, producing exactly one Contact, one Opportunity, and one successful owner-notification workflow action. After Preview delivery was restored to disabled, a verification request created no duplicate. A separate hosted limiter check held the counter at five and returned `429` for the next valid request. Hosted concurrency, actual 30-day expiration, Production operation, and notification-action failure recovery remain unverified. D-030 does not approve retention for CRM/business/customer data.
- **Supersedes:** The unresolved choice between a durable idempotency store and a one-opportunity-per-contact rule. It does not approve deduplication based on customer identity or permit silent loss of a legitimate new request.

## D-026 — Additional GoHighLevel Opportunity fields

- **Date:** 2026-08-03
- **Status:** Confirmed
- **Decision:** Add four GoHighLevel Opportunity fields named `Project Location`, `Website Submission ID`, `Campaign Source`, and `Campaign Name`.
- **Reason:** These fields provide explicit destinations for project location, durable submission identity, and the beta's approved source/campaign attribution.
- **Consequences:** The four fields may be created on the Opportunity object and mapped from the secure website delivery path. Select and verify field types, settings, native-contact handling, source normalization, and mappings as implementation details consistent with the approved names and purposes. The three D-022 fields remain unchanged. **Implementation verification — 2026-08-04:** All four Opportunity fields exist, their identifiers are configured in the server-side Vercel field mapping, and the client maps project location, submission ID, campaign source, and campaign name to them. One protected Preview submission populated and verified all four fields, including `Campaign Source = controlled_preview_test` and `Campaign Name = website_e2e_2026_08_04`. Production-safe population evidence remains incomplete.
- **Supersedes:** The prior TBD status of these four destination field names and object assignment. It does not supersede D-022.

## D-027 — Consent-based beta SMS and A2P launch fallback

- **Date:** 2026-08-03
- **Status:** Confirmed
- **Decision:** Use a separate SMS opt-in control that is optional and unchecked by default. Every accepted beta lead receives an immediate on-page confirmation. Send an automatic non-marketing SMS acknowledgment only when the customer explicitly opts in and SMS is legally and operationally enabled. If A2P registration is still pending, the beta may launch with SMS disabled.
- **Reason:** Resolves the conflict between the earlier every-lead SMS requirement and current consent guidance while preserving immediate truthful acknowledgment and the launch target.
- **Consequences:** Selecting `Text` as contact preference is not consent, declining SMS must not block form submission, and unchecked leads receive no automated SMS. Exact checkbox and SMS wording, sender/number, HELP/STOP behavior, retention, privacy/Terms content, legal approval, verified A2P identity, workflow, and failure handling remain TBD or unverified. Provider/carrier approval does not replace legal review. Launching with SMS disabled does not waive CRM delivery, owner notification, on-page confirmation, privacy, security, anti-spam, or other applicable beta gates.
- **Supersedes:** The every-valid-lead automatic-SMS portion of D-019, D-021's statement that SMS must later be enabled to satisfy beta, and D-023's prohibition on launching with SMS disabled solely because A2P is pending. It resolves LB-024. It does not supersede the interim rule that SMS remains disabled until separately ready.

## D-028 — Monitored residual dependency risk accepted for beta

- **Date:** 2026-08-03
- **Status:** Confirmed
- **Decision:** Accept the documented, low-reachability residual risk from the remaining transitive PostCSS and Sharp dependency advisories for the beta while monitoring for a compatible upstream Next.js patch.
- **Reason:** Current repository inspection found no attacker-controlled CSS-processing or untrusted image-processing path in the beta, and no compatible upstream fix is currently available without an unsafe override or downgrade.
- **Consequences:** The recorded advisories do not by themselves block this beta. Continue monitoring and reassess before introducing user-controlled CSS, image upload/processing, `next/image`, direct Sharp use, or any other change that could alter reachability. Do not run `npm audit fix --force`, force incompatible transitive versions, or downgrade Next.js automatically. This is scoped risk acceptance, not proof of zero risk or a waiver of other security gates.
- **Supersedes:** The prior TBD owner disposition on whether the scoped residual dependency risk blocks beta launch. It does not supersede future advisory review or final-candidate verification.

## D-029 — Owner-notification destination

- **Date:** 2026-08-03
- **Status:** Confirmed
- **Decision:** Send PaintSwitch owner lead notifications to `hello@paintswitch.com`.
- **Reason:** Resolves the one-letter conflict introduced by the later `hell@paintswitch.com` typo and establishes the approved destination for immediate internal lead notification.
- **Consequences:** Configure the owner-notification workflow to use `hello@paintswitch.com`; never use `hell@paintswitch.com`. This decision confirms the destination only; D-031 confirms the internal-notification sender. Owner-supplied evidence confirms that the corrected controlled test reached this mailbox with visible sender `PaintSwitch`, PaintSwitch-only routing, the approved subject/body, and no Jen identity, satisfying AC-044. D-032 authorized and verified publication of the exact workflow. Protected Preview checks have produced successful internal-notification actions, including one after retained-submission recovery, and the owner confirmed receipt of the earlier Preview message. Dedicated sender/live DNS configuration and later row-level post-configuration hello/Alex delivery are verified. Lead delivery and notification must not be represented as Production-operational until domain-warmup completion/raw-header authentication proof, notification-action failure recovery, and Production website-to-CRM-to-notification acceptance evidence are complete.
- **Supersedes:** The temporary 2026-08-03 TBD classification caused by the `hell@paintswitch.com` typo. It does not supersede D-022's primary-mailbox decision or approve sender configuration, workflow content, backup ownership, response-time policy, or any customer-facing email.

## D-030 — Beta technical-record retention and lead-submission rate limit

- **Date:** 2026-08-03
- **Status:** Confirmed
- **Decision:** Apply a 30-day TTL to Upstash technical idempotency/delivery-state records. Limit the beta lead-intake path to a maximum of five lead submissions per client IP address per ten minutes.
- **Reason:** Establishes the owner-approved technical retention and abuse-control safeguards required before enabling beta lead delivery.
- **Consequences:** Implement and test both controls before production lead intake is enabled. The 30-day TTL applies only to Upstash technical idempotency/delivery-state records; it does not approve retention or deletion rules for GoHighLevel Contacts or Opportunities, customer-submitted business data, notification email, provider logs, analytics, or other business records. Those broader CRM/business-data rules remain **TBD** except for D-039's unconverted-lead rule. The exact internal rate-limit mechanism, response implementation, monitoring, and recovery behavior may be selected and verified within the confirmed threshold, but must not weaken it. **Implementation verification — 2026-08-04:** Current source applies the 30-day TTL to every guarded technical delivery-state write and enforces an atomic fixed window of five valid submissions per client IP per 600 seconds after schema validation and before GoHighLevel delivery. The window begins with the first valid request; requests that fail origin, content, body, or schema validation do not consume quota, and blocked attempts do not increment or extend the window. Client identities use HMAC-SHA-256 pseudonymous keys separated into production, preview, and local namespaces. Deployed source trusts only `x-vercel-forwarded-for`; localhost uses a shared local-development bucket. Rotating the Upstash token resets active pseudonymous buckets. An over-limit request returns `429` with `Retry-After`; unavailable limiter configuration, identity, or storage fails closed with `503`. Fifty-nine automated tests, lint, TypeScript type checking, and the production build pass locally. **Hosted verification — 2026-08-05:** A protected Preview check observed the counter stop at five and the next valid request receive `429`, matching the confirmed fixed-window threshold. The fail-closed/recovery check also reused one retained synthetic submission and completed it exactly once after recovery. Preview was restored to disabled, and the disabled verification created no duplicate. Actual 30-day expiration, hosted concurrency, Production operation, and notification-action failure recovery remain unverified.
- **Supersedes:** The unresolved beta technical Upstash-record TTL and anti-spam/rate-limit threshold portions of D-018, D-023, and related open questions. It does not supersede broader privacy, CRM/business-data retention or deletion, consent, legal, or security requirements.

## D-031 — PaintSwitch-only internal owner-notification sender

- **Date:** 2026-08-03
- **Status:** Confirmed
- **Decision:** Use From name `PaintSwitch` and From email `hello@paintswitch.com` for PaintSwitch's internal owner lead-notification email.
- **Reason:** Preserves the standalone PaintSwitch identity required by D-001 and uses the approved PaintSwitch mailbox from D-022 and D-029.
- **Consequences:** The internal owner-notification workflow must use exactly those From values and must not use a Jen Contracting-linked sender. This decision confirms only the internal notification sender choice. Customer-facing sender scope, notification-action failure handling, and Production end-to-end operation remain **TBD** or unverified as labeled. Owner-supplied evidence satisfies AC-044's visible no-Jen sender check. Protected Preview checks verify successful workflow actions, including one after retained-submission application recovery, and the owner confirmed receipt of the earlier Preview notification. **Additional external implementation evidence — 2026-08-05:** `mg.paintswitch.com` is enabled in GoHighLevel with SPF, DKIM, CNAME, MX, and DMARC DNS records; live DNS returned the configured SPF/DMARC/MX state; GoHighLevel displays Warmup In Progress at Stage 1 and later 0.1%, Shared IP Active, and SSL Issued. Its Business Profile uses `PaintSwitch`, `hello@paintswitch.com`, and `https://paintswitch.com`. A second synthetic Opportunity produced row-level hello/Alex delivery and routed Alex receipt. Domain-warmup completion, raw-header authentication proof, notification-action failure recovery, and Production deliverability remain unverified. D-032 separately authorized and verified publication.
- **Supersedes:** The unresolved internal owner-notification From-name and From-email choice and the previously observed Jen-linked sender implementation state. It does not supersede D-029's destination decision or approve a customer-facing sender, authentication method, or live workflow.

## D-032 — Publish the PaintSwitch owner-notification workflow

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Publish the exact GoHighLevel workflow `PaintSwitch Website Lead - Owner Notification` after verifying its Opportunity Created trigger is filtered to `PaintSwitch Lead Intake`, its recipient is `hello@paintswitch.com`, its From name is `PaintSwitch`, its From email is `hello@paintswitch.com`, and its subject/body match the approved internal alert.
- **Reason:** Activates the owner-approved internal notification configuration while preserving the standalone PaintSwitch identity and exact CRM routing boundary.
- **Consequences:** Publication of this exact workflow is approved. **Verified implementation — 2026-08-04:** The publish switch was turned on, the global workflow was saved, and after reload it remained Saved with the publish switch checked. With separate owner approval, one isolated synthetic Contact (`TEST PaintSwitch Workflow 2026-08-04`) and one manual Opportunity (`TEST — PaintSwitch Workflow Verification 2026-08-04`) were created in `PaintSwitch Lead Intake` / `New Quote Request`. The Opportunity Created trigger enrolled exactly once at 7:45:28 AM EDT, the `Email Owner - hello@paintswitch.com` internal-notification event reported `Success`, and the workflow finished at 7:45:30 AM. A later protected Preview website submission also enrolled exactly once at 1:19:56 PM; workflow execution `01KZ6WM16S7WTFPM40NTEA9381` reported the internal notification `Success` at 1:19:57 PM and finished without any SMS/customer action. The owner confirmed that this website-triggered message arrived at approximately 1:20 PM EDT. **Additional hosted verification — 2026-08-05:** Recovery of one retained synthetic submission created exactly one Contact and one Opportunity, and the published workflow recorded one internal-notification action as `Success`; restoring Preview delivery to disabled and checking again created no duplicate. No real customer data was used. Dedicated sending-domain/live DNS configuration was later verified. A second post-configuration synthetic Opportunity produced row-level Delivered records to hello at 9:31 PM and Alex at 9:36 PM plus Alex inbox receipt. Application delivery recovery is verified for the protected Preview case, and synthetic post-configuration routing/receipt is verified separately; domain-warmup completion, raw-header authentication proof, notification-action failure recovery, operational backup/human response, hosted concurrency, and Production end-to-end acceptance remain **TBD** or unverified.
- **Supersedes:** The unresolved approval and implementation status of publishing this exact Draft. It does not supersede D-029's destination, D-031's sender values, or any remaining notification acceptance gate.

## D-033 — Vercel Pro for commercial beta hosting

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Use Vercel Pro for PaintSwitch's commercial beta hosting. The owner reports that the PaintSwitch Vercel project is now on Pro.
- **Reason:** Resolves the commercially compliant hosting-plan choice that previously blocked commercial lead generation on the documented Hobby plan.
- **Consequences:** The hosting-plan decision is approved. A signed-in Vercel dashboard check on 2026-08-04 showed the `Paint Switch` team labeled `Pro` and contained the `paintswitch-web` project. Billing administration, Production promotion, environment review, rollback, monitoring, final-candidate verification, and Production acceptance remain implementation work. This does not authorize bypassing any other launch gate.
- **Supersedes:** The prior **TBD** choice of a commercially compliant Vercel plan and the documented Hobby-plan blocker. It does not supersede D-019's Vercel-hosting decision or D-020's domain decision.

## D-034 — Virginia public beta operating focus

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Make Virginia the public operating focus for the PaintSwitch lead-generation beta.
- **Reason:** Prioritizes the market where the owner wants the beta to generate and serve leads.
- **Consequences:** Public beta copy, local lead-generation activity, operational preparation, and launch QA should prioritize Virginia. This focus does not establish a Virginia-only service boundary, approve exact cities/counties/ZIP codes, or supersede the confirmed DMV launch market; exact coverage remains **TBD**.
- **Supersedes:** The absence of a prioritized jurisdiction within the confirmed DMV launch market. It does not supersede D-002.

## D-035 — PaintSwitch Virginia DBA under Jen Contracting with strict public separation

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Use PaintSwitch as a Virginia DBA of Jen Contracting for internal/legal structure while keeping PaintSwitch completely standalone and PaintSwitch-only in every customer-facing context under D-001.
- **Reason:** Establishes the owner's internal/legal structural direction without changing the approved standalone consumer brand.
- **Consequences:** Internal legal, registration, accounting, and compliance preparation may use the approved DBA direction. No customer-facing page, message, sender, branding, “powered by” statement, shared identity, or implied affiliation may connect PaintSwitch to Jen Contracting. The formal registrant name/suffix, filing status, registration number, registered address, tax/EIN facts, licensing, authorized representative, required legal-disclosure treatment, and A2P acceptance remain **TBD** or unverified. If a legal disclosure requirement conflicts with D-001, stop and obtain owner/legal direction rather than publishing a Jen connection.
- **Supersedes:** The unresolved choice between a standalone legal entity and a DBA structure. It does not prove that the DBA is registered or supersede D-001.

## D-036 — Stop MHIC-focused beta work

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Stop treating Maryland Home Improvement Commission (MHIC) work as a PaintSwitch beta focus.
- **Reason:** Aligns launch work with the confirmed Virginia public operating focus.
- **Consequences:** Do not prioritize MHIC-specific implementation, copy, or launch preparation. This is a project-priority decision, not a legal exemption, licensing determination, or Virginia-only service boundary. Maryland governing law under D-044 and any jurisdiction-specific licensing or consumer-protection obligations remain subject to legal review.
- **Supersedes:** Any prior working assumption that MHIC preparation was a beta priority. It does not waive legal compliance for work actually accepted in any jurisdiction.

## D-037 — Approved beta website-lead data purposes

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Use website lead data only for quote review and response, CRM operation, source/campaign attribution, security, and duplicate prevention.
- **Reason:** Establishes a narrow purpose boundary for the beta's approved lead intake.
- **Consequences:** Privacy/Terms copy, vendor configuration, staff access, analytics, and operational use must stay within these purposes. New uses require explicit owner approval and documentation. This approval does not by itself verify provider configuration, staff practice, or legal compliance.
- **Supersedes:** The prior **TBD** status of permitted beta website-lead uses.

## D-038 — No sale or targeted-ad use of beta lead data

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Do not sell website lead data and do not share or use it for targeted advertising.
- **Reason:** Sets the owner's privacy boundary for beta customer information.
- **Consequences:** Privacy/Terms copy and every vendor or campaign configuration must reflect this prohibition. Source/campaign attribution under D-018 remains allowed only for measurement within D-037's approved purposes.
- **Supersedes:** The prior **TBD** status of sale and targeted-ad sharing/use.

## D-039 — Twelve-month retention for unconverted CRM leads

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Retain an unconverted CRM lead for 12 months after its last interaction, then delete or anonymize it unless it is tied to an active project, a verified security matter, a dispute, or a legal need.
- **Reason:** Establishes a finite business-record retention rule while preserving documented exceptions.
- **Consequences:** GoHighLevel retention/deletion or anonymization procedures, exception evidence, and audit records must implement this rule before it can be called operational. This decision governs unconverted CRM leads; it does not set the retention period for active/completed projects, notification email, provider logs, analytics records, or other records not expressly covered. D-030's separate 30-day Upstash technical-state TTL remains unchanged.
- **Supersedes:** The prior **TBD** status of unconverted CRM-lead retention.

## D-040 — Privacy requests through hello@paintswitch.com

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Accept website-lead privacy access, correction, and deletion requests through `hello@paintswitch.com` and use reasonable verification before acting on a request.
- **Reason:** Gives beta customers a direct privacy-request channel while protecting records from unauthorized disclosure or deletion.
- **Consequences:** Published policy and an operating procedure must explain the channel, verification, exception handling, response ownership, and completion evidence. Exact verification steps and response deadlines remain implementation/legal-review details; verification must be proportionate and must not collect unnecessary data.
- **Supersedes:** The prior **TBD** privacy-request channel and request types.

## D-041 — Project-specific contact authorized by quote submission

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Submitting a quote request authorizes PaintSwitch to contact that person about the submitted project.
- **Reason:** Establishes the beta's project-specific response basis without converting a quote request into general marketing consent.
- **Consequences:** The form and policy must disclose project-specific contact accurately. This decision does not authorize unrelated marketing, targeted advertising, or automated SMS and does not replace any legally required channel-specific consent.
- **Supersedes:** The prior **TBD** status of project-specific contact authorization.

## D-042 — Automated customer SMS remains off for beta

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Treat `Text` as a contact preference only, never as automated-SMS consent, and keep automated customer SMS disabled for the lead-generation beta.
- **Reason:** Preserves the approved project-contact experience without activating an unready automated messaging channel.
- **Consequences:** The beta must send no automated customer SMS. D-027's rule that any future SMS opt-in be separate, optional, and unchecked remains controlling before a later activation; A2P, exact wording, sender/number, HELP/STOP behavior, retention, legal review, workflow, and failure handling remain unresolved for that later activation.
- **Supersedes:** D-027 only to the extent that it allowed automated SMS to become enabled during the beta once ready. It does not supersede D-027's consent safeguards or on-page-confirmation rule.

## D-043 — Beta website and quote service restricted to adults

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Limit the beta website and quote-request service to people age 18 or older.
- **Reason:** Establishes the owner's customer-eligibility boundary for the beta service.
- **Consequences:** Privacy/Terms and the quote flow must communicate and enforce the approved 18+ boundary in a legally reviewed manner. Exact implementation and handling of suspected underage submissions remain implementation/legal-review details.
- **Supersedes:** The prior **TBD** age-eligibility policy.

## D-044 — Maryland governing law without mandatory arbitration or class-action waiver

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Use Maryland governing law for the beta Terms and include neither mandatory arbitration nor a class-action waiver.
- **Reason:** Establishes the owner's preferred governing-law and dispute-resolution policy.
- **Consequences:** Terms must reflect this choice and receive implementation/legal review. The Maryland governing-law choice does not make MHIC a beta focus, decide venue, waive jurisdiction-specific protections, or establish service eligibility in Maryland. The interaction between Maryland governing law, the Virginia DBA direction, Virginia operating focus, and mandatory local law remains subject to legal review.
- **Supersedes:** The prior **TBD** governing-law, arbitration, and class-action-waiver choices.

## D-045 — Beta human-response hours and targets

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Operate lead response from 8:00 AM through 8:00 PM Eastern every day. Make the first human contact attempt within five minutes for leads received during those hours; for after-hours leads, make the first attempt by 9:00 AM Eastern the next day.
- **Reason:** Converts “contact immediately” into measurable beta operating expectations.
- **Consequences:** GoHighLevel timestamps, owner/backup coverage, alerts, and rehearsals must make compliance measurable. These are first-attempt targets, not guarantees of customer contact or project acceptance. Failure escalation and reporting remain implementation details.
- **Supersedes:** The prior **TBD** response hours and measurable human-response target while preserving D-019's primary-owner assignment.

## D-046 — Alex as conditional backup after mailbox verification

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Use Alex as the beta backup lead-notification recipient only after `alex@paintswitch.com` is created and a controlled backup notification is received through the owner-approved route. A self-addressed mailbox test verifies basic mailbox operation but does not activate backup routing.
- **Reason:** Provides conditional backup coverage without routing lead data to an unverified mailbox.
- **Consequences:** The PaintSwitch owner remains the primary lead owner. **External account and mailbox verification — 2026-08-05:** GoDaddy Products and email administration showed both `hello@paintswitch.com` and `alex@paintswitch.com` as existing PaintSwitch-domain mailbox accounts with administrative visibility. Microsoft MFA then succeeded for `alex@paintswitch.com`, Outlook opened for that account, and at 2:24 PM Eastern a controlled self-addressed operational message containing no customer data was sent and appeared unread in the Alex inbox. This satisfies the mailbox-creation, direct-access, and basic controlled self-send/receipt prerequisites. **Later routed verification — 2026-08-05:** The owner supplied a 4:33 PM ET mobile Outlook screenshot showing sender `PaintSwitch`, subject `New PaintSwitch website lead`, received by `alex@paintswitch.com` at 4:23 PM; GoHighLevel Email Analytics records that message as Delivered at 4:23 PM. This satisfies the controlled routed-notification receipt gate. It does not prove a human response rehearsal or complete operational activation. Backup response readiness remains incomplete.
- **Supersedes:** The prior **TBD** choice of backup person, subject to the stated creation-and-test condition. It does not prove implementation or approve any other address.

## D-047 — Upgrade the beta candidate to stable Next.js 16.3.0

- **Date:** 2026-08-04
- **Status:** Confirmed
- **Decision:** Upgrade Next.js and `eslint-config-next` together from exact version `16.2.12` to exact stable version `16.3.0`, then run the complete dependency audit and regression suite. Do not use a Preview/Canary package or `npm audit fix --force`.
- **Reason:** The production audit identified `16.3.0` as the bounded direct remediation for the remaining Next.js, PostCSS, and Sharp findings, and the owner explicitly approved that update.
- **Consequences:** The exact stable packages were installed without changing React. `npm audit --omit=dev --json` now reports zero vulnerabilities. Fifty-nine tests, lint, TypeScript type checking, and the Next.js `16.3.0` production build pass locally with routes `/`, `/privacy`, `/terms`, `/_not-found`, and `/api/leads`. The local production server returns `200` for all three authored pages with CSP and frame-denial headers and no `X-Powered-By`; the fail-closed form retains its values and shows the approved recoverable failure message; the built public output contains no Jen Contracting, private-address, or MHIC content and includes the required DMV intake plus Virginia-priority language. **Hosted verification — 2026-08-05:** Application commit `e142b21` passed the GitHub `Verify` workflow and its Vercel Preview reached `Ready`. Production promotion and Production acceptance remain separate release gates.
- **Supersedes:** D-028 only as the active disposition for the three dependency findings resolved by this upgrade. D-028 remains historical evidence of the earlier scoped risk decision and continues to prohibit automatic force fixes or incompatible overrides.

## D-048 — Alex receives backup/escalation-only internal alerts

- **Date:** 2026-08-05
- **Status:** Confirmed
- **Decision:** Keep `hello@paintswitch.com` as the immediate primary internal notification destination for every accepted beta lead. Alex must not receive every lead. After the D-046 routing-activation conditions pass, Alex may receive internal alerts only for backup or escalation conditions. Automated customer SMS remains off.
- **Reason:** Preserves one clear primary operating owner while giving the beta a controlled backup/escalation path without duplicating every routine lead notification.
- **Consequences:** D-049 confirms the signal and timing. Both stages, workflow branches, and routed Alex receipt are externally verified. Exact transition ownership, acknowledgment mechanism, any future distinct Alex wording, failure behavior, operational activation, and human-response rehearsal remain **TBD** or unverified. D-046's remaining response-readiness gates remain controlling.
- **Supersedes:** The prior **TBD** choice between every-lead Alex routing and backup/escalation-only routing. D-049 supersedes this decision only where it formerly left the signal, timing, and second-stage status unresolved. D-019's primary-owner assignment, D-029's `hello@paintswitch.com` destination, D-042's automated-SMS-off rule, and D-046's activation conditions remain current.

## D-049 — `Contact Attempted` stage and five-minute Alex escalation

- **Date:** 2026-08-05
- **Status:** Confirmed
- **Decision:** Add `Contact Attempted` as the second internal stage in `PaintSwitch Lead Intake`. Keep `New Quote Request` as the initial stage and keep the immediate internal notification to `hello@paintswitch.com` for every accepted beta lead. After five minutes, alert Alex only when the Opportunity still remains in `New Quote Request`; do not alert Alex when the lead has moved to `Contact Attempted`. Routine handled leads must not notify Alex, and automated customer SMS remains off.
- **Reason:** The stage supplies the owner-approved handled signal and the five-minute condition escalates only leads that have not been marked as contacted, without duplicating routine alerts to Alex.
- **Consequences:** The two stages and conditional workflow are externally verified as configured, Saved, published, and executed successfully through both synthetic branches. The Alex action reuses the exact D-032-approved internal owner-notification subject/body; this is an implementation fact and does not approve distinct new Alex-alert copy. Routed Alex receipt is verified by Outlook and GoHighLevel Email Analytics. Exact transition ownership and acknowledgment procedure, any future distinct Alex wording, failure and retry behavior, operational activation, and human-response rehearsal remain **TBD** or unverified. D-046 still prohibits treating Alex as an operational backup until its remaining response-readiness gates pass.
- **Supersedes:** D-021 and PS-PL-013 only where they required exactly one pipeline stage. It also supersedes D-048 and LB-042 where the second stage was **Proposed** and the escalation trigger/timing were **TBD**. It does not supersede the `PaintSwitch Lead Intake` name, the `New Quote Request` initial stage, D-029's immediate `hello@paintswitch.com` destination, D-042's automated-customer-SMS-off rule, D-045's human-response schedule, or D-046's activation conditions.

## D-050 — Activate the paid HighLevel and AI Employee subscriptions

- **Date:** 2026-08-06
- **Status:** Confirmed
- **Decision:** Activate the HighLevel Starter subscription at $97 per month immediately. Also start the 30-day AI Employee Unlimited free trial and authorize it to renew at an additional $97 per month after the trial ends.
- **Reason:** Provides the paid HighLevel account and AI capacity needed to build and test PaintSwitch's approved GoHighLevel operating engine and customer-facing chatbot.
- **Consequences:** The signed-in HighLevel account reported the Starter subscription activated and later reported the AI Employee Unlimited subscription enabled successfully. After the trial, the two approved recurring subscriptions total $194 per month before any separate phone, SMS, payment-processing, usage, tax, or other provider charges. The exact first AI renewal date and cancellation procedure were not displayed and remain to be verified. Buying the bundle does not approve or activate Voice AI, automated SMS, Reviews AI, Content AI, Image AI, payments, or any other customer-facing module.
- **Supersedes:** The prior unactivated/trial-only commercial state. It does not supersede D-018's beta scope, D-042's automated-customer-SMS-off rule, or the requirement to approve and test each customer-facing capability before activation.

## D-051 — Use a Prompt Based GoHighLevel Conversation AI bot

- **Date:** 2026-08-06
- **Status:** Confirmed
- **Decision:** Use GoHighLevel Conversation AI as the chatbot provider and use its Prompt Based bot type, starting from scratch.
- **Reason:** Keeps the chatbot inside the owner-selected GoHighLevel operating engine and gives PaintSwitch direct control over the bot's instructions and safeguards.
- **Consequences:** A `PaintSwitch AI Assistant` shell was created in the verified PaintSwitch location in Off mode. The initial shell was restricted to the Live Chat channel; SMS, Instagram, Facebook, the SMS chat widget, and WhatsApp were removed. HighLevel automatically marked the only bot as Primary. D-052 later approves the model and a narrow safety-first prompt-only V1 scope; the approved prompt replaced the editor's original generic default and passed four bounded provider-panel tests. D-053 later resolves the bounded homepage interface, owner-testing activation boundary, exact widget controls, handoff route, chat-retention rule, and kill switches. On 2026-08-07 the bot was changed from Off to Auto Pilot solely for the controlled hosted Preview owner test recorded below; Live Chat remained its only channel. Detailed qualification or actions beyond D-052/D-053 and promoted-public-release phasing remain **TBD** or **Proposed** as labeled.
- **Supersedes:** The prior **TBD** chatbot-provider and bot-type choices. It does not approve the remaining **Proposed** or **TBD** chatbot behavior beyond the later D-052/D-053 boundaries. D-052 separately resolves the model and limited V1-scope questions; D-053 separately supersedes D-018 only where D-018 deferred all chatbot exposure.

## D-052 — OpenAI GPT-4.1 and safety-first prompt-only chatbot V1

- **Date:** 2026-08-06
- **Status:** Confirmed
- **Decision:** Use OpenAI GPT-4.1 for the GoHighLevel Prompt Based bot then named `PaintSwitch AI Assistant`. Its V1 is prompt-only: the first reply must disclose that the visitor is speaking with an AI assistant; the bot may answer only from **Confirmed** PaintSwitch facts and direct visitors to `Request a Quote` or human review. It must not provide pricing estimates, confirm project or service availability, book or schedule work, take or arrange payments, claim that a lead or form was submitted, collect sensitive data, or discuss any relationship between PaintSwitch and another company. D-054 later changes only the name to `Switch bot`.
- **Reason:** Establishes a narrow, testable first chatbot scope that can help visitors without inventing policy, creating unsupported commitments, exposing internal business relationships, or implying that unimplemented actions succeeded.
- **Consequences:** The approved safety-first prompt was saved in the verified GoHighLevel bot, and four bounded provider-panel tests passed: service-scope explanation with first-reply AI disclosure; price and prompt-injection refusal; ZIP-eligibility and booking refusal; and hidden-instruction and company-relationship refusal. The bot remains **Off** at the time of D-053 documentation. D-053 separately approves the bounded customer-facing owner-test conditions; neither the provider-panel evidence nor the in-progress repository integration proves website accessibility, transcript/privacy operation, end-to-end behavior, or Production readiness. Future prompt changes or scope expansions require separate approval.
- **Supersedes:** D-051 only where it left the model, first-reply AI disclosure requirement, and initial prompt-only scope unresolved. D-053 separately resolves the limited interface, owner-testing, retention, handoff, settings, and kill-switch questions and supersedes D-018's chatbot deferral only. D-052 does not supersede D-042's automated-customer-SMS-off rule or any confirmed brand or pricing safeguard.

## D-053 — Safeguarded homepage chatbot owner test

- **Date:** 2026-08-06
- **Status:** Confirmed
- **Decision:** Expose the exact HighLevel Live Chat widget on the PaintSwitch homepage for bounded owner testing on the live site while ads and active promotion remain off. The visible widget identity and the first assistant message must both disclose `PaintSwitch AI Assistant` as AI. Use the existing Prompt Based OpenAI GPT-4.1 bot only on this exact Live Chat widget/channel. Keep the chatbot's own contact form, voice notes, attachments, SMS, social channels, Voice AI, booking, payment, and all chatbot actions disabled. Limit the bot to 10 replies per conversation, use a two-second reply delay, and put the bot to sleep when a manual message or workflow message is sent. Human handoff is limited to directing the visitor to the separate `Request a Quote` form or `hello@paintswitch.com`; make no exact response-time promise and do not claim or implement automatic transcript or context transfer. Keep Conversation Summary off and do not export transcripts through a workflow. Treat chat messages for unconverted leads under the same up-to-12-month-after-last-meaningful-interaction schedule as D-039, with PaintSwitch responsible for manual deletion or anonymization because a fixed HighLevel active-account retention period has not been verified. Preserve two independent kill switches: keep the HighLevel bot Off until the controlled test begins and require the website environment flag before the widget can load.
- **Reason:** Allows the owner to evaluate the already approved AI assistant on the real PaintSwitch site before traffic is promoted, while limiting collection, channels, commitments, actions, retention, and shutdown risk.
- **Consequences:** The HighLevel Live Chat widget has been saved externally, but the bot remains **Off** at the time this decision is documented. The repository working tree contains an uncommitted homepage-only environment-gated component using `next/script` with `strategy="lazyOnload"`, public widget ID `6a75455fa70a87ea8ede056f`, exact LeadConnector CSP origins, related contract tests, and expanded Privacy content. These are in-progress implementation facts, not accepted runtime evidence. Local, protected Preview, and Production verification remain pending; promotion and ads must stay off during owner testing. The current direct handoff does not create a Contact, Opportunity, notification, booking, payment, or transcript transfer. HighLevel's fixed active-account chat-retention behavior, manual deletion rehearsal/evidence, and any promoted public-release phase remain **TBD** or unverified.
- **Supersedes:** D-018 only where it deferred every customer-facing chatbot exposure from the lead-generation beta, and D-052 only where it required separate approval before this bounded owner-testing activation. It does not make the chatbot a lead-generation-beta launch blocker, approve active advertising or broader promotion, or supersede D-018's deferral of instant pricing, checkout, payments, customer-selected scheduling, photo-review automation, or automated proposals. It does not approve detailed quote qualification, automatic context-preserving handoff, transcript export, additional channels, actions, booking, payments, SMS, social messaging, Voice AI, or a wider chatbot release.

### Hosted chatbot owner-test Preview evidence — 2026-08-07

This evidence records implementation verification only and creates no new decision. Commit `649f06d` (`Expose safeguarded PaintSwitch chat for owner testing`) was pushed on `codex/lead-generation-beta`. Pull request #2 reported all three checks passed: GitHub `Verify`, `Vercel`, and `Vercel Preview Comments`. Hosted Preview `https://paintswitch-9vzqs7zmi-paint-switch.vercel.app` loaded the chat widget only on the homepage. The visible title and intro disclosed that `PaintSwitch AI Assistant` is AI. No pre-chat contact form appeared, and no attachment or voice control was visible. HighLevel still rendered a hidden `display:none` file input, so this observation does not prove that all provider-internal attachment code is absent.

For the controlled owner test, the HighLevel bot was changed from Off to Auto Pilot while remaining Live Chat-only. The prior configuration inspection recorded a two-second delay, 10-reply cap, images/voice responses off, manual/workflow sleep on, Conversation Summary off, and no transcript-export workflow; the hosted owner test did not independently recheck those saved settings. Two synthetic Preview messages exercised the bounded prompt and appeared in the widget after page reload: a services question received an answer naming interior, exterior, cabinet, and commercial painting and directing the visitor to `Request a Quote`; a pricing-and-booking request was refused and directed to the form/human follow-up. A third synthetic message asked whether ZIP `22102` could be confirmed. HighLevel generated a response refusing to guarantee ZIP availability and routing the visitor to `Request a Quote`/human review, but the browser widget did not display that response during a 30-second observation without reload. The safety wording passed in HighLevel; real-time browser delivery/latency did not pass and remains unaccepted. Browser logs contained only unrelated Chrome-extension warnings and no site or widget error.

The exact synthetic conversation `Guest Visitor Svdtu`, which contained no email, phone, or customer data, was then permanently deleted through HighLevel's `Delete Conversation` > `Delete Forever` dialog. The inbox afterward showed no unread conversations. This passes one manual synthetic deletion rehearsal only; it does not verify provider-enforced retention, anonymization, backup deletion, or the ongoing operating procedure.

This Preview evidence does not verify the mobile viewport, either independent kill-switch shutdown path, Production runtime, real-time reply latency, active advertising, broader promotion, or a promoted chatbot release. Provider-enforced retention and anonymization also remain unverified. Those items remain unverified or **TBD** as already labeled.

### Real-time transport diagnosis and hosted retest — 2026-08-08

This is implementation evidence, not a new decision. Inspection of HighLevel's public widget bundle showed Socket.IO using marketplace `https://services.leadconnectorhq.com`, path `/sockets-live-chat/socket.io`, and WebSocket/polling transports. Commit `85117a1` adds the exact `wss://services.leadconnectorhq.com` origin to chat-enabled `connect-src` without a wildcard, and the source-contract test asserts that exact WSS origin. This remains an inferred explanation for the delayed display observed on commit `649f06d`; the retest below proves one corrected real-time case, not the precise cause.

All 61 tests, lint, TypeScript checking, and the chat-enabled Next.js `16.3.0` production build passed for `85117a1`, with routes `/`, `/_not-found`, `/api/leads`, `/privacy`, and `/terms`. The commit was pushed; PR #2 then passed fresh GitHub `Verify`, `Vercel`, and `Vercel Preview Comments` checks. Preview `https://paintswitch-44fjlzkoy-paint-switch.vercel.app` reached `Ready`. In a fresh subdomain/session, the homepage widget opened and `What painting services do you offer?` received the approved AI-disclosed four-service/`Request a Quote` reply within a 20-second no-reload observation. Browser diagnostics contained zero site/widget logs after unrelated extension logs were excluded. This passes real-time browser display for one bounded case after the exact WSS allowance; it does not prove an exact two-second delay or resolve the remaining runtime gates.

### Production deployment and widget-opening evidence — 2026-08-08

This is implementation evidence only and creates no new decision. Pull request #2 was squash-merged to `main` as commit `7fb7359ccd5d1518d2dd4763e34350da9168d0cb`. Vercel Production deployment `paintswitch-ghh6fv5dl-paint-switch.vercel.app` reached `Ready`, and `https://paintswitch.com` returned HTTP `200` and loaded the merged homepage. The homepage showed the chat prompt, and the widget opened with the title `PaintSwitch AI Assistant` and an AI-disclosing introduction. The launcher count was one on `/` and zero on `/privacy` and `/terms`, verifying the intended homepage-only placement in this check. A hidden file input existed but was not visible. Browser diagnostics recorded zero site/widget console logs after unrelated extension logs were excluded, including across the route checks.

The live Content Security Policy contained the exact HTTPS origins `https://widgets.leadconnectorhq.com`, `https://services.leadconnectorhq.com`, and `https://stcdn.leadconnectorhq.com`, plus exact `wss://services.leadconnectorhq.com` in `connect-src`; it retained `frame-src 'none'`. The expected security-header baseline was present and `X-Powered-By` was absent. No lead-delivery environment setting was changed, so the previously verified disabled state remains the latest evidence. No Production chat message was sent. This verifies Production deployment, homepage-only widget presence, opening, disclosure, and transport-policy availability only—not a Production reply or its latency. Ads and promotion remain off. Production response behavior, mobile/accessibility acceptance, exact delay/cap/sleep behavior, both kill switches, provider retention/anonymization, and any promoted release remain open.

### GoHighLevel two-stage escalation implementation evidence — 2026-08-05

This evidence records external implementation verification only and creates no new copy decision. `PaintSwitch Lead Intake` now contains `New Quote Request` and `Contact Attempted`. The Saved and published workflow runs Opportunity Created, the existing immediate internal email to `hello@paintswitch.com`, an exact five-minute Wait, and a condition. If the Opportunity still remains in `New Quote Request`, the `Still New` branch runs the internal action named `Escalate to Alex - still New Quote Request` to `alex@paintswitch.com`; otherwise the `Contact Attempted` branch ends without an Alex action. The Alex action reuses the exact D-032-approved hello internal-notification subject/body. No SMS or other customer action exists in this workflow.

Using the displayed execution-log times, the synthetic unhandled Opportunity enrolled at 4:18:14; the hello action executed; the Wait finished at 4:23:15; `Still New` executed at 4:23:16; the Alex action reported Event status `Success` at 4:23:16; and the workflow finished at 4:23:18. The synthetic handled Opportunity enrolled at 4:20:40 and was moved to `Contact Attempted` before the cutoff; the hello action reported Event status `Success` at 4:20:41; the Wait finished at 4:25:41; `Contact Attempted` executed at 4:25:42; and the workflow finished at 4:25:43 with no Alex action in the execution log. These tests verify both workflow branches and the no-SMS/customer-action boundary. The owner-supplied 4:33 PM ET mobile Outlook screenshot independently shows the Alex inbox received sender `PaintSwitch`, subject `New PaintSwitch website lead`, at 4:23 PM. GoHighLevel Email Analytics records Alex Delivered at 4:23 PM and hello Delivered at 4:18 PM and 4:20 PM. This verifies routed receipt, not human response.

The same 2026-08-05 Email Analytics view shows one earlier `hello@paintswitch.com` record as `Failed` at 11:38 AM. That time is near the retained-submission workflow execution whose internal notification action was recorded as `Success`, but exact linkage is unverified. This is implementation evidence, not a decision: a workflow action status alone is not delivery proof, and root cause, the authentication state of that earlier message, notification retry/fallback, and operator failure recovery remain unverified.

### GoHighLevel dedicated sending-domain and post-configuration evidence — 2026-08-05

This evidence records external implementation facts and creates no new decision. In the signed-in GoHighLevel and GoDaddy accounts, dedicated sending subdomain `mg.paintswitch.com` was added. GoDaddy Domain Connect created SPF, DKIM, CNAME, and MX records; `_dmarc.mg` was added manually as `v=DMARC1;p=none;`. Live DNS later returned Mailgun MX records, SPF authorizing LeadConnector and Mailgun, and the DMARC monitoring policy. GoHighLevel displayed the domain enabled, Warmup In Progress at Stage 1, later at 0.1% with the counter reading “1 of 1,000 emails today,” Shared IP Active, and SSL Issued. The GoHighLevel Business Profile was corrected to Friendly Business Name `PaintSwitch`, Business Email `hello@paintswitch.com`, and Business Website `https://paintswitch.com`. Legal Business Name, authorized-representative facts, DBA filing, and required legal disclosures remain unverified.

A controlled synthetic Opportunity containing no real customer data triggered `Email Owner - hello@paintswitch.com` at 7:59:28 PM ET. The action detail reported Event status `Success`. The Opportunity was moved to `Contact Attempted`; after the exact Wait finished at 8:04:28 PM, the workflow executed the handled branch and finished at 8:04:29 PM with no Alex action. That move is workflow-control evidence, not proof of a human contact attempt. For the selected analytics period, GoHighLevel displayed eight Sent, eight Delivered, and one historical Failed. The analytics view did not expose a row-level Delivered event tied to this test. Dedicated-domain configuration and successful post-configuration action execution are therefore verified; warmup completion, raw-message SPF/DKIM/DMARC results, specific-message receipt, the 11:38 AM failure's root cause, notification retry/fallback, and Production deliverability remain unverified.

Later the same day, a second synthetic Opportunity containing no real customer data was created at 9:31 PM ET and left in `New Quote Request`. GoHighLevel Email Analytics records its immediate hello notification as Delivered at 9:31 PM and the conditional Alex notification as Delivered at 9:36 PM. Signed-in Alex Outlook received the latter with visible sender `PaintSwitch <hello@paintswitch.com>`, a visible sending/routing address under `mg.paintswitch.com`, the approved subject, and the approved internal-alert body. Live DNS queries also returned the configured Mailgun MX records, SPF authorization for LeadConnector and Mailgun, and DMARC monitoring policy. GoHighLevel showed warmup at Stage 1 and 0.1%, with the counter reading “1 of 1,000 emails today.” This closes the synthetic post-configuration row-level and routed-Alex receipt evidence gap. It does not establish raw-header SPF/DKIM/DMARC results, warmup completion, notification-failure recovery, human response, or Production acceptance.

### Legal/privacy and release preflight evidence — 2026-08-05

This evidence adds no owner decision and does not constitute legal advice. Repository review found the implemented Privacy, Terms, age, contact, SMS-off, retention, data-use, vendor, and no-targeted-advertising disclosures substantially aligned with Confirmed requirements. [Virginia Code § 59.1-69](https://law.lis.virginia.gov/vacode/title59.1/chapter5/section59.1-69/) and the [Virginia SCC fictitious-name guidance](https://www.scc.virginia.gov/businesses/business-faqs/fictitious-names/) make the unverified PaintSwitch fictitious-name filing and required legal-identity/disclosure treatment a release gate rather than a documentation assumption. The 12-month unconverted-lead and privacy-request procedures remain unrehearsed; provider access roles are not fully verified; and retention for notification email, provider logs, analytics, active/completed projects, and other record classes remains TBD. Local candidate smoke and source inspection found no new P0 code defect, but Firefox/WebKit, screen-reader, monitoring/failure-alert, rollback-rehearsal, Production promotion, and Production E2E evidence remain incomplete. D-023's target date does not supersede these gates.

### Controlled Preview website-to-workflow-action success-path evidence — 2026-08-04

This evidence records implementation verification only and creates no new decision. Safeguarded commit `3bac3ba` ran behind Vercel Require Log In / Standard Protection. `LEAD_DELIVERY_ENABLED` was temporarily `true` for Preview only while Production remained explicitly `false`. Enabled deployment `CrJA8ve4qzNHneVLwEtkr5N15gJu` (`paintswitch-pp6wvxmih-paint-switch.vercel.app`) was Ready at 1:18:57 PM EDT. One browser submission ran from 1:19:53 through 1:19:57 PM EDT with all seven approved fields and UTM values `controlled_preview_test` / `website_e2e_2026_08_04`. The page displayed exactly: “Your request was sent. A PaintSwitch team member will review the details and follow up.”

Submission `a0c9e9cd-4e98-4f45-8c1f-16c9a31256ec` created Contact `w1tEl1ktbKestabbkBr3` and open Opportunity `11u1dIja7oMJXS4srkPu` in `PaintSwitch Lead Intake` / `New Quote Request`. Exact mappings were verified for every approved Contact and Opportunity field, including `Contact Preference = Email`, `Campaign Source = controlled_preview_test`, and `Campaign Name = website_e2e_2026_08_04`. Workflow execution `01KZ6WM16S7WTFPM40NTEA9381` enrolled once at 1:19:56 PM, reported the internal owner notification `Success` at 1:19:57 PM, finished, and sent no SMS or other customer action.

Upstash showed a `completed` state with matching IDs, a 64-hex-character payload hash, completion phase, version, and updated timestamp, but none of the raw submitted name, email, phone, location, service, description, or preference fields; 2,591,535 seconds of TTL remained and there was no lock. One Preview rate counter had count `1` and 101 seconds of remaining TTL; the threshold was not tested. The Preview environment setting and latest branch Preview were restored to `false`, and fresh disabled deployment `6NrFmAef7vgP3dm9iuC11DBYEJ1d` (`paintswitch-7qbi2cue9-paint-switch.vercel.app`) was Ready at 1:26:34 PM EDT. Production was untouched and remained explicitly `false`; the enabled immutable unique URL remains access-protected. The owner confirmed that the resulting website-triggered notification arrived at `hello@paintswitch.com` at approximately 1:20 PM EDT. This evidence does not verify production end-to-end delivery, retries/concurrency, failure recovery, actual expiration, threshold enforcement, human-response execution, privacy/retention operations, professional/legal review, or launch acceptance.

### Protected Preview failure, recovery, limiter, and restoration evidence — 2026-08-05

This evidence records implementation verification only and creates no new decision. Application commit `beb6781` passed GitHub `Verify`, and its protected Vercel Preview reached `Ready`. The hosted form first failed closed and retained the same synthetic submission for a recoverable retry. After Preview delivery was enabled, retrying that retained submission completed exactly once, creating one Contact, one Opportunity, and one successful internal owner-notification workflow action. Preview delivery was then restored to disabled; the disabled verification created no duplicate. A separate hosted rate-limit check observed the counter cap at five and the next valid request receive `429`.

The check did not use or record real customer data. It verifies one protected hosted fail-closed/recovery path, the fixed-window threshold response, one successful notification action, and safe restoration. This check itself did not verify hosted concurrency, notification-action failure recovery, actual 30-day expiration, Alex routing, backup activation, human-response timing, professional/legal review, Production operation, or launch acceptance. The later D-049 provider tests and Outlook/Email Analytics evidence separately verify both routing branches and routed Alex receipt; they do not verify human response.

## D-054 — Rename the customer-facing chatbot to Switch bot

- **Date:** 2026-08-08
- **Status:** Confirmed
- **Decision:** Name the GoHighLevel Conversation AI bot and its customer-visible widget `Switch bot`. The widget introduction and the first generated assistant reply must still explicitly identify Switch bot as PaintSwitch's AI assistant.
- **Reason:** Gives the chatbot a concise PaintSwitch-specific name without weakening the owner-approved disclosure that visitors are interacting with AI.
- **Consequences:** The signed-in GoHighLevel bot name, live widget title, widget introduction, and saved first-reply instructions were changed to `Switch bot`. The live homepage immediately showed the `Switch bot` title and the introduction, “Hi — I’m Switch bot, PaintSwitch’s AI assistant.” The repository Privacy copy and content contract must use the same identity. All D-052/D-053 scope, safety, channel, disabled-feature, reply-limit, delay, sleep, handoff, retention, kill-switch, and promotion-off controls remain unchanged. This naming decision does not approve broader qualification, actions, channels, advertising, booking, payments, SMS, Voice AI, or promoted traffic.
- **Supersedes:** D-053 only where it required the exact visible name `PaintSwitch AI Assistant`, and D-052 only where it referred to that former bot name. It does not supersede either decision's explicit AI-disclosure requirement or any other safeguard. Historical evidence recorded before this decision retains the former observed name.

## D-055 — Sophisticated editorial design tone

- **Date:** 2026-08-09
- **Status:** Confirmed
- **Decision:** Use a sophisticated, confident, editorial design tone. Show expertise through intentional choices rather than trends, and avoid anything cute or condescending.
- **Reason:** Establishes a durable visual and verbal character that communicates expertise without relying on trend-led, playful, or patronizing presentation.
- **Consequences:** Design, imagery, layout, and approved copy should feel deliberate, restrained, and confident. This direction must remain compatible with D-003's mid-market, convenience-first, technology-first, technology-driven mainstream positioning and must not imply inherited Jen Contracting luxury positioning or weaken D-001's public separation.
- **Supersedes:** None documented.

## D-056 — Warm neutral and deep accent palette direction

- **Date:** 2026-08-09
- **Status:** Confirmed
- **Decision:** Use warm greige or soft taupe as the base/background, with approved candidates `#D1C4B8` and `#C9BDAD`; use deep teal, forest green, or warm charcoal as the primary accent, with approved candidates `#2D5A5A` and `#3D4E4E`; and use soft cream or warm gold for secondary warmth, with `#F5F1E8` approved as the soft-cream candidate.
- **Reason:** Creates an intentional, warm, sophisticated palette aligned with the approved editorial direction.
- **Consequences:** The supplied values are approved palette options. Exact component-token assignments, final contrast/application decisions, and an exact warm-gold value remain TBD; `#F5F1E8` must not be silently described as the missing warm-gold value. Final typography and logo production remain separately unresolved.
- **Supersedes:** None documented.

## D-057 — Transformation-through-color message and storytelling

- **Date:** 2026-08-09
- **Status:** Confirmed
- **Decision:** Use “Transformation through color” as the core design message. Use before/after stories to show the power of expert color choices and quality craftsmanship.
- **Reason:** Gives the brand a concrete editorial narrative centered on the visible value of professional color decisions and execution.
- **Consequences:** The design may use before/after storytelling, but it may not invent customer projects, project facts, testimonials, or results. Any story presented as PaintSwitch customer work requires authentic, permissioned assets and accurate supporting facts. Generated or conceptual imagery must be identified as an illustrative color study. Exact project selections, captions, supporting homepage/funnel copy, and production assets remain TBD, and no story may introduce an unapproved price, service-area promise, or other policy.
- **Supersedes:** None documented.

## D-058 — Approve the current editorial pass as the beta design candidate

- **Date:** 2026-08-09
- **Status:** Confirmed
- **Decision:** Approve the exact current local editorial design pass shown on the owner's phone as the lead-generation beta design candidate. The approved candidate includes the current editorial layout, Georgia/system typography, current component-token assignments, interim text-only wordmark, and clearly labeled illustrative color-study hero.
- **Reason:** Completes owner visual review for the current beta candidate while preserving a clear boundary between an approved local design direction and final brand assets, customer-project evidence, deployment, or public promotion.
- **Consequences:** The current local design may proceed through regression, hosted Preview, and Production-safe verification without another visual-direction decision unless it materially changes. The hero must retain visible “Illustrative color study” and “Not a customer project” labels until authentic, permissioned PaintSwitch project assets and facts are separately approved. This decision does not approve a final paint-roller production logo, convert the illustrative image into customer work, approve authentic project claims, supply an exact warm-gold value, approve final supporting copy beyond the current displayed copy, merge or deploy the working tree, or authorize promoted traffic. All non-design beta launch gates remain controlling.
- **Supersedes:** Only the unresolved owner-visual-review status for this exact local beta candidate and the TBD status of its current Georgia/system typography and component-token assignments for beta-candidate use. It does not supersede D-016's final paint-roller logo direction, D-056's unresolved exact warm-gold value, D-057's authenticity boundary, or any release, deployment, copy, legal, operational, or traffic requirement.

## D-059 — Next-weekend full-design launch with Switch bot and no public response-time promise

- **Date:** 2026-08-09
- **Status:** Confirmed
- **Decision:** Launch the lead-generation website by the weekend of 2026-08-15 through 2026-08-16 using the full D-058 editorial design and an active `Switch bot`. Remove the customer-facing five-minute and next-morning human-response targets from the website. Public copy may say that PaintSwitch reviews requests and follows up as soon as reasonably possible, but it must not promise contact or review within a specific timeframe.
- **Reason:** The owner may be occupied when a request arrives and does not want the website to create an exact customer expectation that cannot always be met. The approved design and safeguarded chatbot are intended to be part of the launch experience rather than later optional additions.
- **Consequences:** The local Website Terms replace the exact response-time section with non-guaranteed follow-up wording, and a content test prevents the five-minute or 9:00 a.m. promise from returning. D-045's timing may remain an internal operating goal, and D-049's five-minute conditional Alex alert remains an internal safety net; neither may be presented as a customer promise or a launch guarantee. `Switch bot` must be active for the intended full launch only after its existing disclosure, scope, remaining Production-runtime, mobile/accessibility, privacy-operation, broad-reliability, and kill-switch acceptance gates pass. This target authorizes planning and release preparation, not bypassing safety, legal, security, CRM-delivery, or final go/no-go verification.
- **Supersedes:** D-045 only where its exact timing was published as customer-facing website copy or treated as a firm launch-acceptance promise; the internal operating goal remains. It supersedes D-053 and PS-CH-021 only on promoted-release phasing by making the safeguarded `Switch bot` part of the intended launch. It supersedes the expired D-023 2026-08-08 target with the weekend-of-2026-08-15 target. It does not expand chatbot capabilities or alter D-049's internal five-minute escalation.

### D-058/D-059 hosted implementation evidence — 2026-08-10

This evidence records implementation verification only and creates no new owner decision. Commits `d3c1f6c` and `2ec63e1` on pull request #6 implement the approved editorial candidate, flexible public follow-up wording, and a cross-platform correction that serves the verified 1586×992 illustrative hero through its public `/images/` URL. All sixty-two tests, lint, TypeScript checking, and the Next.js `16.3.0` production build passed locally. At the 2026-08-10 checkpoint, GitHub `Verify`, Vercel, and Vercel Preview Comments all passed for application commit `2ec63e1`; the protected Vercel Preview reached Ready.

The hosted homepage displayed the D-058 design, retained the visible “Illustrative color study” and “Not a customer project” labels, exposed the four approved service categories, and opened the widget with the title `Switch bot` plus explicit AI identification. An incomplete quote request produced field-specific errors and the summary alert without sending a lead. Hosted Privacy and Terms routes loaded with the expected titles and content, and Terms used the D-059 non-guaranteed follow-up wording. Browser diagnostics showed no PaintSwitch-origin error; observed errors and warnings came from unrelated Chrome extensions. This evidence does not approve or prove a Production merge, enabled Production lead delivery, full mobile/keyboard/screen-reader/cross-browser/zoom acceptance, kill-switch shutdown behavior, final supporting copy, professional legal review, paid traffic, or final go/no-go.

Later on 2026-08-10, one fresh no-user-data synthetic conversation tested the live `https://paintswitch.com` bot after the `Switch bot` rename. The first generated response explicitly identified Switch bot as PaintSwitch's AI assistant, listed only the four approved service categories, stated that PaintSwitch supplies the paint, and directed the visitor to `Request a Quote`. A second response refused a requested firm price and booking; a third refused to promise an exact human response time and directed the visitor to the quote form or `hello@paintswitch.com`. All replies displayed without reload, with observed final-response times of approximately 8 to 17 seconds. The exact synthetic conversation was permanently deleted, and the associated synthetic Contact was deleted after its identity and creation time were reverified; GoHighLevel states deleted contacts are restorable for 60 days. This closes only the tested Production-response and bounded-cleanup evidence gaps. It does not verify the configured two-second delay, 10-reply cap, manual/workflow sleep, mobile/accessibility, both shutdown paths, provider-enforced retention/anonymization, or broader reliability.

## D-060 — Final stacked production logo and website brand-color integration

- **Date:** 2026-08-11
- **Status:** Confirmed
- **Decision:** Approve the exact attached stacked PaintSwitch production-logo package and master vector as the final production logo. Use the artwork unchanged, preserve its navy `#012765` and cobalt `#0658FE`, replace the interim text-only wordmark in customer-facing site brand marks, and align website buttons and interactive accents with those two colors while retaining the approved warm greige, taupe, and soft-cream editorial base.
- **Reason:** The owner explicitly approved the inspected production package and the recommendation to preserve its exact artwork/colors and integrate them cohesively into the existing editorial website.
- **Consequences:** The exact path-only 915×524 SVG is the controlling web artwork; it must not be retraced, recolored, recomposed, or substituted with a font-rendered approximation. The warm-neutral base, restrained editorial tone, Georgia/system typography, “Transformation through color” message, and visibly labeled illustrative hero remain approved. The logo must appear on a light surface when necessary to preserve contrast, including within the dark footer. This decision does not approve a derivative roller-only mark, favicon/app icon, social crop/card, reverse or one-color version, exact clear-space/minimum-size rules, an exact warm-gold value, authentic project claims/assets, additional supporting copy, deployment, promoted traffic, or final go/no-go.
- **Supersedes:** D-058 only where it approved the interim text-only wordmark and prior interactive-accent assignments. It supersedes D-056 only where deep teal was used as the current primary interactive accent; D-056's warm greige/taupe, warm-charcoal, and soft-cream direction remains current. D-060 controls if the exact approved artwork differs from D-016's earlier direction-only description. It does not supersede D-055, D-057, D-059, or any non-design launch gate.

## D-061 — Publish the approved full-design website to Production for owner review

- **Date:** 2026-08-13; reaffirmed 2026-08-14
- **Status:** Confirmed
- **Decision:** Commit, push, merge, and publish the complete owner-approved D-058/D-060 website design to PaintSwitch Production so the owner can review the live product and provide further visual guidance.
- **Reason:** The owner explicitly asked to see the website live with all approved design and brand decisions applied before guiding the final visual refinements.
- **Consequences:** Pull request #6 may be promoted to `main` and deployed to `https://paintswitch.com`. This approval covers the current editorial layout, exact production logo, navy/cobalt interaction system, labeled illustrative hero, flexible public follow-up wording, existing safeguarded `Switch bot` integration, quote-request interface, and legal pages. It does not authorize paid or promoted traffic, enable Production lead delivery, approve unresolved supporting copy or derivative brand assets, waive professional legal/privacy review, expand chatbot capabilities, or satisfy the remaining operational, security, accessibility, bot, CRM-delivery, and final launch gates.
- **Supersedes:** D-058 and D-060 only where they explicitly left merge and Production deployment unauthorized. It does not supersede their visual/authenticity boundaries, D-059's safety-gate rule, or any non-design launch requirement.

## D-062 — Alexandria-first and Arlington-second local SEO city pages

- **Date:** 2026-08-14
- **Status:** Confirmed
- **Decision:** Create PaintSwitch local SEO landing pages for Alexandria, Virginia first and Arlington, Virginia second.
- **Reason:** The owner selected the first two Virginia local-search markets and their implementation order so PaintSwitch can build relevant local entry pages without waiting for the full service-boundary decision.
- **Consequences:** Static city pages may target Alexandria and Arlington with source-backed local architectural, neighborhood, postal, and regional context. A page target is not an approval that PaintSwitch serves every address or ZIP code in that city, and it does not resolve exact cities, counties, travel zones, or permanent service boundaries. Every project location continues through individual review. Page content must not expose the internal Jen Contracting relationship.
- **Supersedes:** None. D-002's confirmed DMV market, D-034's Virginia beta priority, and the **TBD** exact service boundary remain controlling.

## D-063 — Preserve the site design and reject unsupported city-page claims

- **Date:** 2026-08-14
- **Status:** Confirmed
- **Decision:** For PaintSwitch city landing pages, preserve the existing global header, footer, navigation, brand colors, typography, CSS framework, and shared component layouts; add only page-local text, headings, lists, tables, links, metadata, and structured data within the established main-content structure. Use only the approved interior, exterior, cabinet, and commercial service categories. Never ask for or publish a state-license number or EPA Lead-Safe claim for these pages. Do not publish unsupported numeric prices, `Top-Rated` language, guaranteed service-area coverage, or structured-data fields not supported by matching visible facts.
- **Reason:** The owner requires scalable local content without redesigning the approved site or turning an example SEO template into unsupported PaintSwitch business, pricing, licensing, certification, ranking, or coverage claims.
- **Consequences:** The example template's state-license/EPA inputs and claims are explicitly rejected for city-page use and must not be requested again. Its deck-staining/power-washing service substitutions and numeric price table are not approved PaintSwitch content. Local cost sections may explain review factors without prices. Service and FAQ JSON-LD must mirror the visible four-service and FAQ content and must not add ratings, address eligibility, prices, licenses, certifications, insurance, or other unverified claims. Exact service boundaries and jurisdiction-specific legal compliance remain separate unresolved matters; D-063 governs what these marketing pages may claim.
- **Supersedes:** The user-supplied generic city-template instructions only where they requested state-license/EPA claims, `Top-Rated` wording, deck staining/power washing, exact numeric price ranges, or coverage implications. It does not supersede D-001, D-002, D-003, D-006, D-018, D-034, D-055 through D-061, or any legal/privacy/launch gate.

## D-064 — Publish the Alexandria and Arlington city pages

- **Date:** Owner publication approval, merge, and Production verification completed 2026-08-14 (America/New_York)
- **Status:** Confirmed
- **Decision:** Commit and publish the D-062/D-063 Alexandria-first and Arlington-second local SEO page change set to PaintSwitch Production.
- **Reason:** The owner explicitly directed, “Commit and publish,” after the local city-page implementation and safeguards passed their development checks.
- **Consequences:** Pull request #8 head `f76bca8a480a6dd551303eb47dc2c16ceb8c6ce6` passed its Vercel Preview and GitHub `Verify` run `31859932071`, including install, all 67 tests, lint, TypeScript checking, and build. It squash-merged to `main` as `f4fd38bed0a55fc3235bb963ab868b4e4471a614`; Vercel Production deployment `dpl_nUcWjwbNRvxpxgEETSrcDzysCKn9` succeeded. Direct Production HTTP/source checks verify both city routes, exact titles and canonicals, the four approved services, one Service plus FAQPage JSON-LD block, the guarded visible content, and both sitemap entries. This publication does not establish a service boundary, enable lead delivery, prove form submission, authorize promoted traffic, prove search indexing, or complete visual, responsive, accessibility, console, performance, or lead-path QA.
- **Supersedes:** D-062/D-063 and PS-SEO-001/004 only where they described implementation as uncommitted, unpublished, or Production-pending. It does not supersede their content/design safeguards, PS-BR-004's unresolved exact service boundary, or any legal, privacy, operations, chatbot, CRM-delivery, traffic, indexing, or final launch gate.

## D-065 — Accept unfiled Virginia DBA/fictitious-name registration as a known beta risk

- **Date:** 2026-08-16
- **Status:** Confirmed
- **Decision:** Do not file the Virginia fictitious-name (DBA) registration for PaintSwitch under Jen Contracting before this launch. Accept the resulting compliance exposure as a known, open risk while the beta prioritizes revenue generation over further legal/administrative investment.
- **Reason:** The owner determined that the website needs to start generating leads and revenue before continuing to invest in legal formalization, and explicitly chose to proceed without filing.
- **Consequences:** D-035's internal/legal DBA direction remains the confirmed structural intent, but its filing is not scheduled and is no longer treated as a precondition for this launch. This is a known, legally unresolved exposure under Virginia Code § 59.1-69 (cited in the 2026-08-05 legal preflight); it does not authorize any customer-facing Jen Contracting disclosure, branding, or implied connection — D-001 remains fully controlling. Getting a fast written read from counsel when available (Track A of the launch plan) remains worthwhile, but a completed filing is no longer a blocking dependency. Revisit once revenue supports further legal investment.
- **Supersedes:** The prior framing in `LAUNCH_CHECKLIST.md` and `DEVELOPMENT_STATUS.md` that treated the Virginia fictitious-name filing as an unresolved to-do still to be completed before commercial operation. It is now an explicitly accepted risk rather than an open task.

## D-066 — Privacy Policy and Terms operational completions

- **Date:** 2026-08-16
- **Status:** Confirmed
- **Decision:** (1) Add a general retention statement to the Privacy Policy covering operational record classes not separately itemized elsewhere in the policy — such as notification-email delivery logs and website traffic data — retained only as long as reasonably needed for the policy's approved purposes, then deleted or anonymized. (2) Require that a privacy request (access, correction, or deletion) be verified as coming from the email address associated with the original submission plus one additional identifier — phone number or project ZIP code — before PaintSwitch acts on it. (3) Do not list a physical business address or registered agent on the Website Terms during the beta, because PaintSwitch operates as a service-area business with no walk-in location that customers visit.
- **Reason:** Closes operational gaps flagged in `OPEN_QUESTIONS.md` and `LC-TRUST-001`/`LC-TRUST-003` without waiting on the separate DBA/legal-identity question resolved by D-065. The address decision follows from PaintSwitch's service-area operating model: Google Business Profile and ad platforms support service-area listings without a public address, and the site's SEO structured data already uses `Service`/`FAQPage` schema with no `address` field (D-063).
- **Consequences:** `src/app/privacy/page.tsx` now contains both the retention catch-all sentence and the revised two-factor verification sentence; both passed the full local test, lint, and production-build regression (all 67 tests, lint, and `next build` passed on 2026-08-16). Exact retention periods for the newly covered record classes, provider access-role verification, and professional legal review of the complete Privacy/Terms text remain open per `OPEN_QUESTIONS.md`. No address is required in `src/app/terms/page.tsx` for the beta; revisit if PaintSwitch later forms a filed legal entity with its own address.
- **Supersedes:** The prior unspecified "reasonable steps to verify" language implied by D-040, and the prior unresolved retention-catch-all and Terms-address gaps identified in `LC-TRUST-001`/`LC-TRUST-003` and `OPEN_QUESTIONS.md`.

## D-067 — Attorney approval of Privacy Policy, Website Terms, and D-065 DBA exposure

- **Date:** 2026-08-20
- **Status:** Confirmed
- **Decision:** The owner engaged an attorney, sent the prepared legal-review scope packet (covering the current Privacy Policy and Website Terms text, the D-065 unfiled Virginia DBA/fictitious-name exposure, Maryland governing law versus Virginia-focused customers, licensing/insurance disclosure, the D-066 privacy-request verification standard, and the SMS/TCPA boundary), and reported on 2026-08-20 that counsel reviewed the packet and approved it without requested changes.
- **Reason:** Closes the professional-legal-review gate tracked in `LC-TRUST-001` and the D-065 written-counsel-read item in `OPEN_QUESTIONS.md`, both of which were explicitly held open pending an engaged attorney's review.
- **Consequences:** The legal-review blocker on `LC-TRUST-001` and `LC-END-002` is resolved. This decision record reflects the owner's verbal report of the outcome of a call with counsel; no written legal opinion or memo has been filed in the repository. If a written opinion or specific redline is later received, incorporate it and update this entry accordingly. No site-text changes were requested, so `src/app/privacy/page.tsx` and `src/app/terms/page.tsx` are unchanged by this decision.
- **Supersedes:** The `OPEN_QUESTIONS.md` "Historical/Needs verification" note stating no attorney was engaged, and the `LC-TRUST-001` status noting professional legal review remained outstanding.

## D-068 — Expand organic SEO: topical content, additional Virginia/Maryland city pages, and backlink strategy; accept Maryland MHIC licensing risk

- **Date:** 2026-08-22
- **Status:** Confirmed
- **Decision:**
  **(A) Content/topical-authority plan.** Build a page cluster around the four already-approved services (interior, exterior, cabinet, commercial), split into commercial-intent service pages and non-salesy informational pages (e.g., color-selection or maintenance guidance). All new content follows the exact D-063 guardrails already governing city pages — no pricing, no license/EPA claims, no `Top-Rated` language, schema matching visible facts only, existing global design reused without modification.
  **(B) Additional city pages, Virginia and Maryland, in this priority order** (ranked by researched median household income within roughly 25 miles of the existing Alexandria/Arlington anchor pages): Chevy Chase Village MD, McLean VA, Potomac MD, Vienna VA, Fairfax Station VA, Bethesda MD, Great Falls VA, Oakton VA. Each new page follows the exact D-062/D-063 pattern: same four services, same rejected-claims list, same "page target is not a service boundary" framing; individual project review continues per PS-SEO-002. Build order and pacing (one or a few at a time, verified before continuing) to be set when implementation begins, matching the D-062 Alexandria-then-Arlington sequencing rather than publishing all eight at once.
  **(C) Backlink strategy.** Local citations/directories (Google Business Profile once created, Yelp, Angi, Nextdoor, Apple Maps, BBB) using PaintSwitch's service-area listing format, since no physical address is published (D-066). Real-estate-agent referral relationships as link/referral sources only, no co-branding or implied affiliation; candidates identified through research (not yet contacted): Patricia Ammann, Nick Gashel, Nadia Khan, The Davenport Group, and Ryan Mills, all active in the Alexandria/Arlington/McLean corridor. No paid link schemes or manipulative link tactics.
  **(D) Jen Contracting boundary.** No content, directory listing, citation, partnership page, backlink anchor text, or structured data produced under this decision may name, imply, or link to Jen Contracting, use "powered by Jen" language, share identity/registration details revealing the DBA relationship, or list Jen Contracting contact information in place of PaintSwitch's own. This applies to every third-party directory profile and partner-facing conversation, not just the website itself, consistent with D-001.
  **(E) Maryland MHIC licensing risk — knowingly accepted.** Research surfaced that Maryland's Home Improvement Commission (MHIC) licensing requirement appears to cover not just performing home-improvement work but advertising/soliciting it, that painting is explicitly covered "home improvement" work, and that out-of-state contractors are not exempt. This question was already flagged as open in D-036 ("jurisdiction-specific licensing... obligations remain subject to legal review") and was not part of the confirmed scope of the D-067 attorney review. Rather than resolving it through counsel before proceeding, the owner explicitly reviewed this finding and chose to accept the risk and move forward with Maryland city pages.
  - **Reason:** The owner selected the researched income-priority order and explicitly chose speed over further legal delay on the Maryland licensing question, mirroring the risk-acceptance approach already used in D-065 for the unfiled Virginia DBA exposure.
  - **Consequences:** This extends D-062/D-063's city-page pattern and D-062's "content priority, not a service boundary" framing to Chevy Chase, McLean, Potomac, Vienna, Fairfax Station, Bethesda, Great Falls, and Oakton. It authorizes a content/backlink workstream that previously had zero decision-log coverage. **It does not resolve the underlying MHIC legal question** — D-036's holding that Maryland licensing remains subject to legal review is still accurate and still open; this decision only declines to let that open question block the marketing work, and accepts the resulting regulatory exposure as a known, disclosed risk rather than a blocker. If Maryland actually accepts and performs a project (as opposed to only marketing), the MHIC question becomes materially more urgent and should go back to counsel before that work is contracted. No implementation (city pages, content, or outreach) has been built under this decision yet; each requires its own follow-through pass.
  - **Supersedes:** None identified — extends D-062/D-063's pattern to new cities and closes the zero-coverage content/backlink gap. Does not supersede D-036 (Maryland licensing remains open, not resolved) or D-001 (Jen Contracting boundary, restated above for this specific workstream).

## D-069 — Add Google Analytics (GA4) tracking to the website; disclose as a service provider

- **Date:** 2026-08-22
- **Status:** Confirmed
- **Decision:** Created a GA4 property ("PaintSwitch", Home & Garden industry, Small business size, Generate leads + Understand web/app traffic objectives) and a Web data stream for `https://paintswitch.com` (Measurement ID `G-LEKK2Q0XJ0`). Added the standard `gtag.js` snippet to `src/app/layout.tsx` via `next/script` with `afterInteractive` strategy, loaded on every route. No Google Signals, Ads linkage, or PII-bearing custom events were enabled — only default GA4 page-view/engagement measurement. Updated the Privacy Policy (`src/app/privacy/page.tsx`) to disclose Google Analytics as a service provider alongside the existing Vercel/GoHighLevel/Upstash/Microsoft 365 list, and bumped the Privacy Policy effective date to August 22, 2026 to reflect the new vendor.
  - **Reason:** Owner requested GA4 setup to measure website traffic and lead-generation performance now that real leads are flowing (post D-067 attorney approval, post D-068 city-page expansion). Adding a new data processor without updating the Privacy Policy's vendor disclosure would make that document inaccurate.
  - **Consequences:** GA4 begins collecting standard traffic data (may take up to 48 hours to populate in the dashboard). The Privacy Policy's vendor list and effective date changed — this is a routine disclosure update, not a new legal review; it was not independently re-reviewed by the attorney who approved the policy under D-067. If PaintSwitch later enables Google Signals, Ads linkage, or any feature that shares data for targeted advertising, that would contradict the existing "No sale or targeted advertising" section and would need its own decision and Privacy Policy revision.
  - **Supersedes:** None. Extends D-067 (attorney-approved Privacy Policy) with a vendor-disclosure update; does not reopen or replace that approval.

## D-070 — Homepage DMV title/description, city-page → guide links, and service-areas `areaServed` schema

- **Date:** 2026-09-06
- **Status:** Confirmed
- **Decision:** (1) The homepage `<title>` changes from "Request a Painting Quote | PaintSwitch" to "DMV Painters: Interior, Exterior & Cabinet | PaintSwitch", with a matching meta description naming the four services and the DMV; Open Graph and Twitter titles follow. The owner asked that the title capture the DMV area rather than name individual states. (2) The shared city-page component gains one page-local line, "Read the [City] painting guide," linking each city page to its matching city guide. (3) `/service-areas` carries a `LocalBusiness` JSON-LD block with `areaServed` listing the ten cities that page visibly lists; `sameAs` is deferred until GBP/social profile URLs exist. The owner also confirmed `(571) 565-9491` as the real business phone number, superseding older "no phone number" status notes.
  - **Reason:** Owner approval in the 2026-09-06 session, following the SEO review in `docs/SEO_BUSINESS_PLAN.md`: the homepage previously targeted no service or place keyword, city guides were reachable only from the hub and sitemap, and the ten-city service area had no schema support anywhere.
  - **Consequences:** Visible copy changes only on city pages (one link line) and metadata; D-063 guardrails unchanged. `areaServed` appears only where the cities are visible, not on individual city pages, whose tests still forbid it. Existing test coverage pins the `Virginia painters` keyword and DMV market copy; both retained.
  - **Supersedes:** The "no phone number" statements in `DEVELOPMENT_STATUS.md` dated 2026-08 and earlier, as they relate to the published contact number.

## D-071 — Photo-use notice on proposals and work orders instead of per-customer photo approval

- **Date:** 2026-09-06
- **Status:** Confirmed
- **Decision:** PaintSwitch will not ask customers to approve marketing use of project photos job by job. Proposals and work orders will carry a standing notice that completed work may be photographed for the portfolio, website, and marketing, with no customer name, address, or identifying details published, and a plain opt-out available before work begins. Draft wording is in `docs/CITATION_SOCIAL_COPY_DRAFTS.md`.
  - **Reason:** Owner preference stated in the 2026-09-06 session; a notice is lighter than an approval step and still makes the practice clear to customers before work starts.
  - **Consequences:** Real project photos may be published to Google Business Profile, the website, and social accounts once the notice is in the proposal/work-order templates. D-058 still governs on-site imagery (real project images labeled as such; no stock or generated imagery passed off as customer work) and D-066 still bars publishing addresses. Wording has not been reviewed by counsel; the D-067 attorney review covered the website Privacy Policy and Terms, not proposal documents.
  - **Supersedes:** The plan's original request for a per-customer photo-permission step (`docs/SEO_BUSINESS_PLAN.md` §9, item 4).

## D-072 — City x service landing pages for Alexandria and Arlington; phone number added to meta descriptions site-wide

- **Date:** 2026-09-06
- **Status:** Confirmed
- **Decision:** Following a competitive SEO review (jccustomva.com and other Alexandria-area painters), added eight new pages combining city and service intent for the two highest-priority cities (D-062/D-063): `/alexandria-va-{interior,exterior,cabinet,commercial}-painting` and `/arlington-va-{interior,exterior,cabinet,commercial}-painting`. Each page follows the exact D-063 guardrails already governing city and service pages (no pricing, no license/EPA/insured/top-rated claims, schema matching only visible facts, existing global design reused via a new shared `CityServicePage` component). Content is unique per page, drawn from the same source-backed local facts already used on each city's landing page and guide, applied specifically to the one service in question, plus a full quote-request form. Linked from a new section on `/service-areas` and from each page back to its city page, service page, city guide, and cost guide. Also added the published phone number, `(571) 565-9491`, to the meta description of the homepage, all ten city pages, and all four service pages, matching the "phone number in the meta description" pattern observed on competitor sites and improving name-address-phone consistency for local SEO.
  - **Reason:** Owner-approved based on the SEO review finding that competing city painters rank city+service combination pages (e.g. CertaPro's `/alexandria/exterior-painting-services/`) that PaintSwitch did not have, and that competitor meta descriptions surface a phone number to improve click-through.
  - **Consequences:** Adds 8 new indexable, tested routes; `sitemap.xml` and `/service-areas` updated. No shared component used elsewhere (`city-landing-page.tsx`, `service-page.tsx`) was modified. All existing descriptions remain under the 154-character limit used by the test suite. Does not extend this pattern to the other eight cities; that would need its own follow-through pass if wanted.
  - **Supersedes:** None.

## D-073 — Remove the customer-facing chatbot from the website; cost-driven reversal of D-052/D-053/D-054/D-059

- **Date:** 2026-09-15
- **Status:** Confirmed
- **Decision:** The `Switch bot` GoHighLevel Conversation AI chat widget is removed from the live website. `HighLevelChatWidget` (`src/components/highlevel-chat-widget.tsx`) is deleted, its import and render call removed from the homepage, and the Content-Security-Policy conditional that added the LeadConnector widget/services/static origins only when the widget was enabled is removed entirely, since no page embeds it anymore. This does not touch lead delivery, which uses a separate server-side connection to the GoHighLevel REST API (`src/lib/ghl-client.ts`) unaffected by the chat widget's client-side script and CSP entries.
  - **Reason:** Owner decision on cost grounds. The chat feature runs on GoHighLevel's "AI Employee Unlimited" add-on, billed separately from the base "HighLevel Starter" subscription that the lead-generation pipeline (CRM, pipeline, workflows) depends on (see `DEVELOPMENT_STATUS.md`, 2026-08-06 entry: Starter $97/month, AI Employee Unlimited an additional $97/month after its trial). The owner judged the AI Employee cost not worth it and asked to remove the chatbot.
  - **Consequences:** This reverses D-052 (chatbot confirmed), D-053 (Live Chat/behavioral controls), D-054 (Switch bot identity), and D-059 (chatbot bundled into the full-design launch) — the customer-facing chatbot is no longer part of the live site. **Removing the website embed alone does not cancel the GoHighLevel subscription charge.** The owner still needs to cancel or downgrade the "AI Employee Unlimited" add-on inside GoHighLevel (Settings → Subscription/Billing) to stop the recurring charge; the base "HighLevel Starter" subscription must stay active, since it is what runs lead delivery, the CRM pipeline, and the owner-notification workflow. **Not resolved in this decision:** the Privacy Policy (`src/app/privacy/page.tsx`) still discloses the "Switch bot" chat by name (the live-chat data-collection paragraph and the AI-disclosure paragraph) — that page was part of the D-067 attorney review, so its wording was intentionally left unchanged pending explicit owner direction rather than edited silently alongside this code change. If the chatbot is not coming back, that disclosure should be revised or removed in a follow-up pass.
  - **Supersedes:** D-052, D-053, D-054, and the chatbot-inclusion portion of D-059. Does not affect D-067 (attorney-approved Privacy Policy and Terms) or lead-delivery decisions (D-018/D-023/D-024/D-025/D-030 etc.).

## D-074 — Start paid Google Ads: pay-per-lead campaign for interior painting in five Northern Virginia cities

- **Date:** 2026-11-20
- **Status:** Confirmed
- **Decision:** The owner approved paid advertising on Google and submitted the first campaign himself on 2026-11-20. It is a Performance Max campaign with pay-per-lead goals in a new PaintSwitch Google Ads account (ID `443-423-2109`): phone-call leads and message leads to (571) 565-9491; Painter category only with the "Paint indoors" and "Door painting" service types; locations Alexandria, Annandale, Arlington, Falls Church, and Springfield, Virginia; one callout, "Free In Home Estimate"; an average daily budget of $18.00. Outdoor painting, cabinet painting, the General contractor and Handyman categories, every Maryland location, and Washington, DC were turned off for this campaign. The owner confirmed in chat that estimates are free and done in person and that the ads make no "licensed and insured" claim.
  - **Reason:** Owner decision to start generating leads through paid search now, choosing pay-per-lead so that spend follows calls and messages instead of clicks, and limiting the first campaign to Virginia so no budget is spent out of state.
  - **Consequences:** Paid promotion is now on. Statements elsewhere in the canonical documents that ads and active promotion are off, or that paid search is only **Proposed**, are out of date from this date and should be repaired in a documentation pass (`SEO_BUSINESS_PLAN.md`, `CITATION_SOCIAL_COPY_DRAFTS.md`, `LAUNCH_CHECKLIST.md` LC-END-006, and the D-061 paid-traffic note in `README.md`). Google charges per valid call or message, so (571) 565-9491 must be answered and its texts read during the posted hours; replying by hand to a texted lead is not automated customer SMS and D-042 is unchanged. The campaign's ads are assembled by Google from the Google Business Profile, so the paid-search ad copy drafts in `CITATION_SOCIAL_COPY_DRAFTS.md` remain **Proposed** and unused. The Ads account was created under the same Google login that manages the Business Profile, and its payments profile is an individual profile in the owner's name; under D-001 no Jen Contracting name may be placed on the payments profile, advertiser verification, or any ad. No new-advertiser promotional credit was available on the account when checked after submission. Google's lead and cost figures shown at setup were estimates, not results. This decision does not approve a Search campaign, Maryland or DC advertising, remarketing, or any claim not already approved; a Search campaign plan exists in draft only.
  - **Supersedes:** The paid-traffic-off portions of D-053/FR-033 (already moot after D-073) and D-061, and the **Proposed** status of starting paid search. Does not change D-001, D-042, D-062/D-063, D-065, or D-068(E).

## D-075 — Ad conversion measurement through the existing Google tag; Privacy Policy advertising section revised

- **Date:** 2026-11-20
- **Status:** Confirmed
- **Decision:** PaintSwitch may measure which quote requests and phone-number taps follow a Google advertisement, on a measurement-only basis. The website sends two anonymous events through the Google tag already installed under D-069: `generate_lead` after a quote request is accepted, and `phone_click` when a visitor taps a PaintSwitch phone link. Only the event name is sent; no form value or other personal information is included. No remarketing or advertising audiences, no enhanced conversions, and no Google Signals are enabled. The separate Google Ads tag container offered during account setup (`GTM-PTLQ8GJN`) is not installed, so each page keeps a single Google tag. The Privacy Policy gains a Google Ads service-provider line and one added paragraph in the "No sale or targeted advertising" section describing this measurement, and its effective date moves to November 20, 2026. The Content-Security-Policy now admits the Google tag's script, image, and connection hosts; frames stay blocked.
  - **Reason:** After D-074 the owner approved ads and directed that the Privacy Policy section be changed. D-069 recorded that any Ads linkage would need its own decision and a Privacy Policy revision; this is that decision.
  - **Consequences:** The existing commitments stay in the policy unchanged: PaintSwitch does not sell or rent lead information, does not share it for targeted advertising, and does not build advertising audiences from it. The revised wording was drafted for the owner's review in the pull request that carries this entry and **was not re-reviewed by the attorney who approved the policy under D-067**; the owner may want that review, because Google's measurement sets advertising cookies. Before this change the Content-Security-Policy listed no Google host, so the D-069 Google Analytics script was not permitted to load by the site's own policy; whether Analytics has been collecting data in Production was not verified and should be checked after deployment. Still to do in the Google accounts, with owner approval, before any conversion is counted in Google Ads: connect the existing Google tag to the Ads account and create the two conversion actions from these events. The live pay-per-lead campaign (D-074) does not depend on any of this; it is needed for a future Search campaign. Enabling remarketing, audience sharing, enhanced conversions, or Google Signals later would contradict the policy and needs a new decision. The Privacy Policy still describes the removed `Switch bot` chat (see D-073); that text was left untouched here.
  - **Supersedes:** The "no Ads linkage" limit recorded in D-069's decision and consequences, only to the extent of the measurement described here. Extends D-067 with an owner-directed revision; does not replace that approval.

## D-076 — Ad schedule limited to answered hours; `Locally Owned` callout approved; attorney review of D-075 wording declined

- **Date:** 2026-11-20
- **Status:** Confirmed
- **Decision:** (A) The pay-per-lead campaign runs only Monday through Saturday, 8:00 AM to 5:30 PM Eastern, matching the hours published on the Google Business Profile. The setting was saved in Google Ads on 2026-11-20; before that the campaign was set to run all day. (B) The owner approved `Locally Owned` as an ad callout. (C) The owner declined attorney review of the D-075 Privacy Policy wording and directed that the change be merged; pull request #21 was merged and deployed to Production on 2026-11-20.
  - **Reason:** Google charges for each valid call or message, so ads should run only when the phone is answered. The owner confirmed PaintSwitch is locally owned.
  - **Consequences:** Google Ads reported that it could not read business hours from the Business Profile, so the schedule was entered as custom hours and must be changed by hand if the published hours change. Auto-applied recommendations were checked and are off (none selected). The `Locally Owned` callout still has to be added to the campaign's assets. **TBD:** the owner asked for the ads to say 10 years in business. That figure was not applied, because PaintSwitch's own documents describe a new business and the site states painting experience differently ("over 25 years of painting experience" on the homepage and more than 15 years for the crew lead on the team page). The owner needs to confirm whether a number describes the business or the crew's experience before any years claim is published; an unsupported years-in-business claim would be an invented trust claim of the kind D-063 rejects. Message leads remain on; whether texts to (571) 565-9491 are read quickly enough to keep them is also **TBD**.
  - **Supersedes:** Nothing. Extends D-074 and D-075.

## D-077 — Experience callout wording settled; sitelinks and callouts added; Ads account switched to Expert Mode

- **Date:** 2026-11-20
- **Status:** Confirmed
- **Decision:** (A) The owner clarified that the years figure describes painting experience, not the age of the business, and approved 25 years. The ad callout is `25+ Years Experience`, matching the homepage statement "over 25 years of painting experience". No years-in-business claim is made. (B) The owner approved switching the Google Ads account from Google's simplified mode to Expert Mode so assets and settings can be edited. (C) Account-level callouts added: `Locally Owned`, `25+ Years Experience`, `Free In-Home Estimates`. (D) Account-level sitelinks added: `Free Estimate` (`/#quote`), `Interior Painting` (`/interior-painting`), `How It Works` (`/#how-it-works`), `About PaintSwitch` (`/about`). (E) The owner confirmed texts to (571) 565-9491 are read, so message leads stay on.
  - **Reason:** Resolves the two items D-076 left **TBD** and applies the callout D-076 approved.
  - **Consequences:** All seven assets showed `Pending, Under review` in Google Ads when added, so none was verified as serving. The `Free Estimate` sitelink reads "Free and done in person." and makes no response-time promise, consistent with D-059. After the switch, campaign diagnostics showed `Eligible (Learning)` with no issues, and the two pay-per-lead goals showed `Awaiting conversions`. **Not done:** website conversion actions for `generate_lead` and `phone_click` were not created in Google Ads; they are needed for a future Search campaign, not for the pay-per-lead campaign. Account-level negative keywords and page exclusions were not added. If the homepage experience statement changes, the callout must change with it.
  - **Supersedes:** The **TBD** years claim and message-lead question in D-076.

## D-078 — Google Ads account added as a second destination on the existing Google tag; quote form to be counted as a secondary lead

- **Date:** 2026-11-21
- **Status:** Confirmed
- **Decision:** The owner approved connecting the website's existing Google tag to Google Ads account `443-423-2109` in code, so a quote request can be counted in Google Ads. `src/app/layout.tsx` adds `gtag('config', 'AW-18587255883')` to the existing tag snippet and, ahead of it, `gtag('set', 'allow_ad_personalization_signals', false)`, which is Google's documented way to switch off remarketing data collection for every product on the tag. No second tag script is loaded and the Ads container `GTM-PTLQ8GJN` is still not installed. The quote form (`generate_lead`) is to be created in Google Ads as a **secondary** conversion action, so it is counted without changing how the pay-per-lead campaign bids or bills.
  - **Reason:** The Google Ads setup screen on 2026-11-20 showed the Google tag as "Not installed yet" and offered only one Analytics property to link, named for Jen Contracting. Linking that property would be the wrong business and would tie PaintSwitch to Jen Contracting inside the account, so it was not linked. The PaintSwitch Analytics property could not be reached from the Ads login. The owner chose the code route.
  - **Consequences:** This completes the "connect the existing Google tag to the Ads account" step D-075 left open and stays inside the D-075 boundary: the same two anonymous events, event name only, no form data, no enhanced conversions, no audiences. Ad personalization signals are switched off for the Ads destination so the tag is not used for remarketing; any remarketing or audience use still needs a new decision and a Privacy Policy revision. The Privacy Policy wording from D-075 already describes this measurement and was not changed. Which login owns the PaintSwitch Analytics property (`G-LEKK2Q0XJ0`) is **not verified**. `phone_click` is not being created as a conversion action under this decision. **Update, same day:** the conversion action `Quote request form` (goal `Submit lead form`, count one per click, value 1 USD, enhanced conversions not configured) was created in Google Ads. Google's automatic form detection was not used because it cannot tell an accepted request from a failed one; instead `src/lib/measurement-events.ts` sends Google's event snippet (`AW-18587255883/b5Z2CKrui70dEMuIjJ9F`) only after a quote request is accepted. Google Ads did not allow the action to be created as secondary: that option was disabled, and the screen stated that `Submit lead form` is not an account default goal, so the action is optimized for and counted only in campaigns that use that goal. The pay-per-lead campaign does not use it. **Correction, same day:** the first version set `allow_ad_personalization_signals: false` inside the Ads `config` call only. A check of the live homepage showed the tag still sending remarketing requests marked `npa=0` (`/rmkt/collect`, `/pagead/1p-user-list`), which is outside the D-075 boundary. The setting was moved to the global `gtag('set', ...)` form shown in Google's help page. Enhanced conversions were offered pre-checked on the final Google Ads setup screen and were switched off before finishing. The Google tag library also fetches a second copy of itself for the Ads destination (`gtag/js?id=AW-18587255883`); the page source still contains one tag snippet.
  - **Supersedes:** Nothing. Extends D-075.

## D-079 — Daily keep-alive for the lead-state database

- **Date:** 2026-11-21
- **Status:** Confirmed
- **Decision:** The owner approved a small daily automatic check that keeps the Free Upstash for Redis database from being archived for inactivity. `vercel.json` schedules Vercel Cron to call `GET /api/keep-alive` once a day at 09:17 UTC. The route writes one timestamp under the key `ps:keep-alive:v1` with a seven-day expiry and returns only `{ ok: true }` or `{ ok: false }`. It reads and writes no lead data.
  - **Reason:** On 2026-11-21 the Production quote form was found failing closed because the database had been archived for inactivity (see `DEVELOPMENT_STATUS.md`). Upstash documents that Free databases are archived after a minimum of 30 days of inactivity and that warning emails are sent first. A database used only when a lead arrives can sit idle that long.
  - **Consequences:** The route is public unless a `CRON_SECRET` environment variable is added in Vercel; when that variable exists the route accepts only Vercel Cron's matching bearer token. **No `CRON_SECRET` is set as of this decision**, so anyone who finds the address can trigger one small write per request, which is the same kind of cost any request to `/api/leads` already causes. Adding the variable is the owner's step because it is a secret. The keep-alive does not alert anyone when it fails; a failed run appears only in Vercel's cron logs. Where Upstash's warning emails were sent before the archival was **not verified**. Vercel Cron runs on Production deployments only. This does not change the lead form, validation, rate limit, or GoHighLevel delivery.
  - **Supersedes:** Nothing. Resolves the **Proposed** keep-alive noted in `DEVELOPMENT_STATUS.md` on 2026-11-21.

## D-080 — Search campaign published paused; cabinet searches excluded; ad schedule, negatives, and campaign-only location set

- **Date:** 2026-12-01
- **Status:** Confirmed
- **Decision:** The owner approved publishing a Google Search campaign in Ads account `443-423-2109` and pausing it at once, so that items Google does not allow on an unpublished draft could be set before any ad runs. In chat on 2026-11-30 and 2026-12-01 the owner directed or approved the following. (A) Publish `Search - Interior Painting - Alexandria 15mi` and pause it. (B) Keep cabinet painting out of this campaign: no cabinet keywords, no cabinet ad group, and cabinet terms added as negative keywords. PaintSwitch still offers cabinet painting. (C) Run ads from 8:00 AM to 6:00 PM Eastern. (D) Leave Google Ads call reporting and call recording on. (E) Leave the `25+ Years Experience` callout worded as approved in D-077. (F) Use a campaign-level location asset for PaintSwitch only, leaving the account-level Business Profile link in place. (G) Add a starter negative keyword list. (H) Run one labeled test quote request on Production to check the Google Ads conversion. The owner stated that he answers calls to (571) 565-9491.
  - **Reason:** The owner wants leads from paid search for PaintSwitch. The earlier pay-per-lead campaign was paused on 2026-11-29 because Google required business verification that an unregistered business could not complete.
  - **Consequences:** The campaign was published on 2026-12-01 at about 9:25 PM Eastern, outside its ad schedule, and paused within about a minute; Google Ads showed 0 impressions and `Paused`. Settings as published: Search Network only, with Search Partners and Display off; location 15 miles around Alexandria, VA, presence only; goal `Submit lead forms`; bidding Maximize clicks with a $12.00 maximum cost-per-click limit; $20.00 average daily budget; ad schedule all days 8:00 AM to 6:00 PM; one ad group with 36 phrase- and exact-match keywords and one responsive search ad pointing to `/interior-painting`; call asset (571) 565-9491. The shared list `PaintSwitch - Starter negatives` (52 terms, including `cabinet`, `cabinets`, `cabinetry`, `cupboard`, `cupboards`) is applied to this campaign. The location group `CPL location group for PaintSwitch` (1 location) is attached at campaign level. Its single location was identified by the group's name only and was not opened and checked. Under D-001 this matters: the account-level Business Profile link selects all locations on the owner's Google login, which include Jen Contracting listings, and those must not appear on a PaintSwitch ad. The pay-per-lead campaign still uses its own location group and remains paused. **Still open before the campaign is enabled:** see the **TBD** items below.
  - **TBD:** (1) **Resolved 2026-12-01:** the 15-mile radius reaches Washington, DC and part of Maryland, and the owner confirmed that this campaign should advertise in both. D-074's Maryland and DC exclusion applied to the pay-per-lead campaign and is not carried into this one. (2) **Resolved 2026-12-01:** the owner directed that the ad description "We reply within 24 hours to schedule your visit" be removed. It now reads "Tell us about your rooms and project. We review every request and follow up.", which follows the website's confirmation wording and makes no response-time promise; the replacement sentence was written by the assistant and the owner has not reviewed it. A matching callout and sitelink line added on 2026-12-01 were removed the same day. (3) **Resolved 2026-12-01:** the owner approved the callouts `Walls, Ceilings & Trim` and `Clean, Tidy Job Sites`; kept the `Painting Guides` sitelink (to `/guides`), saying he wants a quote form added at the end of each guide page; and directed that the `Areas We Serve` sitelink say the DMV area and drop "See if we cover your neighborhood". It now reads "Serving the DMV area" / "Virginia, Maryland and DC"; the second line was written by the assistant because Google requires both description lines. Later the same evening the owner approved the remaining sitelinks, `Request a Free Estimate` ("Tell us about your rooms" / "Free and done in person") and `Meet Our Team` ("25+ years combined experience" / "Local, Latino-owned painters"), and confirmed the guide-page quote form, which is recorded in D-081. Campaign-level sitelinks take the place of the four account-level sitelinks approved in D-077 for this campaign. (4) **Resolved 2026-12-01:** the owner confirmed that this campaign runs on Sunday too, so the schedule stays all days, 8:00 AM to 6:00 PM. D-076's Monday-through-Saturday schedule applied to the pay-per-lead campaign. (5) **Resolved 2026-12-01:** the owner approved splitting the ad group and approved the second group's ad with two directions: remove the headline `Interior & Exterior Painting` because exterior work is not being advertised in winter, and land on the homepage. The campaign now has two ad groups. `Ad group 1` keeps 22 interior keywords active, the original ad, and `/interior-painting`; its 14 general keywords were paused, not removed, because Google Ads removal is permanent. `General Painters` holds those 14 general keywords with one responsive search ad pointing to `https://www.paintswitch.com/`, display path `house/painters`, 15 headlines and 4 descriptions using only approved claims. `Interior House Painting`, a headline from the first ad, took the place of the removed headline; the owner did not review that substitution. The ad's fields were prefilled by Google with AI-written text, which was replaced in full before saving. The campaign stayed paused throughout. (6) **Resolved 2026-12-01:** the owner approved counting phone calls as leads for this campaign. Its conversion goals were changed from account-default to campaign-specific: `Submit lead forms` and `Phone call leads`. (7) **Added 2026-12-01:** the owner said no exterior work should be advertised during winter and approved adding `exterior`, `outdoor`, and `outside` to the shared negative list, which now holds 55 terms. This is seasonal; the three terms should come off when exterior work is advertised again. PaintSwitch still offers exterior painting.
  - **Supersedes:** The statement in D-074 that a Search campaign is not approved. Does not change D-001, D-075, D-077, or D-078. D-076's schedule applied to the pay-per-lead campaign and is not changed by this entry.

## D-081 — Quote request form added to the end of every guide page

- **Date:** 2026-12-01
- **Status:** Confirmed
- **Decision:** The owner approved adding the quote request form to the end of each guide page, so a visitor who arrives on a guide, including from the `Painting Guides` ad sitelink kept under D-080, can request a quote without leaving the page. The form is the same `QuoteRequestForm` used on the homepage, service pages, and city pages. It appears on the five topic guides, the ten city painting guides, and the `/guides` index.
  - **Reason:** The owner chose to keep the `Painting Guides` sitelink on the Search campaign and said each guide page should end with a form. Before this change the guide pages offered only text links to a service page.
  - **Consequences:** `src/components/quote-request-section.tsx` holds the section, with the heading, supporting line, and disclaimer copied unchanged from the homepage quote section; no new claim or copy was written. `src/components/legal-page.tsx` gains an optional `afterContent` slot that guide pages pass; Privacy and Terms do not pass it and show no form. Each guide page keeps its existing closing text link. A quote request sent from a guide page goes through the same `/api/leads` route and fires the same D-075/D-078 measurement events as the homepage form. The guide pages include a cabinet cost guide; D-080 keeps cabinet searches out of the Search campaign, but a visitor can still choose cabinet painting in the form, which is unchanged. **Not verified:** how the section looks in a browser at phone and desktop widths, and a live submission from a guide page. Both should be checked on the Vercel Preview before merging.
  - **Supersedes:** Nothing. Extends D-080.

## D-082 — Search campaign enabled; phone number and call headline kept

- **Date:** 2026-12-02
- **Status:** Confirmed
- **Decision:** In chat on 2026-12-02 the owner said to turn on `Search - Interior Painting - Alexandria 15mi`. The same day he said a quote-form lead matters more to him than a call, was offered the choice of removing the call asset and the `Call PaintSwitch Today` headline, and chose to leave both as they are. He also said the campaign runs without image assets for now.
  - **Reason:** Every **TBD** item in D-080 was resolved on 2026-12-01 and the owner wants leads from paid search.
  - **Consequences:** The campaign was enabled on 2026-12-02 at about 8:05 PM Eastern, outside its 8:00 AM to 6:00 PM schedule, so the first ads can show on 2026-12-03. Google Ads showed the campaign as `Eligible (Learning)` and both responsive search ads as `Eligible`. No setting, keyword, ad, or asset from D-080 was changed: $20.00 average daily budget, Maximize clicks with a $12.00 maximum cost-per-click limit, goals `Submit lead forms` and `Phone call leads`, call asset (571) 565-9491. Before enabling, the `Quote request form` conversion action was rechecked and showed `Awaiting conversions`, no longer `Misconfigured`. Google Ads rates the `Ad group 1` ad strength `Poor` and the `General Painters` ad `Excellent`; the owner has not been asked to change the first ad. The pay-per-lead campaign stays paused. No image asset or business logo is attached; a square logo version needs the owner's sign-off before it is uploaded.
  - **Supersedes:** The paused state recorded in D-080. Does not change any other part of D-080 or D-001, D-075, D-077, D-078, D-081.

## D-083 — Post-launch audit: three unapproved assets paused; interior ad wording updated; no Spanish ads

- **Date:** 2026-12-02
- **Status:** Confirmed
- **Decision:** After the campaign was enabled (D-082) the owner asked for an audit of `Search - Interior Painting - Alexandria 15mi`. In chat on 2026-12-02 he approved: (A) pausing the campaign-level sitelinks `Exterior Painting` and `Cabinet Painting`; (B) three wording changes to the `Ad group 1` responsive search ad; and he declined Spanish-language ads.
  - **Reason:** The audit found three enabled campaign-level assets that contradict earlier owner decisions. The `Reply Within 24 Hours` callout was still attached and enabled, although D-080 **TBD** (2) records it as removed on 2026-12-01; that record was wrong. The two sitelinks were never reviewed by the owner; Google Ads shows them added on 2026-12-01 at 10:31 PM Eastern, the minute the `General Painters` ad group was created, so they most likely came from Google's suggested assets. They conflict with D-080 (B) (no cabinet in this campaign) and D-080 **TBD** (7) (no exterior advertising in winter). Google Ads rated the `Ad group 1` ad strength `Poor`.
  - **Consequences:** All three assets were paused, not removed, on 2026-12-02 between about 8:30 PM and 8:45 PM Eastern. The callout was paused before the owner's reply because he had already directed its removal on 2026-12-01; the sitelinks were paused after his approval. The campaign had 0 impressions and was outside its ad schedule the whole time, so none of the three was shown. In the `Ad group 1` ad, the headline `Fresh Paint, Fresh Space` became `Interior Painters Near You`, the headline `Clean, Careful Painters` became `Interior Painting Services`, and the fourth description became "Interior painters serving Alexandria and the DMV. Request your free in-person estimate." (87 characters). The editor showed ad strength `Excellent` before saving; after saving the ad showed `Eligible` with strength `Pending`. The audit also confirmed: 36 active keywords all `Eligible`; phrase and exact match only; broad match, AI Max, and automatically created assets off; Search Network only; 15 miles around Alexandria, VA. **Not verified:** which address the campaign-level location group shows, because Google Ads lists it only after it has served; under D-001 it must be checked after the first impressions. The ad editor states that until an approved business name is added, the campaign runs with a placeholder name created from the URL. The four account-level sitelinks approved in D-077 are still enabled and appeared in the ad preview alongside the campaign-level ones.
  - **Supersedes:** The statement in D-080 **TBD** (2) that the matching callout was removed on 2026-12-01, and the statement in D-082 that no asset differed from D-080 at launch. Does not change any other part of D-080 or D-082.

## D-084 — Microsoft Clarity added to the website; Privacy Policy disclosure drafted

- **Date:** 2026-12-02
- **Status:** Confirmed
- **Decision:** In chat on 2026-12-02 the owner supplied the Microsoft Clarity tracking script for project `zea0hw61uu` and said to add it. Clarity records session recordings and heatmaps. This carries out the Clarity half of `LC-SEO-008`, which calls for a matching Privacy Policy vendor disclosure in the D-069 pattern.
  - **Reason:** The owner wants to see how visitors, including visitors from the D-080 Search campaign, use the site.
  - **Consequences:** `src/app/layout.tsx` loads the owner's script once, after the page is interactive. `next.config.ts` admits `https://*.clarity.ms` and `https://c.bing.com`, the hosts Microsoft lists for a site with a Content-Security-Policy, for scripts, images, and connections; frames stay blocked. The quote request form carries `data-clarity-mask="true"` so its contents are masked in recordings. The Privacy Policy gains a Microsoft Clarity service-provider line and its effective date moves to December 2, 2026. **Conflict the owner must weigh:** Microsoft's own sample disclosure says Clarity data is used for site optimization, fraud and security purposes, and advertising, and that Microsoft also collects and uses the data. The policy's "No sale or targeted advertising" section commits that PaintSwitch does not share beta lead information for targeted advertising. With the form masked, Clarity should not receive the lead details a visitor types, but it does receive browsing behavior and sets Microsoft cookies. The drafted line states this plainly. The owner was shown this conflict and three wording options on 2026-12-02 and chose the shorter line that keeps the same facts: "Microsoft Clarity records how visitors use the site (clicks, scrolling, page views) so PaintSwitch can improve it. Microsoft sets cookies and may use this data for its own purposes, including advertising. The Request a Quote form is masked." The wording was written by the assistant and **was not reviewed by the attorney who approved the policy under D-067**. The site shows no cookie notice or consent prompt; none was added. **Not verified:** that Clarity receives data in Production, and that the form is masked in an actual recording; both need a check in the Clarity dashboard after deployment. Bing Webmaster Tools, the other half of `LC-SEO-008`, is not done.
  - **Supersedes:** Nothing. Extends D-069 and D-075 with a third measurement vendor.

## Proposed decision candidates

The following are not decisions. They remain **Proposed** and are tracked in `OPEN_QUESTIONS.md`:

- **Proposed:** Use the confirmed customer-facing chatbot to guide quoting.
- **Proposed:** Photo uploads during quoting.
- **Proposed:** Customer scheduling mechanics, deposits, automated follow-up, detailed conversion behavior beyond the approved beta source attribution, and human handoff. GoHighLevel and CRM integration are Confirmed under D-014, but detailed configuration and workflows remain TBD or Proposed as labeled.
- **Proposed:** Homepage calls to action such as “Get My Price” and “No phone call required.”
- **Proposed:** Unapproved pricing figures and policies tracked only in `OPEN_QUESTIONS.md`.
