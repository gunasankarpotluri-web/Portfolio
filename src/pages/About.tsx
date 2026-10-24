import Globe from "../components/Globe";

export default function About() {
  return (
    <div className="page">
      <h1>Curious by nature. Dependable by habit.</h1>
      <div className="prose">
        <p>
          I'm Potluri Guna Sankar, a second-year Computer Science Engineering student at the Vellore
          Institute of Technology (VIT), Vellore. I'm from Visakhapatnam and completed my schooling at
          Narayana Educational Institutions before joining VIT.
        </p>
        <p>
          I work comfortably in Java, Python, C and C++, build interfaces with HTML and CSS, and am
          currently adding JavaScript to that toolkit. My current focus is BrThDiag, an AI-based thermal
          image analysis system for breast cancer diagnosis, where my coding skills go toward a problem
          that genuinely matters.
        </p>
        <p>
          People are one of my strongest suits. I communicate clearly, coordinate teams and tasks well,
          and can make a persuasive case when it counts. I'm energetic and loyal, and once I take
          something on, I see it through to the end.
        </p>
        <p>
          Away from the screen, I'm drawn to aerospace engineering and Formula 1. I enjoy books, music,
          games, long drives and time in nature, and I like learning what I don't yet know.
        </p>
      </div>

      <h2>Education</h2>
      <div className="grid">
        <div className="card edu">
          <img src="/logos/vit.png" alt="VIT logo" />
          <div>
            <h3>Vellore Institute of Technology</h3>
            <p>Computer Science Engineering, class of 2029</p>
          </div>
        </div>
        <div className="card edu">
          <img src="/logos/narayana.png" alt="Narayana Educational Institutions logo" />
          <div>
            <h3>Narayana Educational Institutions</h3>
            <p>High school</p>
          </div>
        </div>
      </div>

      <h2>Skills</h2>
      <div className="grid">
        <div className="card"><h3>Languages</h3><p>Java, Python, C, C++</p></div>
        <div className="card"><h3>Web</h3><p>HTML, CSS, JavaScript (learning)</p></div>
      </div>

      <div className="center">
        <h2>Where I'm from</h2>
        <Globe />
        <p className="muted">Visakhapatnam, India</p>
      </div>
    </div>
  );
}
