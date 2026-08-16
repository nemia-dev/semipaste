# Feature structure

Each product area owns its route-level page, feature-specific components, and
stateful hooks in one directory:

```text
features/<feature>/
├── <Feature>Page.tsx
├── components/
└── hooks/
```

Route files under `routes/` stay thin and only connect TanStack Router to a
feature page. Reusable UI primitives remain in `components/`, while GraphQL
operations and generated types remain in `graphql/`.
