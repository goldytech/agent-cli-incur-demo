# demo-cli

A TypeScript CLI built with [incur](https://github.com/wevm/incur) that wraps the [JSONPlaceholder](https://jsonplaceholder.typicode.com) posts API. Demonstrates command groups, positional args with Zod schemas, and programmatic invocation from an agent.

## Commands

```
demo-cli post create <title> <body> <userId>   Create a post
demo-cli post get <id>                          Get a post by ID
```

## Quick Start

```bash
npm install
npm run dev          # run agent + interactive CLI
```

### Run as CLI

```bash
npx tsx src/bin.ts post get 1
npx tsx src/bin.ts post create "My Title" "My Body" 1
```

### Global Install

```bash
sudo npm link
demo-cli post get 1
demo-cli --help
```

## Project Structure

```
src/
  cli.ts    — CLI command definitions (incur)
  api.ts    — HTTP client (fetch wrapper)
  agent.ts  — programmatic CLI invocation
  bin.ts    — CLI entry point (cli.serve)
  index.ts  — dev entry point (agent + CLI)
```

## Tech Stack

- [incur](https://github.com/wevm/incur) — CLI framework with Zod schemas
- [tsx](https://github.com/privatenumber/tsx) — TypeScript execution
- TypeScript (ES2022, strict mode, ESM)

## Development

```bash
npm run dev              # agent runs first, then interactive CLI
npx tsc --noEmit         # typecheck
npx tsx src/bin.ts --help
```
