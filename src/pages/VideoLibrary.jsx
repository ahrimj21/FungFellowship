import { useState, useEffect } from "react";
import VideoCard from "../components/VideoCard.jsx";
import videos from "../data/videos.json";

const categories = {
  foundations: "Foundations",
  recognizing: "Recognizing",
  science: "Science",
  healing: "Healing",
};

export default function VideoLibrary() {
  const [activeCategory, setActiveCategory] = useState("foundations");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeCategory]);

  return (
    <div style={styles.pageWrapper}>

      {/* CENTERED PAGE CONTENT */}
      <div style={styles.centeredContent}>

        {/* HERO SECTION */}
        <section style={styles.hero}>
          <h1 style={styles.heroTitle}>Opioid SafeGuide Video Library</h1>
          <p style={styles.heroSubtitle}>
            Educational videos on opioid safety, overdose response, and pathways to healing.
          </p>
        </section>

        {/* FILTER TABS */}
        <div style={styles.tabsContainer}>
          {Object.entries(categories).map(([key, label]) => {
            const isActive = activeCategory === key;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                style={{
                  ...styles.tab,
                  ...(isActive ? styles.activeTab : styles.inactiveTab),
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* CATEGORY CONTENT */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>{categories[activeCategory]}</h2>
          <p style={styles.sectionDescription}>{getDescription(activeCategory)}</p>

          <div style={styles.grid}>
            {videos[activeCategory].map((v, i) => (
              <VideoCard key={i} {...v} />
            ))}
          </div>
        </section>
      </div>

      {/* BACK TO TOP */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={styles.backToTop}
      >
        ↑
      </button>
    </div>
  );
}

/* CATEGORY DESCRIPTIONS */
function getDescription(category) {
  switch (category) {
    case "foundations":
      return "Learn the basics: what opioids are, how misuse happens, and how to stay safe.";
    case "recognizing":
      return "Identify signs of overdose and learn how to administer Narcan safely.";
    case "science":
      return "Explore the neuroscience behind addiction, withdrawal, and treatment.";
    case "healing":
      return "Discover recovery options, treatment methods, and support resources.";
    default:
      return "";
  }
}

/* STYLES */
const styles = {
  pageWrapper: {
    width: "100vw",
    overflowX: "hidden",
    background: "white",
    margin: 0,
    padding: 0,
  },

  centeredContent: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 20px 80px",
    textAlign: "center",
  },

  hero: {
    paddingTop: "60px",
    paddingBottom: "20px",
  },

  heroTitle: {
    fontSize: "3rem",
    fontWeight: "700",
    color: "#0b3d91",
    marginBottom: "10px",
  },

  heroSubtitle: {
    fontSize: "1.2rem",
    color: "#555",
    maxWidth: "650px",
    margin: "0 auto",
    lineHeight: "1.5",
  },

  tabsContainer: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginTop: "30px",
  },

  tab: {
    padding: "10px 22px",
    borderRadius: "25px",
    fontSize: "1rem",
    borderWidth: "2px",
    borderStyle: "solid",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  activeTab: {
    backgroundColor: "#0b3d91",
    borderColor: "#0b3d91",
    color: "white",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
  },

  inactiveTab: {
    backgroundColor: "white",
    color: "#0b3d91",
    borderColor: "#0b3d91",
  },

  section: {
    marginTop: "40px",
  },

  sectionTitle: {
    fontSize: "2.2rem",
    fontWeight: "700",
    marginBottom: "5px",
    color: "#1a1a1a",
  },

  sectionDescription: {
    color: "#555",
    marginBottom: "30px",
    maxWidth: "700px",
    marginLeft: "auto",
    marginRight: "auto",
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "25px",
    justifyContent: "center",
  },

  backToTop: {
    position: "fixed",
    bottom: "40px",
    right: "40px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "#0b3d91",
    color: "white",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.25)",
    zIndex: 1000,
  },
};
