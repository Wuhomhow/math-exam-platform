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

LEGACY_CACHE_DIR="${TMPDIR:-/tmp}/tidian-tailwind-${VERSION}"
if [[ -n "${XDG_CACHE_HOME:-}" ]]; then
  CACHE_DIR="${XDG_CACHE_HOME}/tidian-tailwind-${VERSION}"
elif [[ -n "${HOME:-}" && -w "${HOME}" ]]; then
  CACHE_DIR="${HOME}/.cache/tidian-tailwind-${VERSION}"
else
  CACHE_DIR="${LEGACY_CACHE_DIR}"
fi
CLI="${CACHE_DIR}/tailwindcss"
if [[ ! -x "${CLI}" && "${CACHE_DIR}" != "${LEGACY_CACHE_DIR}" && -x "${LEGACY_CACHE_DIR}/tailwindcss" ]]; then
  mkdir -p "${CACHE_DIR}"
  cp "${LEGACY_CACHE_DIR}/tailwindcss" "${CLI}"
  chmod +x "${CLI}"
fi
if [[ ! -x "${CLI}" ]]; then
  mkdir -p "${CACHE_DIR}"
  curl --fail --location --retry 3 --retry-delay 2 --silent --show-error \
    "https://github.com/tailwindlabs/tailwindcss/releases/download/v${VERSION}/${ASSET}" \
    --output "${CLI}.download"
  chmod +x "${CLI}.download"
  mv "${CLI}.download" "${CLI}"
fi

cd "${ROOT}"
"${CLI}" -c tailwind.config.js -i css/tailwind.src.css -o css/tailwind.css --minify
