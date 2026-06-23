## 2024-03-20 - Remove Hardcoded JWT Secret Fallback
**Vulnerability:** Found hardcoded fallback for JWT_SECRET in `lib/utils.ts` (`const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";`).
**Learning:** Hardcoded secrets in fallback logic can lead to critical security breaches if the environment variable is missing, allowing attackers to forge tokens.
**Prevention:** Always fail securely by throwing an error if a critical environment variable like JWT_SECRET is missing instead of providing a hardcoded fallback.
