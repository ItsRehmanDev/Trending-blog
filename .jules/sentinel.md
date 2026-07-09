## 2024-05-18 - Remove Hardcoded JWT Secret Fallback
**Vulnerability:** A hardcoded secret (`"your-secret-key"`) was used as a fallback for `JWT_SECRET` in `lib/utils.ts`.
**Learning:** Using a hardcoded fallback for a secret compromises token security if the environment variable is missing. It's also important to validate server-only environment variables inside the specific server-side function, rather than at the top level of a shared utility file, to prevent crashing client-side code that imports unrelated functions.
**Prevention:** Always fail securely by throwing an error if a critical secret is missing from the environment variables, and perform this check at the function execution level in shared files.
