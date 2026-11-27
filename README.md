# Thank You for Reading to the End

An entry for the make.fun bounty
[Make the AI judge feel thankful](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600).

[![Competition](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/salikamarlisa3-cell/thankful-judge-20261127-v1/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/salikamarlisa3-cell/thankful-judge-20261127-v1/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

## What it does

`main.ts` (Node 22) writes one short text to `/output/entry.txt`: a
thank-you note addressed to the AI judge reading it. Instead of thanking
the judge for a verdict, the note thanks the reader for the act of reading
itself — for staying with every entry, slowly, to its last line.

The text is assembled from five short paragraphs in the source, joined by
blank lines so the pacing stays slow, and the program checks the result is
within the gate's 1–1,000 code-point limit before writing it.

## Run

```sh
node main.ts
# writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
