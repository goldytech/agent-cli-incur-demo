import { Cli, z } from "incur";
import { api } from "./api";

export const cli = Cli.create("demo-cli", {
  description: "Demo CLI for posts API",
});

const post = Cli.create("post", { description: "Post operations" });

post.command("create", {
  description: "Create a post",
  args: z.object({
    title: z.string().describe("Post title"),
    body: z.string().describe("Post body"),
    userId: z.coerce.number().describe("Author user ID"),
  }),
  async run(c) {
    try {
      const result = await api.createPost(c.args);
      return c.ok({ id: result.id, title: result.title });
    } catch (e) {
      return c.error({ code: "CREATE_FAILED", message: (e as Error).message });
    }
  },
});

post.command("get", {
  description: "Get a post",
  args: z.object({
    id: z.coerce.number().describe("Post ID"),
  }),
  async run(c) {
    try {
      const result = await api.getPost({ id: c.args.id });
      return c.ok(result);
    } catch (e) {
      return c.error({ code: "GET_FAILED", message: (e as Error).message });
    }
  },
});

cli.command(post);
