## 2024-06-02 - Hardcoded JWT Secret Fallback
**Vulnerability:** The application used a hardcoded fallback (`"your-secret-key"`) for `JWT_SECRET` in `lib/utils.ts` if the environment variable was not set.
**Learning:** Hardcoded fallbacks for critical secrets allow attackers to forge tokens (e.g., JWTs) if the environment variable is accidentally omitted, leading to complete authentication bypass.
**Prevention:** Always enforce the presence of required cryptographic secrets by throwing an explicit error when they are missing during initialization or usage, rather than providing an insecure default.
