import React from "react";
import Header from "./Header";
import Blogs from "./Blogs";
import Newform from "./Newform";
import Editform from "./Editform";
import Snowfall from "react-snowfall";

function App() {
  const [newPost, setNewPost] = React.useState(false);
  const [editRequest, setEditRequest] = React.useState(false);
  const [editPost, setEditPost] = React.useState(null);
  function handleNewPost() {
    setNewPost(newPost ? false : true);
    setEditRequest(false);
    setEditPost(null);
  }

  function openEdit(blog) {
    setNewPost(false); 
    setEditPost(blog);
    setEditRequest(true);
  }

  function closeEdit() {
    console.log("✅ closeEdit called");
    setEditRequest(false);
    setEditPost(null);
  }

  return (
    
    <div>
      <Snowfall />
      <Header />

      <main className="main">
        <div className="container">
          {newPost ? (
            <Newform onPublish={handleNewPost} />
          ) : editRequest ? (
            <Editform onDone={closeEdit} post={editPost} />
          ) : (
            <Blogs onCreatePost={handleNewPost} onMakeEdit={openEdit} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
