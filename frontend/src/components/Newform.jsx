import axios from "axios";
import React from "react";

function Newform({ onPublish }) {

  const [post, setPost] = React.useState({
    title: "",
    content: "",
    name: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setPost((prevPost) => ({
      ...prevPost,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await axios.post("http://localhost:5000/blogs", {title: post.title, content: post.content, author: post.name});
    onPublish();
    setPost({ title: "", content: "", name: "" });
  }

  return (
    <div className="form-container">
      <h1 className="form-title">Make a Post</h1>
      <form className="post-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            className="form-input"
            placeholder="Enter your post title"
            required
            value={post.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="content" className="form-label">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            className="form-textarea"
            placeholder="Write your post content here..."
            required
            value={post.content}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            placeholder="Your name"
            required
            value={post.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Publish Post
          </button>
          <span className="btn-cancel" onClick={onPublish}>
            Cancel
          </span>
        </div>
      </form>
    </div>
  );
}

export default Newform;
