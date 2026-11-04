import { useEffect, useState } from "react";
import { Link } from "react-router";

function DailySpecial({ vendor, item }) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    function updateCountdown() {
      const now = new Date();
      const endTime = new Date();

      endTime.setHours(23, 59, 59, 999);

      const difference = Math.max(0, endTime - now);
      setTimeLeft(difference);
    }

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (
    <article className="card">
      <h3>🔥 {item.name}</h3>

      <p className="muted">{vendor.name}</p>

      <p className="price">RM {item.price.toFixed(2)}</p>

      <p>
        Ends in: {String(hours).padStart(2, "0")}:
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </p>

      <Link to={`/vendor/${vendor.id}`} className="btn">
        View Vendor
      </Link>
    </article>
  );
}

export default DailySpecial;
