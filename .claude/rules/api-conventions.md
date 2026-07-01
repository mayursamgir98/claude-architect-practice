---
paths:
  - "src/api/**/*"
---
# API Endpoint Development Standards

- **Error Handling**: Every controller logic block must capture thrown errors safely.
- **Security Check**: Never route or pass raw database trace strings to the client network response payload.
- **Responses**: Always respond with explicit JSON objects containing structured metadata.
