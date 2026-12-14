// The footer quietly hints that a hidden game exists.
export default function Footer({ onPlay }: { onPlay: () => void }) {
  return (
    <footer className="footer">
      <p>© 2026 Potluri Guna Sankar</p>
      <p className="hint">
        <button className="quiet" onClick={onPlay}>Press G to find something surprising</button>
      </p>
    </footer>
  );
}