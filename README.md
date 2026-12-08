# SubConsole – Subscription & Billing Consolidation Dashboard

SubConsole is a zero-build, responsive web dashboard designed to track recurring subscriptions, renewal dates, multi-currency totals (`THB` and `USD`), and monthly deductions per payment method across PC and mobile devices.

## Key Features

- **Simplified Payment Breakdown:** Displays strictly the **Payment Method label** and **monthly recurring amount** (zero credit card graphics or sensitive account numbers).
- **Total Cost Visibility:** Live KPI cards for *Due This Month*, *Monthly Average*, *Annual Total*, and *Active Subscriptions*.
- **Smart Alerts:** Automatic Free Trial countdown banners and category overlap consolidation insights (such as multiple active AI subscriptions).
- **Interactive Billing Calendar:** Monthly 7-column calendar grid highlighting exact deduction dates and heaviest billing days.
- **Multi-Currency Engine:** Instant toggle between `THB` and `USD` with an editable live exchange rate.
- **Responsive Shell:** Sticky left sidebar on PC and floating bottom navigation pill on mobile screens.

## Quick Start (Zero Dependencies)

1. Clone this repository or download the folder.
2. Open `index.html` directly in any desktop or mobile browser, or serve locally from VS Code using Live Server or Python:
   ```bash
   python3 -m http.server 8080
   ```
3. Add your subscriptions using the **+ Add Subscription** button. Data persists locally in your browser via `localStorage` (`subconsole_v1_state`).

## Live Hosting on PC & Mobile (GitHub Pages)

1. Push these files to your GitHub repository (`main` branch).
2. In your GitHub repository, open **Settings -> Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Open the generated GitHub Pages URL on your PC or mobile phone (use *Add to Home Screen* on iOS/Android for an app-like experience).

## Recommended Gemini Models for AI Extensions

- **Receipt / Bank SMS Parsing (`services/gemini-parser.js`):** Use `gemini-2.5-flash` for low-latency multimodal OCR and structured JSON extraction.
- **Spending Optimization & Overlap Audits:** Use `gemini-2.5-pro` for deep feature comparisons and plan consolidation advice.
- **Codebase Iteration in IDE:** Refer to `AGENTS.md` when prompting AI coding assistants so all architectural rules stay intact.
