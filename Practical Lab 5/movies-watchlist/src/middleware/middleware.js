import express, { json } from "express";
const app = express();
app.use(json());

const posts = ["fgdgdgdsg", "dfgdfgdfg", "dfgdfgdfg"];
let nextId = 1;

app.post("/posts", (req, res) => {
  const post = {
    id: nextId++,
    title: req.body["title"],
    content: req.body["content"],
  };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  console.log(`Posts: ${JSON.stringify(posts)}`);
  res.status(201).json(post);
});

app.delete("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1)[0];
  console.log(`Deleted post ${JSON.stringify(deletedPost)}`);
  res.status(200).json(deletedPost);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});