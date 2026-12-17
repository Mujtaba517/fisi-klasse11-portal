# AP training integration

The #ap-training route mounts the same-origin ap-training.html client inside the existing portal. Existing authentication, lessons, mascot and videos are preserved. The client provides text questions, native tables/code, number/choice grading and open-response self-assessment.

Question collections remain on the existing owner-private ChatGPT Site. No exam pages, private question banks, answer keys or Drive inventory are included in this public repository. On first use, the learner selects Private Fragen verbinden, signs into the private source if needed and explicitly confirms transfer. The approved collection is passed directly between browser windows, validated and retained in account-scoped IndexedDB; it is not uploaded to GitHub or another server. The private source preserves its audience. A lost opener during initial sign-in requires selecting Connect again after sign-in.

The message receiver requires an exact source origin, the opened window identity and a one-time request nonce. The source bridge accepts only the production portal origin and transfers only known AP progress keys. Reference URLs are HTTPS only and all user-visible text is escaped. Question payload validation caps size, checks IDs/types/choice keys/hints/tables and rejects unsupported payloads. The source public client never fetches a public question-bank URL.

Responses are saved per portal account and bank. Existing preview progress is carried over on connection only when valid and no portal attempt exists. Shared browser storage is not encrypted; use the Remove AP Data action on shared devices. The service worker precaches the engine but does not cache private message payloads.

Answers remain hidden initially and after an incorrect answer. Two non-answer hint levels precede explicit model reveal. Correctly submitted closed answers may show an explanation. Merely submitting open text does not reveal the model. Time mode keeps hints/models unavailable until completion and uses a persisted absolute deadline.

The current private collection has 329 adapted exercises in 11 sets. Two 2022 WiSo sets and old-AO preparation remain incomplete, shown explicitly by the private collection. This is a self-study tool, not a proctored exam or official IHK grading.

Checks: node scripts/check-ap.cjs; node scripts/check-ap-bridge.cjs; existing learning/IHK checks. Test fixtures are self-authored and contain no private exam text.
