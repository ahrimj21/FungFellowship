export default function VideoCard({ title, url, description }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "12px",
        width: "320px",
        background: "white",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>{title}</h3>

      <iframe
        width="100%"
        height="200"
        src={url}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{
          borderRadius: "10px",
          border: "none",
          marginBottom: "10px",
        }}
      ></iframe>

      {description && (
        <p style={{ fontSize: "0.9rem", color: "#555" }}>{description}</p>
      )}
    </div>
  );
}
