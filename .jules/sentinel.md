## 2026-05-11 - [XSS Fix with isomorphic-dompurify]
**Vulnerability:** XSS via `dangerouslySetInnerHTML` with user-controlled `fullContent` in `components/ReadMore.tsx`.
**Learning:** Next.js applications run on both server and client. Standard `dompurify` causes crashes during SSR because it relies on the `window` object. `isomorphic-dompurify` must be used instead.
**Prevention:** Always use `isomorphic-dompurify` when sanitizing HTML in Next.js apps with `dangerouslySetInnerHTML`.
