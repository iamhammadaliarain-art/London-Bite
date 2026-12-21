# London Bite AI

Dependency-free Worker + storefront widget. Only the live public menu is trusted for item prices and availability. No OpenAI API, paid AI Gateway, or customer account data.

## Deployment
1. Keep Cloudflare Workers Free. Do not upgrade or enable prepaid or paid AI Gateway.
2. Create a separate `london-bite-ai` Worker from this GitHub directory; deploy with `npx wrangler deploy`. Existing root app stays unchanged.
3. Set encrypted Worker secret `SYSTEM_PROMPT` to the owner's complete Section 1 instructions. Enable `AI_ENABLED=true` only after checking the Free plan, secret, AI and quota bindings. The source defaults to disabled (fail closed). Never expose the prompt to the browser or public Git.
4. Check GET /health and POST /chat with allowed London Bite Origin header. Verify result, model, and fallback.
5. Copy public/core.mjs and public/widget.js to existing storefront /lb-ai/ folder and include a module script tag for /lb-ai/widget.js in the customer website and /app HTML shell. The widget endpoint is the account's workers.dev hostname, which must be verified first.
6. Run node --test test/*.test.mjs, then real inference and mobile website/app smoke checks before public launch. Roll back by removing the widget script, or disable AI to retain zero-token matching.

## Safety
The native model is @cf/meta/llama-3.1-8b-instruct-fp8-fast. The model only selects IDs from available menu items; the Worker renders validated names/variants/prices. 160 output tokens; 400-character input; no chat history forwarded. SQLite Durable Object reserves a conservative estimate of neurons before each call, max 8,000 estimated neurons/day UTC and 15 attempts/IP/rolling hour. Cloudflare Free's account-wide 10,000-neuron limit is decisive; excess requests fail rather than bill. Do not switch to Paid. Cloudflare model/plan availability and real inference require deployment testing. Language detection is heuristic and mixed-language inputs may need explicit wording.

### Bite AI V3
Permanent bitten-ring mascot, first-party accessible mobile drawer, local multilingual customer support and 150 customer-question routing cases. Live public menu and availability come from the existing storefront (no duplicate price maintenance); public policies and announcements use GET /api/bite-ai-info. The server never exposes the system prompt or private records. Only food recommendations use the capped AI binding. Run npm test before deployment.

### Bite AI v4.0 — conversational QA
The approved 150-question bank and 91 additional shorthand, product, greeting, budget and Urdu questions are replayed through the Worker with fixtures and a mock model. The browser keeps only current conversation context in memory (no persistent raw chats). Peri-peri and crispy-wing queries resolve against the live catalog, and paginated budget suggestions distinguish standalone items from combos. The optional Helpful/Not quite control posts only a whitelisted topic and boolean; the existing Durable Object stores anonymous daily totals for 30 days (200 feedback records/day cap), no raw question, no IP field in the feedback table, no model call. An owner can review aggregate categories in the Worker Durable Object's SQLite data and extend questions.txt / conversation-questions.txt and aliases after verification. Do not automatically learn prices or business policies from customer text. Prices, availability, settings, and public announcements remain authoritative. Local preference/alias improvements are versioned and tested before GitHub deployment.
