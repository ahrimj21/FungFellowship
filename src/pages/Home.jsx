export default function Home() {
    return (
      <div style={pageStyles}>
        {/* HERO SECTION */}
        <section style={heroSection}>
          <h1 style={heroTitle}>Opioid SafeGuide</h1>
  
          <p style={heroSubtitle}>Protecting Your Health & Community</p>
  
          <p style={heroText}>
            Learn to use opioids safely, recognize overdose warning signs,
            access Narcan, and find local harm-reduction resources in the Bay Area.
          </p>
  
          <div style={heroButtons}>
            <a href="/videos" style={primaryButton}>Video Library</a>
            <a href="/resources" style={secondaryButton}>Find Local Resources</a>
          </div>
        </section>
  
        {/* INFO SECTIONS */}
        <section style={infoSection}>
          <h2 style={infoTitle}>Understanding Opioids</h2>
  
          <div style={cardGrid}>
            {infoSections.map((sec, i) => (
              <div key={i} style={card}>
                <h3 style={cardTitle}>{sec.icon} {sec.title}</h3>
                <p style={cardText}>{sec.text}</p>
              </div>
            ))}
          </div>
        </section>
  
        {/* FEATURED STORIES SECTION */}
        <section style={featureSection}>
          <h2 style={featureTitle}>Featured Recovery Stories</h2>
          <p style={featureSubtitle}>
            Real stories of strength, resilience, and new beginnings.
          </p>
  
          <div style={featureGrid}>
            <a
              href="https://recoverycentersofamerica.com/blogs/living-recovery-true-stories-of-addiction-recovery/"
              target="_blank"
              rel="noopener noreferrer"
              style={storyCard}
            >
              <h3 style={storyTitle}>Living in Recovery</h3>
              <p style={storyText}>
                Inspiring firsthand accounts from individuals rebuilding their lives after addiction.
              </p>
              <span style={storyLink}>Read More →</span>
            </a>
  
            <a
              href="https://uoflhealth.org/news/a-story-of-hope-one-mans-journey-to-overcoming-addiction/"
              target="_blank"
              rel="noopener noreferrer"
              style={storyCard}
            >
              <h3 style={storyTitle}>A Journey of Hope</h3>
              <p style={storyText}>
                One man's powerful journey through addiction, treatment, and lifelong recovery.
              </p>
              <span style={storyLink}>Read More →</span>
            </a>
  
            <a
              href="https://www.massmed.org/Physician_Health_Services/Helping_Yourself_and_Others/A_Personal_Story_of_Addiction/"
              target="_blank"
              rel="noopener noreferrer"
              style={storyCard}
            >
              <h3 style={storyTitle}>A Personal Story of Healing</h3>
              <p style={storyText}>
                A physician shares a deeply personal story about addiction, treatment, and hope.
              </p>
              <span style={storyLink}>Read More →</span>
            </a>
          </div>
        </section>
      </div>
    );
  }
  
  /* --------------------
     STYLES
  -------------------- */
  
  const pageStyles = {
    width: "100vw",
    maxWidth: "100%",
    overflowX: "hidden",
    margin: 0,
    padding: 0,
  };
  
  const heroSection = {
    width: "100%",
    padding: "80px 20px",
    textAlign: "center",
    background: "linear-gradient(to bottom, #f6f9fc, #e9eef5)",
  };
  
  const heroTitle = {
    fontSize: "3.2rem",
    fontWeight: 700,
    marginBottom: 10,
    color: "#0b3d91",
  };
  
  const heroSubtitle = {
    fontSize: "1.3rem",
    fontWeight: 500,
    color: "#333",
    marginBottom: "10px",
  };
  
  const heroText = {
    color: "#555",
    maxWidth: "650px",
    margin: "0 auto 30px",
    lineHeight: 1.6,
  };
  
  const heroButtons = {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
  };
  
  const primaryButton = {
    padding: "12px 24px",
    background: "#0b3d91",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "500",
  };
  
  const secondaryButton = {
    padding: "12px 24px",
    background: "#1e88e5",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "500",
  };
  
  const infoSection = {
    padding: "60px 20px",
    background: "white",
  };
  
  const infoTitle = {
    textAlign: "center",
    marginBottom: "40px",
    fontSize: "2.2rem",
    fontWeight: 700,
  };
  
  const cardGrid = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px",
  };
  
  const card = {
    width: "260px",
    padding: "20px",
    borderRadius: "12px",
    background: "#f3f4f7",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
  };
  
  const cardTitle = {
    marginBottom: "10px",
    fontSize: "1.15rem",
    color: "#0b3d91",
  };
  
  const cardText = {
    color: "#444",
    lineHeight: 1.5,
  };
  
  /* ------- FEATURE STORIES ------- */
  
  const featureSection = {
    marginTop: "60px",
    padding: "20px",
    maxWidth: "1000px",
    margin: "0 auto",
  };
  
  const featureTitle = {
    fontSize: "2rem",
    fontWeight: 700,
    color: "#0b3d91",
    textAlign: "center",
  };
  
  const featureSubtitle = {
    color: "#555",
    marginBottom: "25px",
    textAlign: "center",
  };
  
  const featureGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
  };
  
  const storyCard = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    textDecoration: "none",
    color: "inherit",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  };
  
  const storyTitle = {
    fontSize: "1.2rem",
    fontWeight: 600,
    marginBottom: "10px",
  };
  
  const storyText = {
    color: "#444",
    marginBottom: "15px",
  };
  
  const storyLink = {
    color: "#0b3d91",
    fontWeight: 600,
  };
  
  /* ------- INFO SECTIONS DATA ------- */
  
  const infoSections = [
    { title: "What Are Opioids?", icon: "💊", text: "Opioids treat pain but can become addictive if misused." },
    { title: "Risks & Safety", icon: "⚠️", text: "Opioids suppress breathing; safe use reduces risk." },
    { title: "Overdose Signs", icon: "🚨", text: "Blue lips, slow breathing, cold skin—call 911." },
    { title: "Naloxone (Narcan)", icon: "🩺", text: "Narcan reverses opioid overdose and is widely available." },
  ];
  