#!/bin/bash
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

# Install Python dependencies (Streamlit)
pip install -r "$CLAUDE_PROJECT_DIR/requirements.txt" --quiet

# Install Node.js dependencies for the Next.js dashboard
cd "$CLAUDE_PROJECT_DIR/dashboard"
npm install
