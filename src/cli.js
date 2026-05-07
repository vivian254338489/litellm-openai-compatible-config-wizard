#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { generateConfig } from "./generator.js";

const args = parseArgs(process.argv.slice(2));

try {
  const config = generateConfig({
    baseUrl: args.baseUrl,
    model: args.model,
    alias: args.alias,
    fallbackModel: args.fallbackModel,
    apiKeyEnv: args.apiKeyEnv
  });

  if (args.write) {
    mkdirSync(args.write, { recursive: true });
    writeFileSync(join(args.write, "litellm-config.yaml"), config.yaml);
    writeFileSync(join(args.write, ".env.example"), config.envExample);
    writeFileSync(join(args.write, "smoke-tests.sh"), config.smokeTests);
  }

  console.log(JSON.stringify(config, null, 2));
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

function parseArgs(argv) {
  const out = {};
  for (let index = 0; index < argv.length; index += 1) {
    const item = argv[index];
    if (!item.startsWith("--")) continue;
    const key = item.slice(2).replace(/-([a-z])/g, (_, char) => char.toUpperCase());
    const next = argv[index + 1];
    if (!next || next.startsWith("--")) {
      out[key] = true;
    } else {
      out[key] = next;
      index += 1;
    }
  }
  return out;
}
