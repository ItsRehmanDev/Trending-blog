## 2024-06-12 - [Fix Hardcoded JWT Secret]
**Vulnerability:** Found a hardcoded JWT secret ("your-secret-key") being used as a fallback when the environment variable was not set in `lib/utils.ts`.
**Learning:** Developers sometimes leave fallback secrets during initial development which mistakenly get shipped to production, making the token signing process trivially vulnerable to attackers who can forge tokens.
**Prevention:** Always fail securely by throwing an error or logging a generic error when security configuration like secrets or API keys are missing rather than using default weak fallback values.
