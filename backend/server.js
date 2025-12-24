import express from "express";
import cors from "cors";
import axios from "axios";
import fs from "fs";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

function fetchData() {
  try {
    const data = fs.readFileSync("blogs.json", "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading blogs.json:", error);
    return [];
  }
}

app.get("/blogs", (req, res) => {
  const blogs = fetchData();
  res.json(blogs);
});

app.post("/blogs", (req, res) => {
  const { title, content, author } = req.body;

  const blogs = fetchData();
  const id = blogs.length ? blogs[blogs.length - 1].id + 1 : 1;

  const newBlog = {
    id,
    title,
    content,
    author,
    date: new Date().toISOString().split("T")[0],
  };

  blogs.push(newBlog);

  fs.writeFile("blogs.json", JSON.stringify(blogs, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
    res.status(201).json(newBlog);
  });
});

app.patch("/blogs/:id", (req, res) => {
  const { id } = req.params;
  const { title, content, author } = req.body;

  const blogs = fetchData();
  const index = blogs.findIndex(b => b.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ message: "Blog not found" });
  }

  blogs[index] = {
    ...blogs[index],
    title: title ?? blogs[index].title,
    content: content ?? blogs[index].content,
    author: author ?? blogs[index].author,
  };

  fs.writeFile("blogs.json", JSON.stringify(blogs, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
    res.json(blogs[index]);
  });
});

app.delete("/blogs/:id", (req, res) => {
  const { id } = req.params;

  const blogs = fetchData();
  const index = blogs.findIndex((b) => b.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ message: "Blog not found" });
  }

  const deletedBlog = blogs.splice(index, 1)[0];

  fs.writeFile("blogs.json", JSON.stringify(blogs, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
    // return the deleted item (optional but nice)
    res.json({ message: "Blog deleted", deleted: deletedBlog });
  });
});





app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
