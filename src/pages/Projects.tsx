export default function Projects() {
  return (
    <div className="page">
      <h1>Projects</h1>
      <div className="card">
        <h2>BrThDiag</h2>
        <p>An AI-based thermal image analysis system for breast cancer diagnosis.</p>
        <p>Team project. The SVM classification model is currently in training.</p>
        <a
          className="btn btn-accent"
          href="https://github.com/gunasankarpotluri-web/Innovative-Design-Project"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>

      <div className="empty">
        <h2>More projects are in progress</h2>
        <p>New work will appear here as it ships. In the meantime, you can follow along on GitHub.</p>
        <a className="btn btn-outline" href="https://github.com/gunasankarpotluri-web" target="_blank" rel="noopener noreferrer">
          Visit my GitHub
        </a>
      </div>
    </div>
  );
}