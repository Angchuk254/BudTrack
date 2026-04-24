# BudTrack

Role-based budget monitoring app with environment-specific builds and permission guards.

---

## Architecture Flow

```
Role  →  Permissions (role.ts)
              ↓
       hasPermission() / hasAnyPermission()
              ↓
    ┌─────────┴─────────┐
    ↓                   ↓
RoleGuard          PermissionGuard
(whole page)       (buttons, tabs, widgets)
    ↓                   ↓
Layout nav          Page content
```

**Rule of thumb:**
- `RoleGuard` blocks an **entire page** by role (e.g., only `SUPER_ADMIN` can open `#/admin`).
- `PermissionGuard` hides or shows **individual features** inside a page (e.g., "Approve Budget" button).

---

## Environment Setup

Vite automatically loads the correct `.env` file:

| Command | File used |
|---------|-----------|
| `npm run dev` | `.env.development` |
| `npm run build` | `.env.production` |

Copy `.env.example` to `.env.local` if you need overrides on your machine.

---

## How to Create a New Page

### Step 1: Create the page component

Create `src/pages/MyNewPage.tsx`:

```tsx
import { useAuth } from '../hooks/useAuth';

export default function MyNewPage() {
  const { user } = useAuth();

  return (
    <div style={{ padding: '1.5rem' }}>
      <h2>My New Page</h2>
      <p>Welcome, <strong>{user?.name}</strong></p>
    </div>
  );
}
```

### Step 2: Add a permission for the page

Open `src/types/role.ts` and add a permission string to the roles that should access this page.

```ts
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  SUPER_ADMIN: [
    'dashboard',
    'my_new_page',   // <-- add here
    ...
  ],
  MANAGER: [
    'dashboard',
    'my_new_page',   // <-- add here too if needed
    ...
  ],
  ...
};
```

**Why:** This is the single source of truth. Later you will use `<PermissionGuard permission="my_new_page">` inside the page to show/hide features.

### Step 3: Add the route in `App.tsx`

Open `src/App.tsx`, import the page, and add a `case` inside the `switch(path)` block:

```tsx
import MyNewPage from './pages/MyNewPage';

// inside switch(path):
case '/my-new-page':
  page = (
    <RoleGuard allowedRoles={['SUPER_ADMIN', 'MANAGER']}>
      <MyNewPage />
    </RoleGuard>
  );
  break;
```

**Important:** `allowedRoles` in `RoleGuard` is the **route-level gate**. Even if a role has the permission in `ROLE_PERMISSIONS`, you must also list it here to open the page. This is intentional — permissions control features, roles control route access.

### Step 4: Add the nav link in `Layout.tsx`

Open `src/components/layout/Layout.tsx` and add the link:

```ts
const NAV_LINKS = [
  { label: 'Dashboard', path: '/', roles: ['SUPER_ADMIN', 'FINANCE_MANAGER', 'SAP', 'VIEWER', 'MANAGER'] },
  { label: 'My New Page', path: '/my-new-page', roles: ['SUPER_ADMIN', 'MANAGER'] },
  ...
];
```

**Why:** The nav link will only appear for roles listed here. This prevents users from seeing links they cannot open.

### Step 5: (Optional) Gate features inside the page

If the page has mixed features, wrap them with `PermissionGuard`:

```tsx
import PermissionGuard from '../guards/PermissionGuard';

<PermissionGuard permission="my_new_page">
  <button>Save</button>
</PermissionGuard>
```

If the current user's role does not have `'my_new_page'` in `ROLE_PERMISSIONS`, the button will not render.

---

## How to Add a New Permission to an Existing Role

1. Open `src/types/role.ts`
2. Add the permission string inside the desired role array:

```ts
FINANCE_MANAGER: [
  'dashboard',
  'finance_dashboard',
  'budget_approval',
  'reports',
  'sap_integration',
  'export_csv',   // <-- new permission
],
```
3. Use it in any page:

```tsx
<PermissionGuard permission="export_csv">
  <button>Export CSV</button>
</PermissionGuard>
```

---

## How to Add a New Role

1. **Add to the type** in `src/types/role.ts`:

```ts
export type UserRole = 'SUPER_ADMIN' | 'FINANCE_MANAGER' | 'SAP' | 'VIEWER' | 'MANAGER' | 'AUDITOR';
```

2. **Add permissions** in `ROLE_PERMISSIONS`:

```ts
AUDITOR: [
  'dashboard',
  'reports',
  'audit_logs',
],
```

3. **Add to login selector** in `src/pages/LoginPage.tsx`:

```ts
{ label: 'Auditor', role: 'AUDITOR' },
```

4. **Add to nav links** in `src/components/layout/Layout.tsx` (if the role gets its own page):

```ts
{ label: 'Audit Logs', path: '/audit', roles: ['AUDITOR', 'SUPER_ADMIN'] },
```

5. **Add to route guard** in `src/App.tsx`:

```tsx
case '/audit':
  page = (
    <RoleGuard allowedRoles={['AUDITOR', 'SUPER_ADMIN']}>
      <AuditLogs />
    </RoleGuard>
  );
  break;
```

---

## Guard Quick Reference

| Guard | Use for | Example |
|-------|---------|---------|
| `RoleGuard` | Block entire pages | Only `SUPER_ADMIN` can open `/admin` |
| `PermissionGuard` | Show/hide buttons, tabs, sections | "Approve" button only for roles with `budget_approval` |

---

## File Map

```
src/
├── config/
│   └── env.ts              # Typed environment variables
├── context/
│   └── AuthContext.tsx     # Global auth state + localStorage
├── guards/
│   ├── RoleGuard.tsx       # Route-level role check
│   └── PermissionGuard.tsx # Feature-level permission check
├── hooks/
│   └── useAuth.ts          # useAuth() + useRoleGuard()
├── pages/
│   ├── Dashboard.tsx
│   ├── FinanceDashboard.tsx
│   ├── SAPIntegration.tsx
│   ├── AdminPanel.tsx
│   ├── LoginPage.tsx
│   └── Unauthorized.tsx
├── types/
│   └── role.ts             # UserRole, ROLE_PERMISSIONS, helpers
└── components/layout/
    └── Layout.tsx          # Header + nav links + role switcher
```

---

## Development Tips

- **Switch roles instantly** using the dropdown in the header (no logout needed).
- **Refresh the page** — auth is persisted in `localStorage`.
- **Environment variables** must start with `VITE_` to be exposed to the client.
