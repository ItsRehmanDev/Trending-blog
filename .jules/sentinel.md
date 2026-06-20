## 2024-05-16 - [Mass Assignment Risk in Update Routes]
**Vulnerability:** Update routes (like `app/api/posts/[id]/route.ts`) were directly spreading the incoming request payload `...data` into Mongoose `findByIdAndUpdate` calls.
**Learning:** This is a common pattern in rapid development but poses a severe Mass Assignment risk, allowing users to arbitrary overwrite sensitive fields like `views`, `likes`, `author`, or `status` which they should not have access to.
**Prevention:** Always implement an explicit whitelist of allowed fields and filter the incoming request data against it before passing the update payload to the database.
