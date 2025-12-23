import React from "react";
import axios from "axios";

function Editform({ post, onDone }) {
  const [formData, setFormData] = React.useState(post);

  React.useEffect(() => {
    setFormData(post);
  }, [post]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    console.log("✅ Editform submit fired");
    console.log("✅ calling onDone()");
      onDone();

    try {
      await axios.patch(`http://localhost:5000/blogs/${formData.id}`, {
        title: formData.title,
        content: formData.content,
        author: formData.author,
      });
      
    } catch (err) {
      console.log("PATCH error:", err);
    }
  }

  if (!formData) return null;

  return (
    <div className="form-container">
      <h1 className="form-title">Edit your Post</h1>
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
            value={formData.title}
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
            value={formData.content}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Author
          </label>
          <input
            type="text"
            id="author"
            name="author"
            className="form-input"
            placeholder="Your name"
            required
            value={formData.author}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Confirm Edits
          </button>
          <span className="btn-cancel" onClick={onDone}>
            Cancel
          </span>
        </div>
      </form>
    </div>
  );
}

export default Editform;
