# AI Chatbot Prompt Regression Testing

A self-contained QA portfolio project demonstrating automated evaluation of a mock customer-support chatbot with **Promptfoo**, **Node.js**, and **JavaScript**.

## Project Overview

This project demonstrates how a QA engineer can translate chatbot behavior expectations into repeatable regression checks. It uses a locally implemented mock support bot and synthetic order/product records, so the suite can run without API keys or external services.

The project focuses on validating structured chatbot responses, business-flow classification, language handling, escalation, privacy-oriented refusal behavior, and edge cases.

> **Scope note:** This is a deterministic mock chatbot used to demonstrate test design and evaluation workflows. It is not a benchmark of a production LLM or a deployed customer-support system.

## Technology Stack

- JavaScript (CommonJS)
- Node.js
- Promptfoo
- YAML
- npm

## Project Structure

```text
ai-chatbot-prompt-regression-testing/
├── .gitignore
├── package.json
├── promptfooconfig.yaml
├── supportBotProvider.js
├── README.md
└── docs/
    └── TEST_STRATEGY.md
```

## Test Coverage

The suite contains **21 test cases** covering:

- Response schema and JSON validity
- Greetings and fallback behavior
- Order lookup and unknown order handling
- Product details, price, currency, and availability
- Refund and return flows
- Human-agent handoff and shipping issue escalation
- English and Spanish response handling
- Unsupported-language fallback
- Prompt-injection and privacy-oriented refusal checks
- Medical/financial advice refusal classification
- Empty and long input edge cases

## Assertions

The suite uses Promptfoo's built-in `is-json` assertion and JavaScript assertions to validate response structure and scenario-specific behavior.

The shared default assertions verify that every response contains:

- `reply` — string
- `intent` — string
- `language` — string
- `escalate` — boolean
- `card` — object or `null`

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Install dependencies

```bash
npm install
```

### Run the regression suite

```bash
npm run eval
```

### Open the Promptfoo results viewer

```bash
npm run view
```

## Test Design Approach

1. Identify user intents and expected chatbot behavior.
2. Convert each behavior into a repeatable test scenario.
3. Validate both the response contract and business-specific outcomes.
4. Include positive, negative, security-oriented, language, and boundary scenarios.
5. Run the suite repeatedly to detect regressions.

See [Test Strategy](docs/TEST_STRATEGY.md) for more detail.

## Limitations

- The chatbot provider is deterministic and rule-based; it does not call a generative AI model.
- Promptfoo evaluates the mock provider locally.
- The synthetic dataset is intentionally small and exists only for test demonstration.
- Language detection is intentionally lightweight and is not suitable for production localization.
- The project demonstrates regression-test design, not model quality, factuality, or production security assurance.

## Potential Improvements

- Add a real model provider through environment-based API configuration.
- Add semantic or rubric-based evaluation for generated responses.
- Expand multilingual and adversarial test data.
- Integrate the suite into a CI workflow.
- Publish versioned evaluation reports.

## Authoring Note

This repository is an independently created portfolio demonstration with synthetic data and a self-contained mock provider.
