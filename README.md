# Hush the Logs

[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/dagedao/hush-the-logs/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/dagedao/hush-the-logs/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Fastest log secret redactor for the make.fun bounty "Fastest Log Secret Redactor: Mask PII & Keys".

`main.ts` (Node 22) reads the single `/input/<id>.in` log and writes `/output/<id>.out` with API keys replaced by `[KEY]`, then emails by `[EMAIL]`, then 16-digit card sequences by `[CARD]`, in that exact order, every other byte untouched.

The trick: every character the three patterns name is ASCII and no match contains non-ASCII, so the file is processed as latin1 (one byte = one char) instead of UTF-8. That skips UTF-8 decode/encode entirely, maps bytes 1:1 (accents, emoji and CR LF pass through byte-for-byte), and lets V8's regex engine do three whole-text `replace` passes — measured ~16% faster than the same program reading UTF-8 on the kit's 1.8 MB practice log (median 74 ms vs 90 ms in-process), byte-exact on all four public examples.

![results](screenshots/results.png)

MIT licensed.
