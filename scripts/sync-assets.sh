#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "[1/4] Cloning source asset repos (shallow)..."
git clone --depth 1 --filter=blob:none --sparse https://github.com/Malikkun09/portofolio-with-GSAP-updatev1.1.git "$TMP_DIR/gsap-repo" >/dev/null
git -C "$TMP_DIR/gsap-repo" sparse-checkout set public/Sertifikat public/images >/dev/null

git clone --depth 1 --filter=blob:none --sparse https://github.com/Malikkun09/portofoliov1.5-update.git "$TMP_DIR/v15-repo" >/dev/null
git -C "$TMP_DIR/v15-repo" sparse-checkout set \
  public/project-chatbot \
  public/project1 \
  public/project2 \
  public/project3 \
  public/project4 \
  public/project5 \
  public/project6 \
  public/project7 >/dev/null

echo "[2/4] Copying certificates (11 certificates, 27+ pages + PDFs)..."
mkdir -p "$ROOT_DIR/public/certificates"
cp -R "$TMP_DIR/gsap-repo/public/Sertifikat/." "$ROOT_DIR/public/certificates/"

echo "[3/4] Copying profile & archive images..."
mkdir -p "$ROOT_DIR/public/images"
cp -R "$TMP_DIR/gsap-repo/public/images/." "$ROOT_DIR/public/images/"

echo "[4/4] Copying flagship project galleries & demo videos..."
mkdir -p "$ROOT_DIR/public/projects"
for proj in project-chatbot project1 project2 project3 project4 project5 project6 project7; do
  mkdir -p "$ROOT_DIR/public/projects/$proj"
  cp -R "$TMP_DIR/v15-repo/public/$proj/." "$ROOT_DIR/public/projects/$proj/"
done
cp "$TMP_DIR/v15-repo/public/favicon.ico" "$ROOT_DIR/public/favicon.ico" 2>/dev/null || true
cp "$TMP_DIR/v15-repo/public/og.png" "$ROOT_DIR/public/og.png" 2>/dev/null || true

echo "Asset sync complete!"
echo "Certificates: $(ls -1 "$ROOT_DIR/public/certificates" | wc -l) files"
echo "Images: $(ls -1 "$ROOT_DIR/public/images" | wc -l) files"
echo "Project folders: $(ls -1 "$ROOT_DIR/public/projects" | wc -l) folders"
