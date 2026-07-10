## 2026-07-10 - Fix Hardcoded JWT Secret Fallback
**Vulnerability:** A hardcoded fallback string ('your-secret-key') was used for JWT_SECRET in lib/utils.ts, which could lead to unauthorized access if the environment variable was missing.
**Learning:** Hardcoded fallbacks for sensitive keys should never be used, as they compromise security if environment variables fail to load. In Next.js utility files shared across client and server boundaries, throwing an error at the top level for a missing server-only environment variable can crash the client.
**Prevention:** Always fail securely by removing fallbacks, and delay validation or error-throwing to the function execution context to prevent unintended side-effects on the client side.
