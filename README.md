# Claude Certified Developer – Foundations (CCDV-F)

A practical study repository for the **Claude Certified Developer – Foundations** certification.

The study guides are HTML pages under [`CCDV-F/`](./CCDV-F/). Open the [study guide overview](./CCDV-F/index.html) for navigation, domain mapping and the recommended sequence.

A separate implementation reference is available under [`Code-References/`](./Code-References/). After the GitHub Pages workflow is enabled for this repository, open the [rendered Code References site](https://yadavraganu.github.io/Claude/) for a browser view of all three guides. The [source folder](./Code-References/) remains available in GitHub; note that GitHub `/blob/` links show HTML source rather than rendering the page. To publish the browser-rendered version, open repository **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**, then run **Publish Code References to GitHub Pages** from the Actions tab. The workflow publishes only the `Code-References/` folder, so the landing page will be `https://yadavraganu.github.io/Claude/`.

## Target exam blueprint

This repository is aligned to **Exam Guide Version 1.1**, effective **December 7, 2026**. The guide describes a 70-item, 120-minute exam with 60 scored items and 10 unscored items. The passing score is scaled: 720 out of 1,000.

| Domain | Weight |
|---|---:|
| Agents and Workflows | 17% |
| Applications and Integration | 20% |
| Claude Code | 8% |
| Eval, Testing, and Debugging | 10% |
| Model Selection and Optimization | 12% |
| Prompt and Context Engineering | 15% |
| Security and Safety | 8% |
| Tools and MCP | 10% |

Exam policies, objectives, model availability and platform support can change. Confirm the current official exam guide before booking.

## Recommended study sequence

1. Read Guides 1–14.
2. Read Guides 16–19. These extend application boundaries, managed agents and hooks, MCP server development, and Claude Code operations.
3. Take Guide 15, the 70-question, 120-minute practice exam.
4. Review every incorrect answer and revisit the mapped guide/domain.

## Guide map

- **Guides 1–7:** Messages API, streaming and token management, prompting and structured output, tool use and agent loops, prompt caching and batches, thinking/vision/files/citations, and production readiness.
- **Guide 8:** Earlier Messages API-focused mock exam and review.
- **Guides 9–14:** Agents and workflows, context/models/cost, tools and MCP, evals/testing/debugging, Claude Code configuration, and security/safety.
- **Guide 15:** Full blueprint-weighted practice exam.
- **Guides 16–19:** Application boundaries and sessions, managed agents and hooks, MCP server development, and Claude Code command/extension reference.

## Using the HTML guides

Open `CCDV-F/index.html` in a browser. The pages are self-contained HTML documents and do not require a build step.

## Important notes

- The mock exams and scenarios are **original study material**, not official exam questions or leaked content.
- The full mock scores all 70 practice questions locally. Its score is a study signal only; it does not convert to the official scaled score or predict a pass.
- API fields, model support, pricing, retention terms, SDK signatures and protocol versions change. Re-check the current primary documentation before implementing an example in production.
- Code marked illustrative, untested or version-dependent should be validated with the installed SDK and the exact model, endpoint and region being used.
- A feature supported on the first-party Claude API may not be available on a partner-managed endpoint. Check the feature matrix for the exact deployment.

## Primary references

- [Claude Platform documentation](https://platform.claude.com/docs/)
- [Claude models and pricing](https://platform.claude.com/docs/en/models/overview)
- [Claude API errors and retries](https://platform.claude.com/docs/en/api/errors)
- [Claude Code documentation](https://code.claude.com/docs/en/overview)
- [Model Context Protocol specification](https://modelcontextprotocol.io/specification/)


## Claude Certified Developer – Professional (CCDV-P)

A separate Professional-level study path is available under [`CCDV-P/`](./CCDV-P/). Start with the [CCDV-P overview](./CCDV-P/index.html), study the eight blueprint-aligned domain guides, and complete the [70-question, 120-minute practice exam](./CCDV-P/mock-exam.html).

The CCDV-P material is original preparation content aligned to the **Claude Certified Developer – Professional Exam Guide, Version 1.0 (November 2026)**. It covers all eight domains: agent architecture (17%), production integration and grounding (20%), observability (12%), debugging and incidents (10%), evaluation engineering (12%), cost and latency (8%), runtime security (11%), and agent fleet operations (10%).

The practice exam is a learning aid, not official exam content or an official scaled-score predictor. Confirm current API, SDK, platform, model, pricing, retention, and MCP details in primary documentation before production use.


### CCDV-P study guide revision

The CCDV-P guides have been expanded beyond concise concept summaries. Each domain page now includes an explicit mapping to the official objective groups, deeper Claude-specific and production-operational explanations, architecture/design decision tables, worked examples, failure diagnosis, advanced scenarios, readiness checks, and primary documentation links.

The [CCDV-P practice exam](./CCDV-P/mock-exam.html) now contains 70 blueprint-weighted questions (D1 12, D2 14, D3 8, D4 7, D5 8, D6 6, D7 8, D8 7), including 29 multiple-response items. It has a 120-minute timer, exact-set scoring for multiple-response items, answer rationales, and domain-level results. This is an original practice assessment; its scoring is not the official scaled score and does not predict a pass.

The expanded material includes current primary-documentation links. Claude API/SDK/CLI behavior, Managed Agents availability and data handling, model features, pricing, prompt-cache semantics, rate limits, MCP versions and settings may change. Re-check primary documentation for the exact endpoint, platform and installed version before production implementation.
