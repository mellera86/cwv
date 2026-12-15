# Vitals Lab · Trailhead Coffee

A deliberately slow Next.js 16 coffee-shop page for the **Core Web Vitals: Zero to Hero** course.
Everything slow is marked `slow on purpose` in the code. The slow starting point is tagged `v0-slow`.

```bash
npm install
npm run build      # the first build also creates the ~5 MB public/hero.jpg
npm run start      # http://localhost:3000
```

Always measure the production build (`build` + `start`), never `npm run dev`.

Check an exercise with `npm run verify -- 3.3` (or `--upto 3.3`; add `--runtime` to also build and test the running app).

---

## Course notes

Replace each `_TODO_` with your own notes and measurements.

## 1.2 Performance goals

_TODO_ Thresholds (LCP, INP, CLS) at p75 for mobile and desktop, and one sentence each on why they matter for a coffee shop's checkout.

## 1.3 Waterfall notes

_TODO_ When the HTML shell arrived, when the streamed store content finished, which files block rendering, when hero.jpg starts downloading, and why.

## 2.1 Field vs lab

_TODO_

| Site | Field LCP | Field INP | Field CLS | Lab LCP | Lab TBT |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## 2.3 Lighthouse results

_TODO_ Median of 3 runs (mobile preset).

| Version | LCP | TBT | CLS | Score |
| --- | --- | --- | --- | --- |
| v0-slow (baseline) |  |  |  |  |
| After Module 3 |  |  |  |  |
| After Module 4 |  |  |  |  |

## 2.4 Live metrics

_TODO_ LCP element and value, CLS, and the slowest interaction with its input / processing / presentation split (CPU 4×, Slow 4G).

## 3.1 LCP subparts

_TODO_ TTFB, resource load delay, resource load duration, element render delay. Which is biggest?

## 3.2 Server response

_TODO_ Why streaming hid the slow backend from TTFB, and what a CDN adds.

## 4.1 Layout shifts

_TODO_ Every shift on v0-slow and on your current version: when, which nodes, CLS total.

## 5.1 Interactions

_TODO_ The worst interaction, which part dominated, and why.

## 5.4 useDeferredValue

_TODO_ Keystroke INP with and without useDeferredValue.

## 6.1 Traces

_TODO_ Before/after comparison from the Insights sidebar.

## 6.2 Request chains

_TODO_ The longest chain on v0 and now, and the hero's priority in each.

## 6.3 Long animation frames

_TODO_ invoker, sourceURL and duration for the Add to cart click, before and after.

## 9.2 CSR vs server rendering

_TODO_ LCP subparts for /csr and /, and your recommendation.
