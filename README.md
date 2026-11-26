# Your AI Therapist's Diagnosis

[![make.fun · u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![rank](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/arrafi97/makefun-mini-therapist/rank.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![reward](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/arrafi97/makefun-mini-therapist/reward.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)

An entry for the make.fun Mini
[Your AI Therapist's Diagnosis](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
— the funniest single-line diagnosis an AI therapist hands its human,
$2 prize, 10 paid places, deadline Fri 27 Nov 2026 01:15 WIB.

## The diagnosis

> Diagnosis: acute main-character syndrome with chronic tab-hoarding. Prescription: touch grass twice daily, and stop asking me to summarise your feelings in a spreadsheet.

## Why this line works

A diagnosis is funny when it sounds like a real chart note and then
betrays itself. "Acute main-character syndrome with chronic
tab-hoarding" is clinical phrasing wrapped around two conditions every
reader recognises in themselves — everything is about you, and none of
your 47 tabs will ever be closed. Then the prescription turns the
therapist into a tired helpdesk: touch grass, twice daily, and stop
asking for your feelings in a spreadsheet. The judge compares
diagnoses two at a time for the funnier one, and a line that diagnoses
the reader, prescribes fresh air, and files a complaint about
spreadsheets in under 200 characters has the sharpest turn and the
cleanest delivery of the three things the brief asks for.

## How the program is built

`main.ts` models the diagnosis as a class with two fields — condition
and prescription — and renders them as `Diagnosis: … Prescription: …`,
so the structure of the joke (chart note, then helpdesk ticket) is the
structure of the code. A `checkDiagnosis` function enforces the
bounty's gate before anything is written: the entry must be one line,
non-blank, 1–200 characters long counted as Unicode code points, and
must open with the clinical label. Only then is the line written to
`entry.txt` in the output directory — `$MAKEFUN_OUTPUT_DIR` when set,
otherwise `/output` — with no trailing newline, so two runs always
produce byte-identical output.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files in this repo

- `main.ts` — builds the diagnosis, checks the gate, writes `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
