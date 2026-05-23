## 2024-05-24 - [Avoid SSR crashes when sanitizing HTML in Next.js]
**Vulnerability:** XSS vulnerability through `dangerouslySetInnerHTML` in the `ReadMore` component.
**Learning:** This is a Next.js project using Server-Side Rendering (SSR). Standard `dompurify` relies on the browser's `window` object, which causes a crash during SSR.
**Prevention:** Use `isomorphic-dompurify` instead of standard `dompurify` to ensure compatibility with SSR and avoid crashes due to missing `window` objects when sanitizing HTML.
