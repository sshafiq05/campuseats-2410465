import { useEffect, useState } from "react";
import { formatCountdown } from "../features.js";

function Countdown({ endsAt }) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!endsAt) return;

    const updateCountdown = () => {
      setNow(Date.now());
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [endsAt]);

  if (!endsAt) return null;

  const endTime = endsAt.toDate().getTime();

  const countdownText = formatCountdown(endTime, now);

  if (countdownText === "Ended") {
    return <span>Special ended</span>;
  }

  return <span className="countdown">Ends in: {countdownText}</span>;
}

export default Countdown;
