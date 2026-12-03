# Cyfendry — Private Verification Checklist

Internal document. Every public claim is driven by `lib/company.ts`; items below
stay hidden or qualified until verified. Update the config, then redeploy.

## Company identifiers
| Item | Current value | Status | Action |
|---|---|---|---|
| Legal name | Cyfendry Group LLC | From brief | Confirm matches SAM.gov exactly |
| DBA | Crestwell Services | From brief | Confirm assumed-name certificate on file (Texas SOS / county) and that the DBA is listed on the SAM.gov entity record |
| UEI | HSM1K7XBW6M5 | Published (previously on site) | Confirm in SAM.gov; set `identifiers[].lastVerified` |
| CAGE | 1MZS1 | Published (previously on site) | Confirm in SAM.gov; set `lastVerified` |
| SAM.gov status | "Registered" shown | Not verified | Confirm Active + expiration date; set `samRegistration.lastVerified` / `expires`. Calendar the annual renewal |

## NAICS codes
Published (were listed on the previous site): 541512 (primary), 541511, 541611, 541690, 541990, 611430.
- [ ] Confirm each is listed in SAM.gov (Reps & Certs) and 541512 is primary.
- [ ] **541519** — candidate from brief; hidden until confirmed registered.
- [ ] 541513, 541330, 561311, 561320 — previously listed, removed from public view (not aligned with positioning). Decide whether to keep in SAM.
- [ ] 561720 Janitorial — shown on Crestwell site only. Confirm registered.

## Socioeconomic designations (all hidden)
- [ ] WOSB / EDWOSB — previous site claimed WOSB. Since Oct 2020 WOSB requires SBA certification (certify.sba.gov). Publish only with a current certification letter.
- [ ] Minority-owned (MBE) — requires third-party certification (e.g., NMSDC affiliate, NCTRCA/DFW). Publish only with certificate.
- [ ] Small business status — confirm SAM size representations per NAICS.
- [ ] HUBZone / 8(a) / SDVOSB — not claimed anywhere. Do not add without certification.
- Also review: the previous site called the firm "minority-led" and referenced "clearance pedigree" — removed.

## Leadership & credentials
- [ ] Add leadership profiles (`leadership[]`) with name, title, bio, *individual* credentials. Obtain consent to publish.
- [ ] Confirm team credentials list (CISSP, CISM, CISA, CDPSE, AIGP, CGRC, PMP) is accurate and current. Removed from public view: AWS, Security+, CCSP (unconfirmed which individuals hold them).
- [ ] Previous claims removed pending evidence: "12+ years", "1,500+ professionals trained", "85% pass rate", "$60M+ career value", "Fortune 500 discipline".

## Capabilities (proposed — validate delivery readiness)
Each area/service has a `published` flag in `lib/capabilities.ts`. Confirm you can staff and deliver each before keeping it public. Pay attention to:
- [ ] FedRAMP / CMMC language — ensure it describes *support*, not certified 3PAO/C3PAO status.
- [ ] Security control assessments — independent assessments may need assessor independence/credentials.
- [ ] Defense work involving clearances — no facility clearance is claimed.

## Past performance
- [ ] None published. Add to `pastPerformance[]` only with customer consent / releasable references.

## Capability statement
- [ ] Review the draft (set `CAPABILITY_STATEMENT_PREVIEW=true` on a Preview deployment, open `/government-contracting/capability-statement/document`). A draft PDF is provided with this handoff.
- [ ] When every item above it uses is verified, set `capabilityStatement.approved = true` and `lastReviewed`. Public download then activates automatically.

## Contacts & forms
- [ ] Optional dedicated procurement inbox (`company.procurementEmail`).
- [ ] Configure form delivery env vars in Vercel (see DEPLOYMENT.md). Without them, forms fall back to a pre-filled email.

## Crestwell link
- [ ] After Crestwell is deployed, set `NEXT_PUBLIC_CRESTWELL_URL` in this Vercel project to activate the link on /about/operating-divisions.
