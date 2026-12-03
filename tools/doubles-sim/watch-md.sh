#!/usr/bin/env bash
# Waits until md.mjs leaves stage $1 (or stops), then prints the progress. Usage: ./watch-md.sh <stage>
cd "$(dirname "$0")" || exit 1
until ! grep -q "\"stage\":\"$1\"" results/md-progress.json || ! systemctl --user is-active --quiet doubles-md; do sleep 15; done
date +%T; cat results/md-progress.json; echo; systemctl --user is-active doubles-md; tail -2 results/md-run.log
