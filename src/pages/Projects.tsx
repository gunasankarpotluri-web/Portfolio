export default function Projects() {
  return (
    <div className="page">
      <p className="eyebrow"><span>02</span> Portfolio</p>
      <h1>My <em>Projects</em></h1>

      <article className="work">
        <p className="work-meta">Team project · In progress</p>
        <h2 className="work-title">BrThDiag</h2>
        <p>
          An AI-based thermal image analysis system for breast cancer diagnosis. The SVM classification
          model is currently in training.
        </p>
        <a
          className="btn btn-accent"
          href="https://github.com/gunasankarpotluri-web/Innovative-Design-Project"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </article>

      <div className="empty">
        <h3 className="empty-title">More projects are in progress</h3>
        <p>New work will appear here as it ships.</p>
        <a className="btn btn-outline" href="https://github.com/gunasankarpotluri-web" target="_blank" rel="noopener noreferrer">
          Visit my GitHub
        </a>
      </div>
    </div>
  );
}