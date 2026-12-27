# W8 reflection edition

This branch targets the GitHub Pages export that owns the w8-lab.com CNAME. The main branch has a separate, older interface. The Pages branch contains compiled assets. This edition uses the existing React runtime, W8 brand, base stylesheet, seven stages, product photos, and 100 English reference cards from that export. The page now loads readable modules through a static entry point. The old application bundle remains unreferenced. No edits to DNS or hosting are required.

## Try it locally

Serve the repository root with `python3 -m http.server 8000`. Open http://localhost:8000. No sign-in or remote API is needed. The checked-in app.js is ready to serve. For JSX edits, install `npm install --no-save --package-lock=false @babel/core@7 @babel/plugin-transform-react-jsx@7` locally and run `node w8/build.mjs`. Model, copy, knowledge and CSS edits need no build.

## Method and privacy

- Each selected option in model.js adds at most one mention. No step baseline, percentage, boost, inferred free-text score or synthetic activity figure is used. Choices and skips can be revised. Counts have different possible totals and do not estimate psychological strength.
- The provisional profile uses the most mentioned topics in stages 1–3. Ties are explicit. Changing an earlier selection clears the profile response. A rejected label is absent from the report.
- The numbers 114 and 2 are the researcher-provided survey and interview sample sizes. The examples are simulated. No claim about user testing or causal effects follows from these numbers.
- The chat guide uses local rules and retrieval. Chinese replies cover core topics through local templates. The original English cards are not a Chinese corpus. The creator spelling was checked against https://www.popmart.com/en-TH/ip/the-monsters/efc371ce-c7dc-4d71-a820-136113d96587 . Reference cards are background material, separate from the survey.
- No chat messages, ratings or notes are posted to an endpoint. Only usage counters persist. The guide respects the original per-browser 20 messages per UTC day and 7-minute refill after 1,000 tokens. A refill does not lift the daily cap. Counters do not block navigation.
- Feedback exports only the four ratings and optional comment. A participant may share the downloaded file with the researcher. There is no central database. Printing the report includes written reflection and purchase notes. Feedback and chat are excluded.

## Checks

Run `node w8/test.mjs` and `node w8/components.test.mjs` with Node 24. Both passed during development. The model tests cover 15,000 response patterns including skips, edits, ties, continuity, chat examples and limits. React element tests exercise English and Chinese flows, language switching, report, post-purchase notes, feedback isolation and reset. The tests mock hooks and events. They do not measure usability or verify browser layout.

Before promotion to gh-pages, check desktop and phone layouts, the print dialog, feedback download and public link from a signed-out browser. For the proposed pilot, invite 5–8 volunteers, ask each to explain one count and to change one answer, then record misunderstandings and design revisions separately from the original survey.

## Startup regression test

Run `node w8/mount.test.mjs` to mount the shipped React build in an in-memory DOM. It checks that the first screen renders, the loading notice is hidden, the event handlers reach the report and the report changes language. Pass the exported HTML path as an argument to run the same checks against its embedded module. The test uses the real renderer and a minimal DOM, without a graphical browser.
