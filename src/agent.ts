import { cli } from "./cli";

export async function runAgent() {
  console.log("🤖 Agent deciding action...\n");

  await cli.serve([
    "post", "create",
    "Hello from agent",
    "Created via CLI abstraction",
    "1",
  ]);
}
