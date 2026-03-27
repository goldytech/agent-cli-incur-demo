const BASE_URL = "https://jsonplaceholder.typicode.com";

export const api = {
  async createPost(input: { title: string; body: string; userId: number }) {
    const res = await fetch(`${BASE_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    return res.json();
  },

  async getPost(input: { id: number }) {
    const res = await fetch(`${BASE_URL}/posts/${input.id}`);
    return res.json();
  },
};
