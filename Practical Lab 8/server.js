const express = require("express");
const app = express();
app.use(express.json());

const posts = [];
let nextId = 1;

// CREATE
app.post("/posts", (req, res) => {
  const post = {
    id: nextId++,
    title: req.body["title"],
    content: req.body["content"],
  };
  posts.push(post);
  res.status(201).json(post);
});

// READ all
app.get("/posts", (req, res) => {
  res.json(posts);
});

// READ one
app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

// UPDATE
app.put("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  post.title = req.body["title"] ?? post.title;
  post.content = req.body["content"] ?? post.content;
  res.json(post);
});

// DELETE
app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Post not found" });
  posts.splice(index, 1);
  res.status(204).end();
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});