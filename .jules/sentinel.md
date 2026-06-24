## 2024-03-24 - [Mass Assignment in Post Updates]
**Vulnerability:** The PUT endpoint in `app/api/posts/[id]/route.ts` passed raw `...data` from the request body directly into `findByIdAndUpdate` and `findOneAndUpdate`, allowing users to overwrite any field (e.g., `views`, `likes`, `status`).
**Learning:** Using the spread operator directly on request bodies into database queries is a dangerous mass assignment vector that can bypass application logic and authorization controls.
**Prevention:** Always explicitly whitelist allowed fields before passing them to database update methods and enforce strict role checks for sensitive fields.
