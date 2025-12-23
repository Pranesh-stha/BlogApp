import React from "react";
import axios from "axios";

function Blogs({ onCreatePost, onMakeEdit }) {
  const [blogs, setBlogs] = React.useState([]);

  async function loadData() {
    const reponse = await axios.get("http://localhost:5000/blogs");
    setBlogs(reponse.data);
  }

  async function handleDelete(id) {
    try {
      await axios.delete(`http://localhost:5000/blogs/${id}`);

      // remove from UI without refetch
      setBlogs((prev) => prev.filter((b) => b.id !== id));

      // OR if you prefer refetch:
      // await loadData();
    } catch (err) {
      console.log("Delete failed:", err);
    }
  }

  React.useEffect(() => {
    loadData();
  }, []);

  if (blogs.length === 0) {
    return (
      <div>
        <div className="action-bar">
          <span className="btn-create" onClick={onCreatePost}>
            Create a Post
          </span>
        </div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="action-bar">
        <span className="btn-create" onClick={onCreatePost}>
          Create a Post
        </span>
      </div>

      {blogs.map((blog, index) => (
        <article className="post-card" key={index}>
          <h2 className="post-title">{blog.title}</h2>

          <div className="post-meta">
            <span className="post-date">{blog.date}</span>
            <span className="post-author">By {blog.author}</span>
          </div>

          <p className="post-content">{blog.content}</p>

          <div className="post-actions">
            <button
              className="btn-action btn-edit"
              onClick={() => onMakeEdit(blog)}
            >
              Edit
            </button>
            <button className="btn-action btn-delete" onClick={() => handleDelete(blog.id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default Blogs;
