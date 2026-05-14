## 2026-05-14 - SSR-safe HTML Sanitization
**Vulnerability:** XSS vulnerability in `ReadMore.tsx` component due to unsanitized `fullContent` passed to `dangerouslySetInnerHTML`.
**Learning:** Next.js applications require SSR-safe sanitization libraries like `isomorphic-dompurify` to avoid crashing due to missing `window` objects.
**Prevention:** Always use `isomorphic-dompurify` when sanitizing HTML in Next.js applications before rendering user-provided content.
