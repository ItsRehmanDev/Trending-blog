## 2026-05-22 - [XSS vulnerability in ReadMore.tsx]
**Vulnerability:** Found a Cross-Site Scripting (XSS) vulnerability in `components/ReadMore.tsx` where `fullContent` was passed to `dangerouslySetInnerHTML` without any sanitization.
**Learning:** In Next.js applications, using standard `dompurify` can cause issues due to the lack of a `window` object during Server-Side Rendering (SSR). This requires the use of `isomorphic-dompurify`.
**Prevention:** Always sanitize user-generated HTML content before rendering it using `dangerouslySetInnerHTML`. In Next.js/SSR environments, use `isomorphic-dompurify` to ensure compatibility and prevent crashes.
