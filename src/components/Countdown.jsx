import { useEffect, useState } from "react";

function Countdown({ endsAt }) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (!endsAt) return;

    const endTime = endsAt.toDate().getTime();

    function updateCountdown() {
      const difference = Math.max(0, endTime - Date.now());

      setRemaining(difference);
    }

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [endsAt]);

  if (!endsAt) return null;

  if (remaining <= 0) {
    return <span>Special ended</span>;
  }

  const totalSeconds = Math.floor(remaining / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <span className="countdown">
      Ends in: {days}d {hours}h {minutes}m {seconds}s
    </span>
  );
}

export default Countdown;
