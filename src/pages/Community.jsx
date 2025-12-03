import { useState } from "react";
document.body.style.margin = 0;
document.documentElement.style.margin = 0;

// Generate random anonymous avatars
function generateAvatar() {
  const seed = Math.random().toString(36).substring(2, 10);
  return `https://api.dicebear.com/7.x/thumbs/svg?seed=${seed}`;
}

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("General");
  const [sortBy, setSortBy] = useState("new");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [userAvatar] = useState(generateAvatar());
  const [isVerifiedMedical, setIsVerifiedMedical] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [license, setLicense] = useState("");
  const [credential, setCredential] = useState("");

  function submitPost() {
    if (!newTitle || !newPost) return;

    setPosts((prev) => [
      {
        id: Date.now(),
        title: newTitle,
        text: newPost,
        category: newCategory,
        replies: [],
        upvotes: 0,
        avatar: userAvatar,
        isVerifiedMedical,
      },
      ...prev,
    ]);

    setNewPost("");
    setNewTitle("");
    setNewCategory("General");
  }

  function sortedPosts() {
    const sorted = [...posts].sort((a, b) =>
      sortBy === "top" ? b.upvotes - a.upvotes : b.id - a.id
    );

    return sorted.filter((post) =>
      categoryFilter === "All" ? true : post.category === categoryFilter
    );
  }

  function verifyUser() {
    if (!license || !credential) return;
    setIsVerifiedMedical(true);
    setShowVerifyModal(false);
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Dose of Support 💙</h1>

      <p style={styles.subtitle}>
        A safe, anonymous space to share stories, ask questions, and support
        others — no prescription needed.
      </p>

      {/* Sort, Filter, Verify */}
      <div style={styles.topRow}>
        {/* Sort by */}
        <select
          style={styles.sortSelect}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="new">Newest</option>
          <option value="top">Top (Most Upvoted)</option>
        </select>

        {/* Category Filter */}
        <select
          style={styles.sortSelect}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Posts</option>
          <option value="General">💬 General</option>
          <option value="Question">❓ Questions</option>
          <option value="Advice">💡 Advice</option>
          <option value="Support">💙 Support</option>
          <option value="Harm Reduction">🛟 Harm Reduction</option>
          <option value="Medical">🩺 Medical</option>
        </select>

        {/* Verify */}
        <button
          style={{
            ...styles.verifyBtn,
            background: isVerifiedMedical ? "#0b3d91" : "#aaa",
          }}
          onClick={() => setShowVerifyModal(true)}
        >
          {isVerifiedMedical ? "Verified Medical ✓" : "Verify Medical License"}
        </button>
      </div>

      {/* Verification Modal */}
      {showVerifyModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            {/* Close Button */}
            <button
              onClick={() => setShowVerifyModal(false)}
              style={styles.closeButton}
            >
              ×
            </button>

            <h3 style={styles.modalTitle}>Verify Medical Credentials</h3>

            <input
              style={styles.modalInput}
              placeholder="Medical License Number"
              value={license}
              onChange={(e) => setLicense(e.target.value)}
            />

            <select
              style={styles.modalInput}
              value={credential}
              onChange={(e) => setCredential(e.target.value)}
            >
              <option value="">Select Credential</option>
              <option>MD / DO</option>
              <option>RN / NP</option>
              <option>EMT / Paramedic</option>
              <option>Pharmacist</option>
              <option>Licensed Counselor</option>
            </select>

            <button style={styles.button} onClick={verifyUser}>
              Submit Verification Request
            </button>
          </div>
        </div>
      )}

      {/* New Post Box */}
      <div style={styles.newPostBox}>
        <input
          style={styles.input}
          placeholder="Post title…"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />

        {/* Category select when posting */}
        <select
          style={styles.input}
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        >
          <option value="General">💬 General</option>
          <option value="Question">❓ Question</option>
          <option value="Advice">💡 Advice</option>
          <option value="Support">💙 Support</option>
          <option value="Harm Reduction">🛟 Harm Reduction</option>
          <option value="Medical">🩺 Medical</option>
        </select>

        <textarea
          style={styles.textarea}
          placeholder="Write your question or story…"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />

        <button style={styles.button} onClick={submitPost}>
          Post Anonymously
        </button>
      </div>

      {/* Feed */}
      <div style={styles.feed}>
        {sortedPosts().map((post) => (
          <Post
            key={post.id}
            post={post}
            posts={posts}
            setPosts={setPosts}
            userAvatar={userAvatar}
            isVerifiedUser={isVerifiedMedical}
          />
        ))}
      </div>
    </div>
  );
}

/* ----------------------- POST COMPONENT ----------------------- */

function Post({ post, posts, setPosts, userAvatar, isVerifiedUser }) {
  const [replyText, setReplyText] = useState("");

  function addReply() {
    if (!replyText) return;

    const updated = posts.map((p) =>
      p.id === post.id
        ? {
            ...p,
            replies: [
              ...p.replies,
              {
                id: Date.now(),
                text: replyText,
                avatar: userAvatar,
                isVerifiedMedical: isVerifiedUser,
              },
            ],
          }
        : p
    );

    setPosts(updated);
    setReplyText("");
  }

  function upvote() {
    const updated = posts.map((p) =>
      p.id === post.id ? { ...p, upvotes: p.upvotes + 1 } : p
    );
    setPosts(updated);
  }

  return (
    <div style={styles.postCard}>
      {/* Header */}
      <div style={styles.postHeader}>
        <img src={post.avatar} style={styles.avatar} />
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <h3 style={styles.postTitle}>{post.title}</h3>

          {/* Category Tag */}
          <span style={styles.categoryTag}>{post.category}</span>

          {post.isVerifiedMedical && (
            <span style={styles.badge}>✔ Clinician</span>
          )}
        </div>
      </div>

      {/* Body */}
      <p style={styles.postText}>{post.text}</p>

      {/* Upvote */}
      <button style={styles.upvoteBtn} onClick={upvote}>
        ⬆ {post.upvotes}
      </button>

      {/* Reply */}
      <div style={styles.replySection}>
        <textarea
          style={styles.replyInput}
          placeholder="Reply anonymously…"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
        />
        <button style={styles.replyButton} onClick={addReply}>
          Reply
        </button>
      </div>

      {/* Replies */}
      {post.replies.map((r) => (
        <div key={r.id} style={styles.replyBubble}>
          <img src={r.avatar} style={styles.replyAvatar} />
          <div>
            {r.isVerifiedMedical && (
              <span style={styles.badgeSmall}>✔ Clinician</span>
            )}
            <p>{r.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------- STYLES -------------------------- */

const styles = {
  container: {
    padding: "0px 20px 40px",
    maxWidth: "800px",
    margin: "0 auto",
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },

  title: { fontSize: "2.6rem", color: "#0b3d91", fontWeight: 700 },
  subtitle: { color: "#555", marginBottom: "25px" },

  topRow: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "20px",
  },

  sortSelect: {
    padding: "8px 15px",
    borderRadius: "6px",
    border: "1px solid #aaa",
    cursor: "pointer",
  },

  verifyBtn: {
    padding: "8px 15px",
    borderRadius: "6px",
    color: "white",
    border: "none",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },

  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },

  modal: {
    position: "relative",
    background: "white",
    padding: "25px",
    borderRadius: "10px",
    width: "320px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },

  closeButton: {
    position: "absolute",
    top: "8px",
    right: "10px",
    background: "transparent",
    border: "none",
    fontSize: "1.6rem",
    color: "#444",
    cursor: "pointer",
  },

  modalTitle: { fontWeight: 700, marginBottom: "10px" },
  modalInput: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  newPostBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    marginBottom: "30px",
    width: "100%",
    boxSizing: "border-box",       // <-- Added
    overflow: "hidden"             // <-- Added
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "10px",
    boxSizing: "border-box",       // <-- Added (prevents edge overflow)
  },
  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    boxSizing: "border-box",       // <-- Added
    resize: "vertical",
  },

  button: {
    padding: "12px 20px",
    background: "#0b3d91",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px",
  },

  categoryTag: {
    background: "#eef5ff",
    color: "#0b3d91",
    fontSize: "0.75rem",
    padding: "3px 8px",
    borderRadius: "8px",
  },

  feed: { display: "flex", flexDirection: "column", gap: "20px" },

  postCard: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "100%",
    boxSizing: "border-box",
    overflow: "hidden"        // <-- forces children to stay inside rounded edges
  },

  postHeader: { display: "flex", alignItems: "center", gap: "10px" },
  avatar: { width: "40px", height: "40px", borderRadius: "50%" },

  postTitle: { fontSize: "1.1rem", fontWeight: 700 },
  postText: { marginTop: "10px" },

  badge: {
    background: "#0b3d91",
    color: "white",
    padding: "2px 6px",
    borderRadius: "5px",
    fontSize: "0.75rem",
  },

  badgeSmall: {
    background: "#0b3d91",
    color: "white",
    padding: "1px 4px",
    borderRadius: "4px",
    fontSize: "0.65rem",
  },

  upvoteBtn: {
    marginTop: "10px",
    padding: "5px 10px",
    background: "#eee",
    borderRadius: "6px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },

  replySection: { 
    marginTop: "15px",
    display: "flex",
    flexDirection: "column",   // <-- stacks textarea and button
    gap: "10px",
    width: "100%",
    boxSizing: "border-box"
  },

  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    boxSizing: "border-box",       // <-- Added
    resize: "vertical",
  },

  replyButton: {
    alignSelf: "flex-start",   // <-- keeps button aligned left under textarea
    padding: "8px 16px",
    background: "#0b3d91",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },  

  replyBubble: {
    background: "#f5f7fb",
    padding: "10px",
    borderRadius: "8px",
    marginTop: "10px",
    display: "flex",
    gap: "10px",
  },

  replyAvatar: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
  },
};