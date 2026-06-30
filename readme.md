# Beeceptor HTTP Callout Automation

## Overview

This project automates Beeceptor's HTTP Callout feature using Playwright.

## Workflow

1. Opens Beeceptor dashboard.
2. Uses saved authenticated session.
3. Verifies dashboard access.
4. Sends POST request to Beeceptor endpoint.
5. Verifies HTTP Callout response.

## Tech Stack

- Playwright
- JavaScript
- Beeceptor
- Postman Echo

## Run

npm install

npx playwright test --project=chromium