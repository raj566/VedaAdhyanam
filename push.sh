#!/usr/bin/env bash
# Run from inside this folder: ./push.sh
set -e
git init -b main
git add .
git commit -m "Veda Adhyayana: initial release"
git remote add origin https://github.com/raj566/VedaAdhyanam.git
git push -u origin main
