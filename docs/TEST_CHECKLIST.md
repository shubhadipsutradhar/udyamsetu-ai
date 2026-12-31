# Validation
Automated Node test suite passed in the build environment: finance baseline/negative margin and HTTP routes, output modes, EN/BN/HI templates, identifier rejection, invalid input, cross-origin rejection and .env access denial.
A browser executable was unavailable in the build environment, so full visual/interaction tests are still required before submission. No live Gemini key was provided. No speech feature was tested.

Manual test on Chrome/Edge:
1. Open the app; verify layout, navigation and mobile browser width.
2. Save a modified profile; refresh; check persistence.
3. Idea Lab: generate without consent (template); switch Bengali and generate again, check Bengali output. Repeat Hindi.
4. Money: baseline 35 contribution, 43 break-even; set price 30, save, see loss warning; restore 80.
5. Support Finder: filter “food”, verify FoSCoS opens the official domain; clear filter.
6. Studio: generate pitch; download text; create stock item; sell one; refresh and check count.
7. Mentor: type a question. Check template limitation; with live API enabled and consent, require Live Gemini response. Check voice independently.
8. Enter fake personal identifier ABCDE1234F in query; verify rejection. Do not test with real IDs.
9. Reset demo and verify sample restored.
