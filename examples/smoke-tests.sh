#!/usr/bin/env sh
set -eu

curl -sS "$OPENAI_COMPAT_BASE_URL/models" \
  -H "Authorization: Bearer $OPENAI_COMPAT_API_KEY"

curl -sS "$OPENAI_COMPAT_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $OPENAI_COMPAT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"replace-with-model","messages":[{"role":"user","content":"Reply with only: ok"}],"max_tokens":8}'
