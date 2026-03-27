# AGENTS.md

## Project Overview

A small TypeScript CLI/demo project using the `incur` CLI framework to interact with the JSONPlaceholder API. ESM modules (`"type": "module"` in package.json).

## Build / Dev / Test Commands

- **Run the app:** `npm run dev` (runs `tsx src/index.ts`)
- **Typecheck:** `npx tsc --noEmit` (no dedicated npm script; uses `tsconfig.json` with `strict: true`)
- **Lint / Format:** No linter or formatter is configured. Follow existing code style manually.
- **Tests:** No test framework is installed. If tests are added, update this section with the command (e.g., `npx vitest run src/path/to/file.test.ts`).

## Code Style Guidelines

### Language & Modules

- TypeScript, ESM only (`import`/`export`). Never use `require`.
- Target: ES2022, moduleResolution: Bundler.
- Strict mode is enabled — all code must satisfy `tsc --noEmit`.
- `skipLibCheck: true` is set in `tsconfig.json` to ignore third-party type issues.

### Imports

- Use relative paths with explicit `./` prefix: `import { cli } from "./cli";`
- Named exports preferred over default exports.
- Group imports: external packages first, then local imports (one blank line between groups when there are 3+ imports).

### Naming

- `camelCase` for variables, functions, parameters.
- `PascalCase` for types, interfaces, classes.
- `UPPER_SNAKE_CASE` for module-level constants (e.g., `BASE_URL`).
- File names: `kebab-case.ts`.

### Functions & Async

- Prefer `async`/`await` over raw Promises.
- Use arrow functions for short callbacks; `async function` for exported top-level functions.

### Types

- Use `incur`'s `z` (re-exported Zod) for CLI argument/option schemas instead of manual type annotations.
- Annotate return types explicitly on exported non-incur functions.
- Avoid `any` — use `unknown` and narrow if needed.

### Formatting

- 2-space indentation.
- Semicolons required.
- Single quotes for strings are acceptable; double quotes also used — match surrounding code.
- Trailing commas in multi-line objects/arrays.
- Opening brace on same line, closing brace on its own line.

### Error Handling

Error handling follows a two-layer pattern:

**Layer 1 — `api.ts` (HTTP):** Wrap `fetch` calls in `try/catch`. Check `res.ok` and throw descriptive errors on HTTP failures. Re-throw with context (e.g., `"Failed to get post: HTTP 404: Not Found"`).

```ts
async getPost(input: { id: number }) {
  try {
    const res = await fetch(`${BASE_URL}/posts/${input.id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
  } catch (e) {
    throw new Error(`Failed to get post: ${(e as Error).message}`);
  }
}
```

**Layer 2 — `cli.ts` (CLI):** Wrap API calls in `try/catch` inside `run`. Use `c.ok(data)` for success and `c.error({ code, message })` for failures. Both return `never` and produce structured output.

```ts
async run(c) {
  try {
    const result = await api.getPost({ id: c.args.id });
    return c.ok(result);
  } catch (e) {
    return c.error({ code: "GET_FAILED", message: (e as Error).message });
  }
}
```

Error codes are `SCREAMING_SNAKE_CASE` strings (e.g., `CREATE_FAILED`, `GET_FAILED`).

### General Patterns

- Export an object namespace for related functions (e.g., `export const api = { ... }`).
- Keep modules small and single-purpose: `api.ts` for HTTP, `cli.ts` for CLI definitions, `agent.ts` for orchestration logic.
- Top-level `await` is allowed in the entry point (`src/index.ts`).
- Use emoji in `console.log` for user-facing agent output (existing convention).

## incur Framework Conventions

### Creating CLIs

Import `Cli` and `z` from `"incur"`. Use `Cli.create()` for the root and any command groups:

```ts
import { Cli, z } from "incur";

export const cli = Cli.create("demo-cli", { description: "My CLI" });
```

### Defining Commands

Commands use `args` (positional) with Zod schemas. The `run` callback receives a single context `c`:

```ts
cli.command("greet", {
  description: "Greet someone",
  args: z.object({
    name: z.string().describe("Name to greet"),
  }),
  async run(c) {
    return { message: `hello ${c.args.name}` };
  },
});
```

### Command Groups

Create a separate `Cli` instance for the group, register subcommands, then mount it on the root:

```ts
const post = Cli.create("post", { description: "Post operations" });
post.command("create", { /* ... */ });
post.command("get", { /* ... */ });
cli.command(post); // mounts as `demo-cli post create`, `demo-cli post get`
```

### Programmatic Invocation

Use `cli.serve(argv)` to invoke commands from code (e.g., from an agent):

```ts
await cli.serve(["post", "create", "--title", "Hello", "--body", "World", "--userId", "1"]);
```

### Key API Surface

- `cli.command(name, definition)` — register a command with `args`, `options`, `run`.
- `cli.command(subCli)` — mount a sub-CLI as a command group.
- `cli.serve(argv?)` — parse argv and run the matched command.
- `cli.use(handler)` — register middleware.
- `z` — Zod re-export for defining schemas.
- `c.args` — parsed positional arguments in `run`.
- `c.ok(data)` / `c.error({ code, message })` — structured output (optional, return data directly for simple cases).

## File Structure

```
src/
  index.ts   — entry point, wires agent + CLI
  agent.ts   — agent orchestration logic (uses cli.serve with argv)
  api.ts     — HTTP client (fetch wrapper)
  cli.ts     — CLI command definitions using incur
```

## Dependencies

- `incur` — CLI framework (`Cli`, `z`, command chaining, context `c`)
- `node-fetch` — installed but native `fetch` is used in practice (ES2022)
- `tsx` — TypeScript execution (dev)
- `typescript` — compiler (dev)

## PR / Commit Guidelines

- Run `npx tsc --noEmit` before committing to ensure no type errors.
- Keep commits focused: one logical change per commit.
- Commit message style: imperative mood, lowercase subject (e.g., "add post delete command").
