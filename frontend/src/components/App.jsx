import React from "react";
import Header from "./Header";
import Blogs from "./Blogs";
import Newform from "./Newform";
import Editform from "./Editform";
import LiquidEther from "./LiquidEther";

function App() {
  const [newPost, setNewPost] = React.useState(false);
  const [editRequest, setEditRequest] = React.useState(false);
  const [editPost, setEditPost] = React.useState(null);

  function handleNewPost() {
    setNewPost((prev) => !prev);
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
    <div style={{ position: "relative", minHeight: "100vh" }}>
      {/* ✅ LiquidEther BACKGROUND */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none", // keeps UI clickable
        }}
      >
        <LiquidEther
          colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* ✅ Your app UI on top */}
      <div style={{ position: "relative", zIndex: 1 }}>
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
    </div>
  );
}

export default App;
