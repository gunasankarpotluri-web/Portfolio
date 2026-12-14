import { useEffect, useRef, useState } from "react";

const W = 360, H = 560, LANES = 3, LANE_W = W / LANES;

// Three-lane dodge game: steer the car, avoid the cones, speed rises over time.
export default function Game({ onClose }: { onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [round, setRound] = useState(0); // change it to restart
  const [result, setResult] = useState<number | null>(null); // final score after a crash

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#FF8A24";
    let lane = 1, frames = 0, dist = 0, speed = 4, nextCone = 0, raf = 0;
    let alive = true;
    const cones: { lane: number; y: number }[] = [];
    setResult(null);

    const move = (d: number) => {
      lane = Math.max(0, Math.min(LANES - 1, lane + d));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") move(-1);
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") move(1);
    };
    const onTap = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      move(e.clientX - r.left < r.width / 2 ? -1 : 1);
    };
    window.addEventListener("keydown", onKey);
    c.addEventListener("pointerdown", onTap);

    const laneX = (l: number) => l * LANE_W + LANE_W / 2;

    const loop = () => {
      if (!alive) return;
      frames++;
      speed = 4 + frames / 500;
      dist += speed;
      nextCone -= speed;
      if (nextCone <= 0) {
        const first = Math.floor(Math.random() * LANES);
        cones.push({ lane: first, y: -40 });
        if (Math.random() < 0.3) cones.push({ lane: (first + 1 + Math.floor(Math.random() * 2)) % LANES, y: -40 });
        nextCone = 170 + Math.random() * 90;
      }
      cones.forEach((k) => (k.y += speed));

      // Road
      ctx.fillStyle = "#0A0907";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(244,238,226,.22)";
      ctx.lineWidth = 2;
      ctx.setLineDash([20, 20]);
      ctx.lineDashOffset = -(dist % 40);
      for (let i = 1; i < LANES; i++) {
        ctx.beginPath();
        ctx.moveTo(i * LANE_W, 0);
        ctx.lineTo(i * LANE_W, H);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Cones
      ctx.fillStyle = "#C8452D";
      cones.forEach((k) => {
        const x = laneX(k.lane);
        ctx.beginPath();
        ctx.moveTo(x, k.y);
        ctx.lineTo(x + 18, k.y + 36);
        ctx.lineTo(x - 18, k.y + 36);
        ctx.fill();
      });

      // Car (navy body, red nose, black wheels)
      const cx = laneX(lane), top = H - 110;
      ctx.fillStyle = "#050505";
      [top + 6, top + 44].forEach((y) => {
        ctx.fillRect(cx - 25, y, 8, 18);
        ctx.fillRect(cx + 17, y, 8, 18);
      });
      ctx.fillStyle = accent;
      ctx.fillRect(cx - 17, top, 34, 70);
      ctx.fillRect(cx - 24, top + 62, 48, 8);
      ctx.fillStyle = "#F4EEE2";
      ctx.fillRect(cx - 8, top, 16, 20);

      ctx.fillStyle = "#F4EEE2";
      ctx.font = "600 18px DM Sans, sans-serif";
      ctx.fillText(`Score ${Math.floor(frames / 10)}`, 14, 28);

      // Crash check
      if (cones.some((k) => k.lane === lane && k.y + 36 > top && k.y < top + 70)) {
        alive = false;
        setResult(Math.floor(frames / 10));
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      c.removeEventListener("pointerdown", onTap);
    };
  }, [round, onClose]);

  return (
    <div className="game" data-lenis-prevent role="dialog" aria-label="Formula 1 dodge game">
      <div className="game-box">
        <div className="game-stage">
          <canvas ref={canvas} width={W} height={H} style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "75vh" }} />
          {result !== null && (
            <div className="game-over">
              <h2>Crashed. Score {result}</h2>
              <div>
                <button className="link" onClick={() => setRound((r) => r + 1)}>Race again</button>
                {"  "}
                <button className="link" onClick={onClose}>Close</button>
              </div>
            </div>
          )}
        </div>
        <small>Dodge the cones. Arrow keys or A and D, or tap the left and right sides. Esc to close.</small>
      </div>
    </div>
  );
}
