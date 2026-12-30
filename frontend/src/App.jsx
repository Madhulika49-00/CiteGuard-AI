
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [claim, setClaim] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);

useEffect(() => {
  const checkBackend = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/health");
      setBackendOnline(response.ok);
    } catch (error) {
      setBackendOnline(false);
    }
  };

  checkBackend();

  const interval = setInterval(checkBackend, 10000);

  return () => clearInterval(interval);
}, []);

  const menu = [
    { name: "Dashboard", icon: "⌂" },
    { name: "Upload Paper", icon: "↑" },
    { name: "Verify Citation", icon: "⌕" },
    { name: "Verification Result", icon: "✓" },
    { name: "Verification History", icon: "◷" },
  ];

  const getVerdict = (text) => {
    const match = text.match(
      /VERDICT:\s*(SUPPORTED|EXAGGERATED|CONTRADICTED|INSUFFICIENT EVIDENCE)/i
    );
    return match ? match[1].toUpperCase() : "INSUFFICIENT EVIDENCE";
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus("Please select a PDF first.");
      return;
    }

    setLoading(true);
    setUploadStatus("");

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("http://127.0.0.1:8000/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Upload failed");

      const ingestResponse = await fetch(
        "http://127.0.0.1:8000/api/ingest",
        { method: "POST" }
      );

      const ingestData = await ingestResponse.json();
      if (!ingestResponse.ok) {
        throw new Error(ingestData.detail || "Processing failed");
      }

      setUploadStatus(
        `PDF processed successfully! ${ingestData.chunks} chunks created.`
      );
      setActivePage("Verify Citation");
    } catch (error) {
      setUploadStatus(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!claim.trim()) {
      setResult("Please enter a citation statement.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ citing_statement: claim }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Verification failed");
      }

      setResult(data.verification_result);
      setHistory((previous) => [
        {
          claim,
          result: data.verification_result,
          verdict: getVerdict(data.verification_result),
        },
        ...previous,
      ]);
      setActivePage("Verification Result");
    } catch (error) {
      setResult(error.message);
      setActivePage("Verification Result");
    } finally {
      setLoading(false);
    }
  };

  const renderPage = () => {
    switch (activePage) {
      
case "Upload Paper":
  return (
    <section className="panel upload-panel">
      <h3>Upload your research paper</h3>
      <p>Upload the original research paper for AI-powered citation verification.</p>

      <div className="upload-area">
        <div className="upload-icon">↑</div>
        <h3>Choose your research paper</h3>
        <p>Drag and select a PDF document using the button below.</p>

        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) =>
            setSelectedFile(e.target.files[0] || null)
          }
        />

        {selectedFile && (
          <div className="document-card">
            <span className="document-icon">📄</span>
            <div>
              <strong>{selectedFile.name}</strong>
              <small>PDF document selected</small>
            </div>
          </div>
        )}

        <button
          className="primary-btn"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? "Processing document..." : "Upload & Process"}
        </button>

        {uploadStatus && (
          <div className="upload-message">
            {uploadStatus}
          </div>
        )}
      </div>
    </section>
  );

      case "Verify Citation":
        return (
          <section className="panel verification-panel">
            <h3>Verify a citation</h3>
            <p>Enter a statement from a citing research paper.</p>

            <textarea
              placeholder="Enter your citation statement here..."
              value={claim}
              onChange={(e) => setClaim(e.target.value)}
              rows="6"
            />

            <button
              className="primary-btn"
              onClick={handleVerify}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify Citation"}
            </button>
          </section>
        );

      case "Verification Result":
        return (
          <section className="panel verification-panel">
            <h3>Verification Report</h3>

            {result ? (
              <>
                <div
                  className={`verification-result ${
                    getVerdict(result) === "SUPPORTED"
                      ? "supported"
                      : getVerdict(result) === "EXAGGERATED"
                      ? "exaggerated"
                      : getVerdict(result) === "CONTRADICTED"
                      ? "contradicted"
                      : "insufficient"
                  }`}
                >
                  <h2>{getVerdict(result)}</h2>
                  <pre>{result}</pre>
                </div>

                <button
                  className="primary-btn"
                  onClick={() => {
                    setClaim("");
                    setResult("");
                    setActivePage("Verify Citation");
                  }}
                >
                  Verify Another Citation
                </button>
              </>
            ) : (
              <p>No verification result available yet.</p>
            )}
          </section>
        );

      
case "Verification History":
  return (
    <section className="panel verification-panel">
      <h3>Verification History</h3>
      <p>Your previous citation verification reports.</p>

      {history.length === 0 ? (
        <div className="empty-history">
          <span>◷</span>
          <h3>No verification history yet</h3>
          <p>Your completed citation checks will appear here.</p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item, index) => (
            <div className="history-card" key={index}>
              <div className="history-top">
                <span className="history-number">
                  #{history.length - index}
                </span>

                <span
                  className={`verdict-badge ${
                    item.verdict.toLowerCase().replaceAll(" ", "-")
                  }`}
                >
                  {item.verdict}
                </span>
              </div>

              <p className="history-claim">{item.claim}</p>

              <button
                className="secondary-btn"
                onClick={() => {
                  setResult(item.result);
                  setClaim(item.claim);
                  setActivePage("Verification Result");
                }}
              >
                View full report →
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );


      default:
        return (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">
                  ✦ INTELLIGENT RESEARCH VERIFICATION
                </span>
                <h1>
                  Trust your research.<br />
                  <span>Verify every citation.</span>
                </h1>
                <p>
                  Detect misleading claims, missing qualifications and
                  contradictions in academic research using AI.
                </p>
                <button
                  className="primary-btn"
                  onClick={() => setActivePage("Upload Paper")}
                >
                  + Start a new analysis
                </button>
              </div>

              <div className="hero-art">
                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>
                <div className="shield">✓</div>
                <span className="floating f1">AI</span>
                <span className="floating f2">✓</span>
                <span className="floating f3">✦</span>
              </div>
            </section>

            <section className="section-heading">
              <div>
                <h3>How CiteGuard works</h3>
                <p>Your research verification workflow.</p>
              </div>
              <span className="live-badge">● SYSTEM READY</span>
            </section>

            <section className="stats">
              <div className="stat-card">
                <span className="stat-icon purple">▤</span>
                <p>Documents uploaded</p>
                <h2>{selectedFile ? 1 : 0}</h2>
              </div>

              <div className="stat-card">
                <span className="stat-icon blue">⌕</span>
                <p>Citations checked</p>
                <h2>{history.length}</h2>
              </div>

              <div className="stat-card">
                <span className="stat-icon orange">⚑</span>
                <p>Potential issues</p>
                <h2>
                  {history.filter(
                    (item) =>
                      item.verdict === "EXAGGERATED" ||
                      item.verdict === "CONTRADICTED"
                  ).length}
                </h2>
              </div>
            </section>

            <section className="bottom-grid">
              <div className="panel activity-panel">
                <h3>How CiteGuard works</h3>
                {[
                  ["01", "Document ingestion", "Extract research content"],
                  ["02", "Citation retrieval", "Find supporting evidence"],
                  ["03", "AI verification", "Compare claims and findings"],
                  ["04", "Evidence report", "Explain potential issues"],
                ].map(([number, title, description]) => (
                  <div className="activity-item" key={number}>
                    <span className="step-number">{number}</span>
                    <div>
                      <strong>{title}</strong>
                      <small>{description}</small>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>CiteGuard <span>AI</span></h2>
            <small>Research Intelligence</small>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          {menu.map((item) => (
            <button
              key={item.name}
              className={
                activePage === item.name
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="status">
  <span
    className="status-dot"
    style={{
      background: backendOnline ? "#22c55e" : "#ef4444",
    }}
  ></span>
  {backendOnline ? "AI Engine Online" : "AI Engine Offline"}
</div>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Switch to Light Mode" : "☾ Switch to Dark Mode"}
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / {activePage}</p>
            <h2>{activePage}</h2>
          </div>

          <div className="profile">
            <span>✦</span>
            <div>
              <strong>CiteGuard</strong>
              <small>Research Assistant</small>
            </div>
          </div>
        </header>

        {activePage !== "Dashboard" && (
  <button
    className="back-btn"
    onClick={() => setActivePage("Dashboard")}
  >
    ← Back to Dashboard
  </button>
)}

{renderPage()}

        <footer>
          CiteGuard AI · Built for trustworthy academic research
        </footer>
      </main>
    </div>
  );
}

export default App;
