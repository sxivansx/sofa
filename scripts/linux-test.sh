#!/bin/sh
# Runs inside the container made by linux.Dockerfile.
failed=0
bun scripts/e2e.ts || failed=1
bun scripts/e2e.ts --more || failed=1
# The same tests in a real full-screen window, under a small window manager.
WINDOW=1 xvfb-run -a -s "-screen 0 1920x1080x24" sh -c "openbox & sleep 1; bun scripts/e2e.ts" || failed=1
exit $failed
