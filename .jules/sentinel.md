## 2025-02-28 - Hardcoded Fallback Secrets
**Vulnerability:** Found a hardcoded JWT fallback secret (`const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";`) that allowed forging JWT tokens if the environment variable was misconfigured or missing.
**Learning:** Hardcoding a generic fallback for a cryptographic key bypasses the fail-secure mechanism of environment variables.
**Prevention:** Avoid global fallback assignments for sensitive keys. Check for existence inside functions (like `generateToken` or `verifyToken`) and throw explicit errors to ensure it fails securely.
