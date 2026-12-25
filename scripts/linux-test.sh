#!/bin/sh
# Runs inside the container made by linux.Dockerfile.
bun scripts/e2e.ts; first=$?
# The same tests against a real full-screen window on a virtual display.
WINDOW=1 xvfb-run -a -s "-screen 0 1920x1080x24" bun scripts/e2e.ts; second=$?
exit $((first + second))
