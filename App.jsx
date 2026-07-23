import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addPost, deletePost } from "./features/posts/postsSlice";

import "./App.css";

function App() {
  const dispatch = useDispatch();

  const posts = useSelector((state) => state.posts.posts);
  const platforms = useSelector((state) => state.platforms.platforms);

  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState(platforms[0]);
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !date) {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      addPost({
        id: Date.now(),
        title,
        platform,
        date,
      })
    );

    setTitle("");
    setDate("");
  };

  return (
    <div className="container">
      <h1>Social Media Scheduler Dashboard</h1>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
        >
          {platforms.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button type="submit">
          Schedule Post
        </button>

      </form>

      <hr />

      <h2>Scheduled Posts</h2>

      {posts.length === 0 ? (
        <p>No Posts Scheduled</p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px 0",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{post.title}</h3>

            <p>
              <strong>Platform:</strong> {post.platform}
            </p>

            <p>
              <strong>Date:</strong> {post.date}
            </p>

            <button
              onClick={() => dispatch(deletePost(post.id))}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;