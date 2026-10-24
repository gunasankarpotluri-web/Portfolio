// The footer quietly hints that a hidden game exists.
export default function Footer({ onPlay }: { onPlay: () => void }) {
  return (
    <footer className="footer">
      <p>© 2026 Potluri Guna Sankar</p>
      <p className="hint">
        A hidden Formula 1 game lives on this site.{" "}
        <button className="quiet" onClick={onPlay}>Press G to play</button>
      </p>
    </footer>
  );
}