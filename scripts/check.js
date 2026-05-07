import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { generateConfig } from "../src/generator.js";

const required = [
  "README.md",
  "LICENSE",
  ".env.example",
  "package.json",
  "src/cli.js",
  "src/generator.js",
  "examples/litellm-config.yaml",
  "examples/smoke-tests.sh",
  "docs/setup.md",
  "docs/routing-notes.md",
  "docs/utm-links.md",
  "scripts/scan-secrets.js",
  "CONTRIBUTING.md"
];

const missing = required.filter((file) => !existsSync(file));
if (missing.length) throw new Error(`Missing files: ${missing.join(", ")}`);

const config = generateConfig({
  baseUrl: "https://www.tken.shop/v1",
  model: "demo-chat",
  alias: "tken-chat",
  fallbackModel: "backup-chat"
});

for (const text of ["api_base: https://www.tken.shop/v1", "model_name: tken-chat", "fallbacks", "not an official LiteLLM plugin"]) {
  if (!JSON.stringify(config).includes(text)) throw new Error(`Generated config missing: ${text}`);
}

const cli = spawnSync(process.execPath, ["src/cli.js", "--base-url", "https://www.tken.shop/v1", "--model", "demo-chat", "--alias", "tken-chat"], {
  encoding: "utf8"
});
if (cli.status !== 0 || !cli.stdout.includes("litellm-openai-compatible-config-wizard")) {
  console.error(cli.stdout);
  console.error(cli.stderr);
  process.exit(cli.status || 1);
}

console.log("check ok");
