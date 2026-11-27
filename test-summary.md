# Practice Store Test Summary

The initial manual and automated runs found one delivery-fee defect at the LKR 1,000 threshold. The fix passed Playwright confirmation and regression checks. All eight Postman checks passed during the initial run.

## Initial Test Results

| Test type  | Unit   | Passed | Failed |
| ---------- | ------ | -----: | -----: |
| Manual     | Cases  |      6 |      1 |
| Postman    | Checks |      8 |      0 |
| Playwright | Tests  |      3 |      1 |

## Coverage and Evidence

- **Manual testing** covered cart, delivery and checkout across seven cases. Results are recorded in the QA workbook. [Manual test cases](test-cases.md)
- **Postman** ran four requests covering product lookup, the catalog list, a missing product and an unsupported method. [Collection JSON](Practice%20Store%20QA.postman_collection.json) and [run screenshot](Evidence/Postman%20API%20Run.png)
- **Playwright** ran four tests on 27 November 2026 covering checkout, notebook price, cart removal and free delivery. [Test source](tests/shop.spec.js) and [TC-02 failure](Evidence/BUG-01-Playwright.png)

## Defect and Fix

[BUG-01](BUG-01.md) is a seeded training defect against requirement R2. Both manual and automated TC-02 checks reproduced it. The cart showed the following amounts at a subtotal of LKR 1,000.

| Cart amount  |  Expected |    Actual |
| ------------ | --------: | --------: |
| Delivery fee |     LKR 0 |   LKR 150 |
| Total        | LKR 1,000 | LKR 1,150 |

## Verification After the Fix

On 27 November 2026, all six Playwright tests passed on the fixed local build. TC-02 confirmed free delivery at LKR 1,000. TC-01 and TC-03 confirmed the delivery charges and totals at LKR 900 and LKR 1,100. The [defect report](BUG-01.md#retest) records the observed values.

## Release Recommendation

The automated delivery checks pass on the fixed local build. Repeat TC-01 through TC-03 in the intended release build before signing off on delivery pricing.
