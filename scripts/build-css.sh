#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="3.4.17"
OS="$(uname -s | tr '[:upper:]' '[:lower:]')"
ARCH="$(uname -m)"
case "${OS}-${ARCH}" in
  darwin-arm64) ASSET="tailwindcss-macos-arm64" ;;
  darwin-x86_64) ASSET="tailwindcss-macos-x64" ;;
  linux-x86_64) ASSET="tailwindcss-linux-x64" ;;
  linux-aarch64|linux-arm64) ASSET="tailwindcss-linux-arm64" ;;
  *) echo "Unsupported Tailwind CLI platform: ${OS}-${ARCH}" >&2; exit 1 ;;
esac

CACHE_DIR="${TMPDIR:-/tmp}/tidian-tailwind-${VERSION}"
CLI="${CACHE_DIR}/tailwindcss"
if [[ ! -x "${CLI}" ]]; then
  mkdir -p "${CACHE_DIR}"
  curl --fail --location --silent --show-error \
    "https://github.com/tailwindlabs/tailwindcss/releases/download/v${VERSION}/${ASSET}" \
    --output "${CLI}.download"
  chmod +x "${CLI}.download"
  mv "${CLI}.download" "${CLI}"
fi

cd "${ROOT}"
"${CLI}" -c tailwind.config.js -i css/tailwind.src.css -o css/tailwind.css --minify
