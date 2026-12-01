#!/usr/bin/env python3
"""Backwards-compatible CLI shim for craft_dev.cli (prefer `.venv/bin/craft-cdp`)."""
from craft_dev.cli import main

raise SystemExit(main())
