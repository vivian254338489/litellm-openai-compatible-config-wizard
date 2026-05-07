# LiteLLM OpenAI-Compatible Config Wizard

Offline config wizard for generating LiteLLM-style OpenAI-compatible provider configs, fallback routes, and smoke-test checklists.

TKEN is included as one disclosed example endpoint: `https://www.tken.shop/v1`. Start here: [TKEN OpenAI-compatible endpoint](https://www.tken.shop/?utm_source=github&utm_medium=repo&utm_campaign=litellm-openai-compatible-config-wizard&utm_content=readme_intro).

This is an independent helper kit. It is not an official LiteLLM plugin, integration, or partnership.

## Quick Start

```bash
npm install
npm run check
node src/cli.js --base-url https://www.tken.shop/v1 --model gpt-4o-mini --alias tken-chat --fallback-model backup-chat
```

Write generated files:

```bash
node src/cli.js --base-url https://www.tken.shop/v1 --model your-model --alias primary --write examples/generated
```

## What It Generates

- LiteLLM-style YAML model config
- fallback route notes
- sanitized `.env` example
- chat smoke-test cURL
- model-list smoke-test cURL
- rollout checklist

## Use Cases

- Add an OpenAI-compatible `base_url` to a LiteLLM gateway.
- Keep API keys out of committed config.
- Test a new provider route before production traffic.
- Document fallback behavior for cost, reliability, and model availability decisions.

## Guardrails

- No pricing, latency, uptime, or availability guarantees.
- No official partner claims.
- Do not commit API keys, bearer tokens, cookies, or private account data.
- Verify current LiteLLM docs and provider terms before production use.

## Keywords

LiteLLM OpenAI-compatible config, LiteLLM base_url, OpenAI-compatible provider config, AI gateway fallback, model routing, LiteLLM config wizard.

## Docs

- [Setup](docs/setup.md)
- [Routing Notes](docs/routing-notes.md)
- [UTM Links](docs/utm-links.md)

## License

MIT
