## 2026-05-29 - [Fix Hardcoded JWT Secret in lib/utils.ts]
**Vulnerability:** A hardcoded fallback secret (`"your-secret-key"`) was used for JWT signing and verification in `lib/utils.ts` if `process.env.JWT_SECRET` was missing.
**Learning:** Developers sometimes add hardcoded fallback values for environment variables to ease local development, which can lead to critical security vulnerabilities if deployed to production without the variable set. This makes token forging predictable.
**Prevention:** Never use hardcoded secrets for fallbacks. Instead, throw a clear, descriptive error if a required security-related environment variable is missing so the application fails securely and noticeably during startup or execution.
