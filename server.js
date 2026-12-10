const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory data (resets when server restarts)
const db = {
  projects: [
    { id: 1, title: "Sample Project", description: "My first project" },
  ],
  skills: [
    { id: 1, title: "HTML", description: "Building web pages" },
  ],
};
let nextId = 2;

function makeRoutes(name) {
  const list = db[name];

  app.get(`/api/${name}`, (req, res) => res.json(list));

  app.post(`/api/${name}`, (req, res) => {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: "Title and description are required" });
    }
    const item = { id: nextId++, title, description };
    list.push(item);
    res.status(201).json(item);
  });

  app.put(`/api/${name}/:id`, (req, res) => {
    const item = list.find((i) => i.id === Number(req.params.id));
    if (!item) return res.status(404).json({ error: "Not found" });
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: "Title and description are required" });
    }
    item.title = title;
    item.description = description;
    res.json(item);
  });

  app.delete(`/api/${name}/:id`, (req, res) => {
    const index = list.findIndex((i) => i.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Not found" });
    list.splice(index, 1);
    res.json({ message: "Deleted" });
  });
}

makeRoutes("projects");
makeRoutes("skills");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));