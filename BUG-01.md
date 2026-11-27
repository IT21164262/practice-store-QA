# BUG-01: Delivery Fee Charged at a Subtotal of LKR 1,000

[Portfolio overview](README.md) · [Manual test cases](test-cases.md)

## Defect Summary

Before the fix, the cart displayed an extra LKR 150 charge at the advertised free-delivery threshold of LKR 1,000.

### Details

| Field             | Details                                                                |
| ----------------- | ---------------------------------------------------------------------- |
| Status            | Fixed and verified with Playwright                                     |
| Defect type       | Seeded training defect                                                 |
| Requirement       | [R2 — Free delivery at LKR 1,000 or more]                              |
| Related test case | [TC-02 — Add two notebooks]                                            |
| Environment       | Practice Store local build in Google Chrome on Windows                 |

## Steps to Reproduce

Start with an empty cart at `http://127.0.0.1:4173`. Use two notebooks priced at LKR 500 each.

1. Open the Practice Store and refresh the page to start with an empty cart.
2. Click **Add Notebook** twice.
3. In the **Cart** section, check the quantity, subtotal, delivery fee, and total.

## Expected and Actual Results Before the Fix

| Cart Field        |  Expected |    Actual |
| ----------------- | --------: | --------: |
| Notebook quantity |         2 |         2 |
| Subtotal          | LKR 1,000 | LKR 1,000 |
| Delivery          |     LKR 0 |   LKR 150 |
| Total             | LKR 1,000 | LKR 1,150 |

## Evidence

![Practice Store cart showing two notebooks, a subtotal of LKR 1,000, a delivery fee of LKR 150, and a total of LKR 1,150](Evidence/BUG%20-%2001%20.png)

[Playwright TC-02 failure showing expected LKR 0 and actual LKR 150](Evidence/BUG-01-Playwright.png)

## Retest

The delivery rule now includes exactly LKR 1,000. All six Playwright tests passed against the fixed local build on 27 November 2026. TC-02 confirmed the fix at the threshold. TC-01 and TC-03 checked for regressions below and above it. All amounts below are in LKR.

| Test case | Subtotal | Delivery fee | Total | Result |
| --------- | -------: | -----------: | ----: | ------ |
| [TC-01]   |      900 |          150 | 1,050 | Pass   |
| [TC-02]   |    1,000 |            0 | 1,000 | Pass   |
| [TC-03]   |    1,100 |            0 | 1,100 | Pass   |

[R2 — Free delivery at LKR 1,000 or more]: README.md#requirements-and-scope
[TC-02 — Add two notebooks]: test-cases.md#cart-and-delivery
[TC-01]: test-cases.md#cart-and-delivery
[TC-02]: test-cases.md#cart-and-delivery
[TC-03]: test-cases.md#cart-and-delivery
