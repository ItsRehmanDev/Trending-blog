## 2026-05-31 - [HIGH] Mass Assignment in Mongoose update
**Vulnerability:** A Mass Assignment vulnerability was discovered in the `PUT` `/api/posts/[id]` route, where raw payload `{ ...data }` was passed to `Post.findByIdAndUpdate`. This allowed arbitrary modification of restricted fields.
**Learning:** Passing user input directly into Mongoose updates using the spread operator compromises access controls. A malicious user could update fields like `views`, `likes`, `comments_count`, or even the `author` of a post.
**Prevention:** Always use an explicit whitelist to pick the fields allowed to be updated before performing the database operation.
