---
name: Always use uv, never pip
description: Use uv to run commands and manage packages; never use pip directly
type: feedback
---

Always use `uv run` to execute Python scripts and `uv sync` to install dependencies. Never use `pip install` or `pip run` directly.

**Why:** User preference for consistent package management via uv across this project.

**How to apply:** Any time a command involves running the server, installing packages, or executing Python scripts — use `uv run uvicorn ...` or `uv sync`, not `pip`.
