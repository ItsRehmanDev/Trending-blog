## 2024-05-07 - XSS in dangerouslySetInnerHTML
**Vulnerability:** XSS vulnerability in `ReadMore.tsx` where user-controlled content was rendered via `dangerouslySetInnerHTML` without sanitization.
**Learning:** In Next.js (or any SSR framework), use `isomorphic-dompurify` instead of standard `dompurify` to avoid server-side crashes due to the missing `window` object.
**Prevention:** Always sanitize user-provided HTML before rendering it with `dangerouslySetInnerHTML`.
