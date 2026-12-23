# Generated typings don't compile with `sortSchema`

Reproduction for `@nestjs/graphql` 14.3.0.

The schema in `src/main.ts` declares a required argument (`teamId`) followed by an optional one (`search`):

```graphql
users(teamId: ID!, search: String): String
```

```bash
npm ci
npm run sorted    # sortSchema: true, fails
npm run unsorted  # sortSchema: false, compiles
```

Each command starts the app, which writes `generated/graphql.ts`, and then compiles that file.

With `sortSchema: true`, the arguments are sorted by name, so the optional one comes first:

```ts
abstract users(search?: Nullable<string>, teamId: string): Nullable<string> | Promise<Nullable<string>>;
```

```
error TS1016: A required parameter cannot follow an optional parameter.
```
