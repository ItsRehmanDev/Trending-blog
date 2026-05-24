## 2026-05-24 - [Hardcoded JWT Secret Fallback]
**Vulnerability:** A hardcoded fallback secret ('your-secret-key') was used for JWT signing if JWT_SECRET was missing.
**Learning:** This exposes a critical vulnerability where an attacker could forge valid JWTs using the known default secret if the environment variable was ever missing or misconfigured.
**Prevention:** Fail securely by explicitly throwing an error at startup if required security secrets (like JWT_SECRET) are missing, rather than falling back to default/weak values.
