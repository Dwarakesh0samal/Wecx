#!/usr/bin/env bash
set -e
TARBALL="$1"
if [ -z "$VERCEL_TOKEN" ]; then
  echo "VERCEL_TOKEN not set"
  exit 1
fi
curl -s -X POST "https://api.vercel.com/v13/deployments" \
  -H "Authorization: Bearer $VERCEL_TOKEN" \
  -F "deployment=@${TARBALL}" \
  -F "name=generated-app-$(date +%s)" \
  | jq .
