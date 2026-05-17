## 2024-05-18 - [Fix XSS in ReadMore component]
**Vulnerability:** Found a Cross-Site Scripting (XSS) vulnerability in `components/ReadMore.tsx` where `fullContent` (which can originate from user-generated posts) was directly injected into the DOM via `dangerouslySetInnerHTML` without any sanitization.
**Learning:** Next.js Server-Side Rendering (SSR) requires a specific approach when sanitizing HTML strings. Standard DOMPurify relies on the `window` object which crashes in an SSR environment.
**Prevention:** Always use `isomorphic-dompurify` in Next.js projects instead of `dompurify` when dealing with `dangerouslySetInnerHTML` to ensure safe, crash-free execution across both client and server environments.
