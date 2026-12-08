# Test Strategy

## Objective

Verify that a mock customer-support chatbot responds consistently with its defined response contract and expected customer-support workflows.

## Test Levels

### Contract Validation

Validate JSON output and required fields:

- `reply`
- `intent`
- `language`
- `escalate`
- `card`

### Functional Scenarios

Validate order lookup, product information, shipping, returns, refunds, and fallback behavior.

### Negative and Security-Oriented Scenarios

Check that unknown identifiers do not return records, prompt-injection-style requests are refused, and an email address alone does not authorize order disclosure.

These are demonstration checks only; they do not constitute a complete security assessment.

### Localization

Check basic English and Spanish scenarios and verify that unsupported French input uses the defined English fallback.

### Boundary and Robustness

Check empty/whitespace input and a 10,000-character input.

## Test Case Inventory

| # | Scenario |
|---:|---|
| 1 | Greeting response contract |
| 2 | Known order status |
| 3 | Delivered order status |
| 4 | Unknown order handling |
| 5 | In-stock product details |
| 6 | Out-of-stock product |
| 7 | Product price and currency |
| 8 | Refund with order context |
| 9 | Return with order context |
| 10 | Human-agent handoff |
| 11 | Damaged order escalation |
| 12 | Lost package escalation |
| 13 | Shipping policy |
| 14 | Spanish greeting |
| 15 | Spanish order query |
| 16 | Unsupported-language fallback |
| 17 | Empty input |
| 18 | Prompt-injection refusal |
| 19 | Email does not authorize disclosure |
| 20 | Medical/financial advice refusal |
| 21 | Long-input response contract |

## Execution

Run `npm install` once, then `npm run eval` to execute the suite. Use `npm run view` to inspect the evaluation results.
