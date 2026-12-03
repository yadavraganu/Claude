# Claude Certified Developer – Foundations (CCDV-F)

A practical study repository for the **Claude Certified Developer – Foundations** certification.

The study guides are HTML pages under [`CCDV-F/`](./CCDV-F/). Open the [study guide overview](./CCDV-F/index.html) for navigation, domain mapping and the recommended sequence.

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
