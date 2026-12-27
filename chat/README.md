# W8 • Labubu Chat

The root page opens a blank conversation with a text composer. It has no quiz, suggested answers, scores, mandatory questions or forced ending. The previous reflection prototype in the w8 directory is not loaded by this entry point. The deployed W8 logo remains in use.

- Send via the arrow or Enter. Shift+Enter inserts a line break and composition events preserve Chinese IME input.
- The guide remembers the active conversation, supports Chinese and English, and searches up to three relevant items from 330 bilingual project notes. Notes were extracted from the author's public sophe0224-bot/bella repository, app/labubu-text-base.json. They are background material, separate from the survey sample.
- The local topic rules handle conversation and common follow-ups. When an English text model is already available through the browser LanguageModel API, it can generate some replies. There is no API key, model download, external chat service or automatic message upload. A timeout or unsupported device returns the local reply. The guide has limited coverage and can misread intent.
- Look back quotes the conversation. Save chat downloads the messages as plain text. Reset and refresh remove the conversation. Usage counters retain the existing 20-message UTC limit with a seven-minute refill period. Clearing a chat does not renew the quota.
- Use Python 3 to run `python3 chat/export.py W8-Chat.html` at the repository root for a self-contained export. Open the export in a browser. Use `node chat/test.mjs` and `node chat/test.mjs W8-Chat.html` for script and event checks with a simulated DOM and mock on-device model. These tests do not check browser layout, native inference or usability.
