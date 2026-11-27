# Practice Store QA Portfolio

This local training project demonstrates manual web testing, defect reporting, REST API testing, and small Playwright checks.

The store is simulated and uses fictional data. The case designs and scripts are starter material. Add your own cases, evidence, and analysis before publishing the repository as your portfolio.

## Portfolio Contents

| Resource               | Purpose                                                         |
| ---------------------- | --------------------------------------------------------------- |
| [Manual test cases]    | Cart, delivery, and checkout scenarios with execution fields    |
| [BUG-01 defect report] | Seeded delivery-fee defect with reproduction steps and evidence |
| [Postman collection]   | Catalog API requests and assertions                             |
| [Postman run evidence] | Saved API run screenshot                                        |
| [Playwright checks]    | Automated UI and API checks                                     |
| [Test summary]        | Initial results and verification after the delivery fix         |

## On This Page

- [Run the Store](#run-the-store)
- [Requirements and Scope](#requirements-and-scope)
- [Manual Testing](#manual-testing)
- [API Testing with Postman](#api-testing-with-postman)
- [Automated Testing with Playwright](#automated-testing-with-playwright)
- [Publishing Checklist](#publishing-checklist)

## Run the Store

### Prerequisites

- Install Node.js if needed.
- Open this folder in PowerShell and confirm that `node --version` works.

### Start and Stop

1. Start the server and leave the terminal running:

   ```powershell
   node server.mjs
   ```

2. Open <http://127.0.0.1:4173> in a browser.
3. Reload before each manual case to reset the cart. Use a dummy address such as `qa@example.test`.
4. Stop the server with **Ctrl+C** when finished.

## Requirements and Scope

### R1 - Products and cart

A notebook costs LKR 500 and a pen costs LKR 100. Adding an item increments its quantity; removing it decrements by one. Subtotal is the sum of price × quantity.

### R2 - Delivery and total

Delivery costs LKR 150 on non-empty orders below LKR 1,000 and is free at LKR 1,000 and above. An empty cart has no delivery charge. Total equals subtotal plus delivery.

### R3 - Checkout

A non-empty cart and a valid email are required. A successful order shows a confirmation and empties the cart. There is no payment or order storage in this training app.

### R4 - Catalog API

A product list or an existing product returns HTTP `200`. An unknown product returns `404` with a JSON error. Unsupported methods return `405` and an `Allow` header of `GET`.

Focus on cart, delivery, checkout, and catalog. Record the browser/version, OS, and run date.

The initial training build had a delivery-fee defect at the threshold. [BUG-01](BUG-01.md) records the original failure and the results after the fix.

## Manual Testing

### Execute the Suite

1. Start with the [manual test cases](test-cases.md) and test the highest-risk cases first.
2. Observe the UI before marking **Pass**, **Fail**, or **Blocked**.
3. For failed cases, link a defect report, such as [BUG-01](BUG-01.md), and save relevant screenshots.
4. If a case is blocked, record the dependency.

### Extend the Coverage

Add at least five cases you designed, covering:

- Removal of the final unit.
- A mixed cart with item removal.
- Empty email.
- Keyboard navigation.
- Repeated order attempts.

### Record the Run

Create a short run summary with the date, environment, scope, counts for each status, linked defects, and remaining risks. Keep the evidence for a failed check even if a later run passes.

If you implement a fix, use a separate commit and show the original failure, the retest, and regression around it.

## API Testing with Postman

### Collection Setup

Use the [existing Postman collection](Practice%20Store%20QA.postman_collection.json), or create a collection named **Practice Store QA**. Set `baseUrl` to `http://127.0.0.1:4173` and use the Postman desktop app or Desktop Agent for localhost.

### Request Coverage

| Method | Path                     | Expected Status | Additional Checks                                          |
| ------ | ------------------------ | --------------: | ---------------------------------------------------------- |
| `GET`  | `/api/products`          |           `200` | JSON array of two products, unique IDs, and numeric prices |
| `GET`  | `/api/products/notebook` |           `200` | Product ID `notebook` and price `500`                      |
| `GET`  | `/api/products/missing`  |           `404` | JSON error `Product not found`                             |
| `POST` | `/api/products`          |           `405` | `Allow` header equals `GET`                                |

### Example Assertion

For the notebook request, paste this into **Scripts → Post-response**, then click **Send** and inspect **Test Results**.

```javascript
pm.test("Returns the expected notebook", () => {
  pm.response.to.have.status(200);
  const product = pm.response.json();
  pm.expect(product.id).to.equal("notebook");
  pm.expect(product.price).to.equal(500);
});
```

Add assertions to the other requests, run the collection, and export the collection JSON and your result summary.

Reference: [Postman test script examples](https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-examples/).

## Automated Testing with Playwright

### Install and Run

With the store running, open a second PowerShell window in this folder. The install needs network access.

```powershell
npm.cmd install --save-dev @playwright/test
npx.cmd playwright install chromium
npx.cmd playwright test --reporter=html
npx.cmd playwright show-report
```

### Delivery Checks

The suite covers checkout, the notebook API, cart removal, and delivery at LKR 900, LKR 1,000 and LKR 1,100. The fixed build passes all six checks. The [defect report](BUG-01.md) shows the original failure at LKR 1,000.

Reference: [Playwright installation and first test](https://playwright.dev/docs/intro).

## Publishing Checklist

Before sharing, review the repository as a recruiter would.

- [ ] Add a three-line overview and run summary near the top of this README.
- [ ] Keep links to test cases, defect reports, and the Postman collection near the top.
- [ ] Include your new Playwright checks, plus `package.json` and `package-lock.json` generated by npm.
- [ ] Keep generated report folders and `node_modules` out of Git.
- [ ] Commit and push this folder to a GitHub repository you control.
- [ ] Confirm the repository opens for the intended reader.

After you finish, write CV bullets from your own results. Use your actual scope and counts:

> Designed and executed [X] manual test cases for cart and checkout, documented [Y] seeded defects with reproducible steps, and extended Playwright coverage with [Z] checks.

[Manual test cases]: test-cases.md
[BUG-01 defect report]: BUG-01.md
[Postman collection]: Practice%20Store%20QA.postman_collection.json
[Postman run evidence]: Evidence/Postman%20API%20Run.png
[Playwright checks]: tests/shop.spec.js
[Test summary]: test-summary.md
