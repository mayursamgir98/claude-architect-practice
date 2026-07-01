# Command: /security-audit
# Description: Evaluates the project for configuration holes, leaky variables, or structural risks.

Perform a thorough security vulnerability evaluation over the workspace files.

## Audit Criteria Definitions
- Flag hardcoded auth tokens, environment secrets, or unencrypted keys.
- Detect raw, unescaped string interpolations across inputs.
- Check for direct, unhandled exception paths that can trigger thread crashes.

## Execution Architecture
If reviewing more than 5 modified files, split your execution explicitly into two independent passes:
1. Pass 1: Run focused local checks on individual files to avoid attention dilution.
2. Pass 2: Execute an integration pass tracing parameters across data layers.