import MapView from "../components/MapView";

export default function ResourcesMap() {
  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Local Emergency & Harm Reduction Resources</h1>

      {/* MAP FULL WIDTH */}
      <div style={styles.mapWrapper}>
        <MapView />
      </div>

      {/* COLOR-CODED LEGEND — CENTERED */}
      <div style={legendStyles.container}>
        <div style={legendStyles.item}>
          <span style={{ ...legendStyles.dot, background: "#0077cc" }}></span>
          Emergency Services
        </div>

        <div style={legendStyles.item}>
          <span style={{ ...legendStyles.dot, background: "#28a745" }}></span>
          Harm Reduction Sites
        </div>

        <div style={legendStyles.item}>
          <span style={{ ...legendStyles.dot, background: "#d9534f" }}></span>
          Naloxone Access
        </div>
      </div>
    </div>
  );
}

//
// PAGE STYLES
//
const styles = {
  page: {
    width: "100vw",
    margin: 0,
    padding: 0,
    overflowX: "hidden",
    position: "relative",
  },

  title: {
    textAlign: "center",
    margin: "20px 0 10px",
    fontSize: "2.2rem",
    fontWeight: 700,
    color: "#0b3d91",
  },

  mapWrapper: {
    width: "100vw",
    height: "85vh",
  },
};

//
// LEGEND STYLES
//
const legendStyles = {
  container: {
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    padding: "15px 0",
    background: "white",
    boxShadow: "0 -2px 6px rgba(0,0,0,0.08)",
    marginTop: "-8px",
    zIndex: 5,
  },

  item: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "0.95rem",
    fontWeight: 500,
    color: "#333",
  },

  dot: {
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    display: "inline-block",
  },
};
