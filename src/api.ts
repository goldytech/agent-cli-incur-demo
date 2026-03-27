const BASE_URL = "https://jsonplaceholder.typicode.com";

export const api = {
  async createPost(input: { title: string; body: string; userId: number }) {
    try {
      const res = await fetch(`${BASE_URL}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      return res.json();
    } catch (e) {
      throw new Error(`Failed to create post: ${(e as Error).message}`);
    }
  },

  async getPost(input: { id: number }) {
    try {
      const res = await fetch(`${BASE_URL}/posts/${input.id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      return res.json();
    } catch (e) {
      throw new Error(`Failed to get post: ${(e as Error).message}`);
    }
  },
};
