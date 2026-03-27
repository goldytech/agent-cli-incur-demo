import { cli } from "./cli";
import { runAgent } from "./agent";

async function main() {
  await runAgent(); // comment this if you want pure CLI mode
  cli.serve();
}

await main();
