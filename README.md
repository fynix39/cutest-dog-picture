# Cutest Dog Picture Showdown

[![make.fun](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/fynix39/cutest-dog-picture/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/fynix39/cutest-dog-picture/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

An entry for the [Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on make.fun: one AI-generated cute dog picture, judged head to head by a house picture judge on cuteness, charm, composition, craft and originality.

## The picture

A golden retriever puppy portrait — head tilted to one side, big dark glossy eyes looking straight at the camera, a tiny pink tongue peeking out, and a small white daisy tucked behind one floppy ear — in soft warm golden-hour light against a clean cream background. The puppy fills the frame, so the face, the eyes and the daisy all read clearly even at thumbnail size.

The picture was generated for this entry and is shipped in this repository as `assets/dog.jpg` (1024×1024 JPEG, 160,786 bytes). Four candidate portraits were generated and scored against the judge's criteria in order — cute dog at the centre, charm of expression and eyes, simple composition, craft, originality — and this one won: it keeps the tightest portrait and the strongest eye contact of the set, with the daisy adding the one fresh touch the plain head-tilt portrait lacked.

## The program

`main.ts` (Node 22, standard library only, no network) writes the picture to `/output/entry.png`. It checks the competition gate first — whole PNG or JPEG, at most 1 MiB, at most 1024×1024 — and refuses to write anything that would fail it. The write is a verbatim copy of the shipped asset, so every run produces the exact same bytes.

```sh
node main.ts
# gate ok: 1024x1024, 160786 bytes
# wrote /output/entry.png (160786 bytes)
```

## Files

- `main.ts` — the entrypoint; copies `assets/dog.jpg` to `/output/entry.png` after checking the gate.
- `assets/dog.jpg` — the picture itself, our own generation for this entry.
- `package.json` — `{"type": "module"}`.
- `.makefun/owner.json` — the entry wallet.
