# AI Agent & Developer Guidelines (`AGENTS.md`)

When modifying or extending **SubConsole**, strictly follow these architectural and UI rules:

## 1. Strict UI & UX Constraints

1. **Simplified Payment Methods Section (CRITICAL):**
   - In the Payment Methods breakdown (`#paymentMethodsContainer`), display **ONLY**:
     1. The **Payment Method label** (for example, `KBank Visa`, `SCB Mastercard`, `TrueMoney`).
     2. The **monthly recurring money amount**.
   - **NEVER** add credit card graphics, card numbers, last-4 digits, bank logos, or sub-item counters to payment tiles.
2. **Cross-Device Responsiveness:**
   - Desktop (`>= 900px`): Sticky left `.sidebar` navigation.
   - Mobile (`< 900px`): Floating `.bottom-nav` bar and compact `.mobile-currency-bar`.
   - Every new feature or modal must work cleanly on both `375px` mobile viewports and `1440px` desktop screens.
3. **Zero-Build Compatibility (Unless Migrating to Vite/React):**
   - Keep `index.html` runnable directly in a browser and via GitHub Pages unless explicitly instructed to scaffold a Vite + React + TypeScript build pipeline.

## 2. Data Schema (`localStorage` key: `subconsole_v1_state`)

```json
{
  "subscriptions": [
    {
      "id": "sub_1726500000000_ab12c",
      "name": "ChatGPT Plus",
      "price": 20,
      "currency": "USD",
      "cycle": "monthly",
      "nextBillingDate": "2026-10-08",
      "paymentMethod": "KBank Visa",
      "category": "AI & Work Software",
      "logoDomain": "chatgpt.com",
      "icon": "auto",
      "note": "Shared workspace plan",
      "isTrial": false
    }
  ],
  "displayCurrency": "THB",
  "usdToThbRate": 33.30
}
```

### Valid Categories

- `AI & Work Software`
- `Entertainment`
- `Cloud & Storage`
- `Health & Fitness`
- `Music`
- `Utilities & Other`

## 3. Recommended Next Enhancements for AI Tools

- **JSON Export / Import Backup:** Add Export JSON and Import JSON buttons so users can sync `subconsole_v1_state` between PC and mobile browsers.
- **Cloud Database Sync:** Connect Supabase or Firebase Auth + Firestore to sync subscriptions across devices automatically.
- **AI Receipt Scanner:** Wire `services/gemini-parser.js` (`gemini-2.5-flash`) via a serverless proxy (Cloudflare Worker, Vercel Function, or Cloud Run) so API keys are never exposed in client-side HTML.
