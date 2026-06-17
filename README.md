# Next.js App Router Notes 

---

# 1. `notFound()` and `not-found.js`

## Purpose

Show a custom 404 page when data or a route is not found.

### Example

```js
import { notFound } from "next/navigation";

export default async function ProductPage({ params }) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  return <h1>{product.name}</h1>;
}
```

### File

```txt
app
└── not-found.js
```

### Notes

```txt
notFound()
→ Triggers not-found.js

Used when:
- Data doesn't exist
- Resource not found
```

---

# 2. Parallel Routes

## Purpose

Render multiple route segments simultaneously inside the same layout.

### Syntax

```txt
@analytics
@team
```

### Example

```txt
dashboard
├── @analytics
├── @team
└── layout.js
```

```jsx
export default function Layout({
  analytics,
  team,
}) {
  return (
    <>
      {analytics}
      {team}
    </>
  );
}
```

### Notes

```txt
Parallel Routes
---------------
- Multiple pages render together
- Independent routing
- Independent loading/error states
- Used for dashboards and complex UIs
```

---

# 3. Nested + Parallel Routes

## Purpose

Each slot can have its own routing hierarchy.

### Example

```txt
@analytics
├── page.js
└── reports
    └── page.js
```

### Notes

```txt
Parallel Routes can contain nested routes.

Useful when each dashboard section
has its own navigation structure.
```

---

# 4. Catch-All Routes

## Syntax

### One or More Segments

```txt
[...slug]
```

Matches:

```txt
/docs/react
/docs/react/hooks
/docs/a/b/c
```

Params:

```js
{
  slug: ["react", "hooks"]
}
```

### Zero or More Segments

```txt
[[...slug]]
```

Matches:

```txt
/ docs
/docs/react
/docs/react/hooks
```

### Notes

```txt
[...slug]
→ One or more segments

[[...slug]]
→ Zero or more segments
```

---

# 5. Error Handling

## error.js

Handles runtime errors.

### Example

```txt
dashboard
└── error.js
```

### Notes

```txt
error.js
--------
- Route-level error boundary
- Handles runtime errors
- Nearest error boundary catches error
```

---

## global-error.js

### Notes

```txt
global-error.js
---------------
- Root error boundary
- Handles errors not caught elsewhere
- Replaces entire application UI
```

---

## Difference

```txt
not-found.js
→ Missing resource/page

error.js
→ Runtime error/crash
```

---

# 6. Server vs Client Components

## Server Components (Default)

### Features

```txt
Runs on server
Can access DB
Can access secrets
Smaller JS bundle
```

### Example

```jsx
export default async function Page() {
  const data = await getData();
  return <div>{data.name}</div>;
}
```

---

## Client Components

### Syntax

```jsx
"use client";
```

### Needed For

```txt
useState
useEffect
onClick
Browser APIs
User interaction
```

### Example

```jsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}
```

---

## Rules

```txt
Server → Client ✅

Client → Server ❌
```

---

## Interview Rule

```txt
Use Server Components by default.

Use Client Components only when needed.
```

---

# 7. Dynamic Nested Routes

### Structure

```txt
products
└── [category]
    └── [productId]
```

URL:

```txt
/products/laptops/123
```

Params:

```js
{
  category: "laptops",
  productId: "123"
}
```

### Notes

```txt
Dynamic segments become params.
All params are strings.
```

---

# 8. Intercepting Routes

## Purpose

Open routes as modals while keeping URLs correct.

### Benefits

```txt
Shareable URLs
Refresh persistence
Browser Back support
```

---

## Syntax

```txt
(.)   Same level
(..)  Parent level
(...) Root level
```

### Important

```txt
Based on route hierarchy
NOT folder hierarchy
```

---

# 9. Parallel + Intercepting Routes

## Purpose

Instagram-style modals.

### Parallel Route

```txt
Provides modal slot
```

### Intercepting Route

```txt
Intercepts navigation
Renders route inside slot
```

### Together

```txt
Feed
+
Photo Modal
```

while URL becomes:

```txt
/photo/123
```

---

# 10. default.js

## Purpose

Fallback UI for Parallel Route slots.

### Example

```txt
@modal
├── page.js
└── default.js
```

### Common Pattern

```jsx
export default function Default() {
  return null;
}
```

Meaning:

```txt
No modal open
```

### Notes

```txt
Used mainly with Parallel Routes.
Provides fallback content.
```

---

# 11. Programmatic Navigation

## useRouter()

```jsx
"use client";

import { useRouter } from "next/navigation";
```

### Why Client Only?

```txt
Changes URL
Uses browser APIs
Handles navigation
```

---

## router.push()

```js
router.push("/profile");
```

```txt
Navigate
Add history entry
```

---

## router.replace()

```js
router.replace("/dashboard");
```

```txt
Navigate
Replace history entry
```

Used after login.

---

## router.back()

```js
router.back();
```

Browser Back button.

---

## router.forward()

```js
router.forward();
```

Browser Forward button.

---

## router.refresh()

```js
router.refresh();
```

```txt
Re-fetch current route data
```

---

# 12. Root Layout & HTML Document

## File

```txt
app/layout.js
```

### Example

```jsx
export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

---

## Responsibilities

```txt
html tag
body tag
Global UI
Providers
Fonts
Themes
```

---

## Nested Layouts

```txt
Root Layout
    ↓
Dashboard Layout
    ↓
Dashboard Page
```

---

# 13. Route Groups

## Syntax

```txt
(folderName)
```

Example:

```txt
(auth)
(app)
```

---

## Purpose

```txt
Organize routes
Separate layouts
Keep URLs clean
```

---

### Example

```txt
(auth)
└── login
```

URL:

```txt
/login
```

NOT:

```txt
/auth/login
```

---

## Benefits

```txt
Cleaner code
Better organization
Separate layouts
Avoid conditional layouts
```

---

# 14. Route Handlers

## File

```txt
route.js
```

### Example

```txt
app
└── api
    └── users
        └── route.js
```

URL:

```txt
/api/users
```

---

## Methods

```js
GET()
POST()
PUT()
PATCH()
DELETE()
```

---

## Example

```js
export async function GET() {
  return Response.json({
    message: "Hello"
  });
}
```

---

## Dynamic Route Handlers

```txt
api
└── users
    └── [id]
        └── route.js
```

URL:

```txt
/ api/users/99
```

Params:

```js
params.id === "99"
```

---

## Notes

```txt
route.js → API

page.js → UI

Server-side only
```

---

# 15. Middleware

## File

```txt
middleware.js
```

Project root.

---

## Runs

```txt
Before request reaches
Page
Route Handler
API
```

Flow:

```txt
Request
   ↓
Middleware
   ↓
Page/API
```

---

## Continue Request

```js
NextResponse.next()
```

Meaning:

```txt
Allow request
```

---

## Redirect

```js
NextResponse.redirect(...)
```

Meaning:

```txt
Send user elsewhere
```

---

## Common Uses

```txt
Authentication
Authorization
Redirects
Localization
Analytics
Rate Limiting
```

---

## Matchers

```js
export const config = {
  matcher: ["/dashboard/:path*"],
};
```

### Matches

```txt
/dashboard
/dashboard/settings
/dashboard/profile
```

---

## Middleware vs Route Handler

```txt
Middleware
----------
Runs BEFORE endpoint/page

Route Handler
-------------
Runs AFTER request reaches endpoint
```

---

# Ultimate Interview Cheat Sheet

```txt
notFound()        → Show 404 UI
error.js          → Route-level error boundary
global-error.js   → App-level error boundary

Server Component  → Default
Client Component  → "use client"

[...slug]         → One or more segments
[[...slug]]       → Zero or more segments

Parallel Routes   → Multiple routes together
Intercepting      → Open route as modal
default.js        → Fallback slot UI

router.push()     → Add history
router.replace()  → Replace history
router.refresh()  → Re-fetch route

Root Layout       → html + body
Route Groups      → Organize without URL changes

route.js          → API endpoint
Middleware        → Runs before page/API
```

🚀 These notes cover all App Router topics we studied 
