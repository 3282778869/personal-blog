#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export COPYFILE_DISABLE=1
FEIMAO_GO=1 npm run build
npm run build:console
(cd backend && go test ./... && go vet ./...)
mkdir -p artifacts/go
stage=$(mktemp -d artifacts/go/build.XXXXXXXX)
for arch in amd64 arm64; do
  target="linux-$arch"
  dir="$stage/$target"
  mkdir "$dir"
  (cd backend && CGO_ENABLED=0 GOOS=linux GOARCH="$arch" go build -trimpath -ldflags="-s -w" -o "../$dir/feimao" .)
  cp -R .output/public "$dir/public"
  test -s "$dir/public/studio-catalog.json"
  cp docs/go-release.md "$dir/"
  tar -czf "$stage/feimao-$target.tar.gz" -C "$dir" feimao public go-release.md
  if [[ -e "artifacts/go/$target" ]]; then
    mv "artifacts/go/$target" "$stage/previous-$target"
  fi
  mv "$dir" "artifacts/go/$target"
  mv "$stage/feimao-$target.tar.gz" artifacts/go/
done
(cd artifacts/go && shasum -a 256 feimao-linux-{amd64,arm64}.tar.gz > SHA256SUMS)
echo "Go release packages in artifacts/go"
