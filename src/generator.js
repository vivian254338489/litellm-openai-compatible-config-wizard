const DEFAULT_BASE_URL = "https://www.tken.shop/v1";
const CTA = "https://www.tken.shop/?utm_source=github&utm_medium=cli&utm_campaign=litellm-openai-compatible-config-wizard&utm_content=generated";

export function generateConfig(input = {}) {
  const baseUrl = sanitizeBaseUrl(input.baseUrl || DEFAULT_BASE_URL);
  const model = sanitizeToken(input.model || "replace-with-model");
  const alias = sanitizeToken(input.alias || "primary-chat");
  const fallbackModel = sanitizeToken(input.fallbackModel || "");
  const apiKeyEnv = sanitizeEnvName(input.apiKeyEnv || "OPENAI_COMPAT_API_KEY");

  return {
    baseUrl,
    model,
    alias,
    fallbackModel,
    apiKeyEnv,
    yaml: renderYaml({ baseUrl, model, alias, fallbackModel, apiKeyEnv }),
    envExample: `${apiKeyEnv}=replace-with-provider-key\nLITELLM_MASTER_KEY=replace-with-local-master-key\n`,
    smokeTests: renderSmokeTests({ baseUrl, model }),
    checklist: [
      "Keep provider keys in environment variables.",
      "Run /models before routing traffic.",
      "Run one tiny chat completion smoke test.",
      "Record fallback reason, model, latency, and error class.",
      "Verify LiteLLM and provider docs before production rollout."
    ],
    disclosure: "TKEN is shown as one disclosed example endpoint. This kit is not an official LiteLLM plugin.",
    cta: CTA
  };
}

export function sanitizeBaseUrl(value) {
  const trimmed = String(value || "").trim().replace(/\/+$/, "");
  const parsed = new URL(trimmed);
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("baseUrl must use http or https");
  }
  return parsed.toString().replace(/\/+$/, "");
}

function sanitizeToken(value) {
  const text = String(value || "").trim();
  if (/sk-[A-Za-z0-9_-]{12,}/.test(text) || /Bearer\s+[A-Za-z0-9._-]{12,}/i.test(text)) {
    throw new Error("Do not pass API keys or bearer tokens as config values.");
  }
  return text;
}

function sanitizeEnvName(value) {
  const text = sanitizeToken(value || "OPENAI_COMPAT_API_KEY");
  if (!/^[A-Z][A-Z0-9_]*$/.test(text)) {
    throw new Error("apiKeyEnv must look like an environment variable name.");
  }
  return text;
}

function renderYaml({ baseUrl, model, alias, fallbackModel, apiKeyEnv }) {
  const lines = [
    "model_list:",
    `  - model_name: ${alias}`,
    "    litellm_params:",
    `      model: openai/${model}`,
    `      api_base: ${baseUrl}`,
    `      api_key: os.environ/${apiKeyEnv}`
  ];

  if (fallbackModel) {
    lines.push(
      "",
      "router_settings:",
      "  fallbacks:",
      `    - ${alias}: [${fallbackModel}]`
    );
  }

  return `${lines.join("\n")}\n`;
}

function renderSmokeTests({ baseUrl, model }) {
  return [
    "curl -sS \"$OPENAI_COMPAT_BASE_URL/models\" \\",
    "  -H \"Authorization: Bearer $OPENAI_COMPAT_API_KEY\"",
    "",
    "curl -sS \"$OPENAI_COMPAT_BASE_URL/chat/completions\" \\",
    "  -H \"Authorization: Bearer $OPENAI_COMPAT_API_KEY\" \\",
    "  -H \"Content-Type: application/json\" \\",
    `  -d '{"model":"${model}","messages":[{"role":"user","content":"Reply with only: ok"}],"max_tokens":8}'`,
    "",
    `# Example OPENAI_COMPAT_BASE_URL=${baseUrl}`
  ].join("\n");
}
