# Lab 6 — Authentication: Campus Events With Accounts
## Answers to Questions 1–11

### Question 1
The salt is stored inside the bcrypt hash string itself. The hash contains the algorithm/version, cost factor, salt, and resulting hash. When `bcrypt.compare()` receives the plain-text password and the stored hash, it extracts the salt and cost from that hash, hashes the supplied password using the same settings, and compares the result. This is why two hashes of the same password can differ while both can still be verified.

### Question 2
Without `await`, `bcrypt.compare()` returns a Promise rather than the final Boolean result. A Promise is an object, and objects are truthy in JavaScript. Therefore, the condition treats the Promise as true even when the password is incorrect. Using `await` waits for the comparison and gives the actual Boolean result.

### Question 3
Unknown email and wrong password must return the same status and message so an attacker cannot discover which email addresses have accounts. Different responses would allow user enumeration. A generic `401 Invalid email or password` makes both cases indistinguishable to the requester.

### Question 4
The session cookie includes attributes such as `Path=/`, `HttpOnly`, and `SameSite=Lax`; it may also include an expiry or `Max-Age` based on the session cookie configuration. `HttpOnly` prevents JavaScript running in the browser from reading the cookie, reducing the risk of cookie theft through XSS. `SameSite=Lax` restricts the cookie from being sent with many cross-site requests, helping mitigate CSRF. The cookie is not marked `Secure` in local development because the app uses HTTP; production should use HTTPS and `Secure`.

### Question 5
After the server restarts, the session no longer works and `/api/auth/me` returns `401`. The default `express-session` MemoryStore keeps sessions in the server's memory, so restarting the process clears them. A real application should use a persistent session store, such as Redis or a database-backed session store, so sessions survive server restarts.

### Question 6
`ownerId` comes from the authenticated user stored in `req.user`, which is populated by `requireAuth` using the session. It must never come from `req.body` because clients can modify request data and pretend to be another user. The line `ownerId: req.user.id` makes the trick fail because the server assigns the owner from the verified session and ignores any `ownerId` sent by the client.

### Question 7
`requireAuth` must run before `requireRole("admin")`. `requireAuth` finds the logged-in user and assigns that user to `req.user`. `requireRole("admin")` then checks `req.user.role`. If their order is swapped, `requireRole` runs before `req.user` has been set, so the role check cannot work correctly and may reject valid requests or cause an error.

### Question 8
`requireRole` alone cannot protect the DELETE route because students share the same role but must only delete events they own. The route must check both that the user is authenticated and that either `event.ownerId === req.user.id` or `req.user.role === "admin"`. The role check alone cannot distinguish which student's event is being deleted.

### Question 9
Browsers refuse credentialed CORS requests with `Access-Control-Allow-Origin: *` because a wildcard origin does not identify which website is allowed to receive the response. When cookies or other credentials are included, the server must explicitly allow the requesting origin. This prevents a site from using a broadly shared wildcard permission to read credentialed responses.

### Question 10
The React app uses relative `/api/...` URLs and the Vite development proxy forwards those requests to Express. From the browser's perspective, both the page and API use the same origin (`http://localhost:5173`). Same-origin requests send cookies by default, so the app does not need CORS middleware, `credentials: true`, or `credentials: "include"`.

### Question 11
Fatou receives `403 Forbidden` when trying to delete the admin-owned event `e1`, and `403 Forbidden` when requesting `/api/admin/users`. Hiding buttons or the admin table in React is only a user-interface change; it does not stop someone from sending requests directly. Security must be enforced by the backend with the ownership check on DELETE and `requireRole("admin")` on the admin route.
