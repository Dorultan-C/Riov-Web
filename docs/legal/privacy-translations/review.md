# Self-review: Privacy Policy v2.5 in nl, pl, sv, cs, el

Date: 4 Dec 2026 (Europe/Madrid). Counsel could not be messaged (no SendToAgent) and Lingo was unreachable, so Grok Bot translated and self-reviewed against the German precedent (`/workspace/riov-legal/de_legal_pages/review.md`) and Counsel's earlier site reviews (`/workspace/riov-legal/<code>_marketing_site/review.md`).
This is NOT a lawyer's review. EUR-Lex (official GDPR text per language) refused automated fetches (HTTP 202 challenge, then timeout), so GDPR terms were checked from knowledge of the official Regulation wording, not against the live text. A native legal reviewer should confirm the "Verify" list at the end.

## Checks run (all pass)
`python3 check.py nl pl sv cs el` -> PASS, 0 FAIL, 0 WARN for all five (`checks/<lang>.txt`). Verified against English v2.5: 215 lines, same line types and headings, all links/emails/hosts, placeholders, numbers per section, tables/lists, bold/italic, do-not-translate names (Riov, App Store, Google Play, EU-US Data Privacy Framework, etc.), dates, no leftover English prose.

## Lessons from the German review, applied up front
- In-app UI labels stay English (the app only exists in en/es/ca/fr/it/ro/da): "Menu > Health data & privacy", "Share usage analytics", "Yes", "Delete Account".
- Translated app names carry the English label in brackets at first mention: "Mand (Basket)" etc., "(Settings)".
- No ambiguous sentence-initial pronoun for the App / usage analytics (subject named).
- Generic masculine; company name only "Riov".
- Proper names kept English (EU-US Data Privacy Framework, Google Ads Data Processing Terms).

## Findings and fixes (v1 drafts kept in `drafts-v1/`)
| # | Lang | Severity | Finding | Action |
|---|------|----------|---------|--------|
| 1 | pl | Low | §11 intro "Przysługuje Państwu prawo do:" + bullet "Praw cyfrowych ..." read as "right to rights" | Fixed: "Korzystania z praw cyfrowych wynikających z LOPDGDD, w tym wydania wskazówek ..." |
| 2 | el | Low-Medium | §11 intro "Έχετε το δικαίωμα:" + genitive bullets, and the digital-rights bullet "δικαίωμα ψηφιακών δικαιωμάτων" | Fixed: intro "Έχετε τα εξής δικαιώματα:", bullets in nominative (Πρόσβαση, Διόρθωση, Διαγραφή, Περιορισμός, Φορητότητα, Εναντίωση, Ανάκληση, Το δικαίωμα να μην υπόκεισθε..., Ψηφιακά δικαιώματα ...) |
| 3 | all | Info | No High/Medium legal-meaning issues found in the self-review (rights, legal bases Art. 6/9, retention, transfers, minors, authority and complaint sections follow the source clause by clause). | None |

## Deviations from the English source (deliberate; please confirm)
1. Preamble: the reference to the Terms carries a short clause saying the Terms are available in English only (e.g. nl "(Terms and Conditions, beschikbaar in het Engels)"). Reason: for these five locales the Terms stay English, so the translated policy must not imply a local Terms document. Remove if Cristian prefers a literal translation.
2. Register: formal for legal text: nl "u", pl "Państwo", cs "vy", el plural "σας"; sv uses "du" (normal in Swedish privacy policies). The site marketing copy is informal (je/ty/du/εσύ). Same split as German ("Sie" in the legal text, "du" on the site).

## Per-language notes
- nl: Verordening (EU) 2016/679 "AVG"; "Organieke Wet 3/2018" for LOPDGDD; "verwerkersovereenkomsten"; "standaardcontractbepalingen" (SCC); "verwerkingsverantwoordelijke"; "bijzondere categorieën persoonsgegevens"; "gezondheidsgegevens". Citations "art. 6 lid 1, onder b".
- pl: "RODO"; "szczególne kategorie danych"; "umowy powierzenia przetwarzania"; "standardowe klauzule umowne"; "Prezes UODO" is NOT named (source names AEPD only, nothing invented). Citations "art. 6 ust. 1 lit. b".
- sv: "dataskyddsförordningen (GDPR)"; "personuppgiftsansvarig"; "särskilda kategorier av personuppgifter"; "standardavtalsklausuler"; "IMY" not added (not in source). Citations "art. 6.1 b".
- cs: "obecné nařízení o ochraně osobních údajů (GDPR)"; "správce"; "zvláštní kategorie osobních údajů"; "standardní smluvní doložky"; "právo být zapomenut"; "obhajoba právních nároků". Citations "čl. 6 odst. 1 písm. b)".
- el: "Γενικός Κανονισμός Προστασίας Δεδομένων (ΓΚΠΔ)"; "υπεύθυνος επεξεργασίας"; "ειδικές κατηγορίες δεδομένων"; "τυποποιημένες συμβατικές ρήτρες"; "δικαίωμα στη λήθη"; LOPDGDD art. 32 "blocked" = "δεσμεύονται". Citations "άρθρο 6 παρ. 1 στοιχ. β)" (f = στ).

## Points for Cristian / a lawyer
1. Formal vs informal register (above). Default chosen: formal.
2. English-Terms clause (deviation 1).
3. The Privacy Policy will be local while Terms stay English. Earlier Counsel flags still stand: Greece (N. 2251/1994 art. 2(2)) and Poland/Czechia may require local-language consumer terms/information if the app is promoted there; a lawyer should confirm whether this applies to a Spain-based provider. Footer "Terms" keeps its "(in English)" label.
4. Side effect: `Contact.tsx` uses `privacyPath(lang)`, so the privacy link inside the contact-form note will now go to the local policy instead of the English one. Link target only; the contact-form wording (privacyNote / privacyLink / captchaConsent) is untouched and stays ON HOLD. Note nl `contact.privacyLink` is "Privacybeleid" while the page is "Privacyverklaring" (on hold, mismatch only).
5. el title "Πολιτική απορρήτου" (formal alternative "Πολιτική προστασίας προσωπικών δεδομένων"); Counsel previously kept the short form.
6. German-precedent questions still open for these languages: the "except where the law allows" licence sentence, AEPD as the only named authority (local authority also offered by wording), under-16 health-data consent point.
7. UI labels stay English until an app locale ships; then switch to the app's labels.
8. Verify with a native legal reviewer: nl "standaardcontractbepalingen"; pl "umowy powierzenia przetwarzania"; cs "obhajoba právních nároků"; el "δεσμεύονται" (blocked), "Οργανικός Νόμος" (Organic Law); Google terms link labels (nl "Servicevoorwaarden", pl "Warunki korzystania z usług", cs "Smluvní podmínky", sv "användarvillkor", el reCAPTCHA "Όροι χρήσης").
