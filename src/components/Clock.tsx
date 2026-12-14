import { useEffect, useState } from "react";

// Always shows Visakhapatnam time (IST), in 12-hour format with AM/PM.
const format = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

export default function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="clock pill" aria-label="Local time in Visakhapatnam">
      <span className="dot" aria-hidden="true" />
      <span>Visakhapatnam</span>
      <time>{format.format(now)} IST</time>
    </div>
  );
}