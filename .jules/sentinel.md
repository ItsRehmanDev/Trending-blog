
## 2025-01-24 - Inadequate XSS Sanitization
**Vulnerability:** The built-in `sanitizeInput` function only removed `<` and `>` characters, leaving the application vulnerable to XSS attacks using other HTML entities or attributes.
**Learning:** Simple string replacement is insufficient for robust XSS protection. `isomorphic-dompurify` should be used instead for SSR compatibility in Next.js.
**Prevention:** Always use established libraries like `DOMPurify` (or `isomorphic-dompurify` for SSR) to sanitize user input instead of relying on custom regex-based sanitization.
