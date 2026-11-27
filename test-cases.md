# Manual Test Cases

[Portfolio overview](README.md) · [Requirements](README.md#requirements-and-scope) · [Known defect](BUG-01.md)

## Execution Guidelines

1. Reset the app by reloading before each case.
2. Record the environment, run date, and data in your run summary.
3. Execute the steps and record the actual result before updating the status.
4. Report failures against the requirement, with a reference to the evidence and defect report.

### Status Definitions

| Status  | Meaning                                                 |
| ------- | ------------------------------------------------------- |
| Not run | The case has not been executed.                         |
| Pass    | The observed result matches the expected result.        |
| Fail    | The observed result differs from the expected result.   |
| Blocked | A dependency prevents execution; record the dependency. |

The cases below retain their recorded **Not run** status. Replace **Not recorded** with the observed result after execution.

## Cart and Delivery

### TC-01 - Below the delivery threshold

| Field           | Details                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------ |
| Requirement     | R1, R2                                                                                     |
| Steps           | Add one notebook and four pens.                                                            |
| Expected result | Quantities: 1 notebook and 4 pens. Subtotal: LKR 900. Delivery: LKR 150. Total: LKR 1,050. |
| Actual result   | Not recorded                                                                               |
| Status          | Not run                                                                                    |

### TC-02 - At the delivery threshold

| Field           | Details                                                                       |
| --------------- | ----------------------------------------------------------------------------- |
| Requirement     | R1, R2                                                                        |
| Steps           | Add two notebooks.                                                            |
| Expected result | Notebook quantity: 2. Subtotal: LKR 1,000. Delivery: LKR 0. Total: LKR 1,000. |
| Actual result   | Not recorded                                                                  |
| Status          | Not run                                                                       |

### TC-03 - Above the delivery threshold

| Field           | Details                                                 |
| --------------- | ------------------------------------------------------- |
| Requirement     | R2                                                      |
| Steps           | Add two notebooks and one pen.                          |
| Expected result | Subtotal: LKR 1,100. Delivery: LKR 0. Total: LKR 1,100. |
| Actual result   | Not recorded                                            |
| Status          | Not run                                                 |

### TC-04 - Remove one notebook

| Field           | Details                                  |
| --------------- | ---------------------------------------- |
| Requirement     | R1                                       |
| Steps           | Add two notebooks, then remove one.      |
| Expected result | Notebook quantity: 1. Subtotal: LKR 500. |
| Actual result   | Not recorded                             |
| Status          | Not run                                  |

**Related defect:** [BUG-01 — Delivery fee charged at LKR 1,000](BUG-01.md) documents the seeded defect associated with TC-02.

## Checkout

### TC-05 - Successful checkout

| Field           | Details                                                      |
| --------------- | ------------------------------------------------------------ |
| Requirement     | R3                                                           |
| Steps           | Add one notebook and place the order with `qa@example.test`. |
| Expected result | Shows **Order placed**. Cart empties and total is LKR 0.     |
| Actual result   | Not recorded                                                 |
| Status          | Not run                                                      |

### TC-06 - Invalid email

| Field           | Details                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------ |
| Requirement     | R3                                                                                         |
| Steps           | Add one notebook, enter `invalid-email`, then attempt checkout.                            |
| Expected result | Email validation prevents submission. Cart keeps the notebook and no confirmation appears. |
| Actual result   | Not recorded                                                                               |
| Status          | Not run                                                                                    |

### TC-07 - Empty cart

| Field           | Details                                                                   |
| --------------- | ------------------------------------------------------------------------- |
| Requirement     | R3                                                                        |
| Steps           | Enter `qa@example.test` and attempt checkout on an empty cart.            |
| Expected result | Shows **Add a product before placing an order**. No confirmation appears. |
| Actual result   | Not recorded                                                              |
| Status          | Not run                                                                   |

## Exploratory Testing

| Item     | Guidance                                                                   |
| -------- | -------------------------------------------------------------------------- |
| Duration | 15 minutes                                                                 |
| Focus    | Change quantities and try checkout at the delivery boundary.               |
| Notes    | Record what you tried, any anomalies, and what you would investigate next. |
