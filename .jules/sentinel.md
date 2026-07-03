## 2024-05-24 - Fix Hardcoded JWT Secret Fallback
**Vulnerability:** A hardcoded fallback secret ("your-secret-key") was used for JWT_SECRET in `lib/utils.ts`.
**Learning:** Providing a hardcoded fallback for secrets compromises security if the environment variable is missing in production. Also, validating server-only secrets at the top level of shared utility files can crash client-side code.
**Prevention:** Never use hardcoded fallbacks for secrets. Delay secret validation until the specific function requiring the secret is executed.
