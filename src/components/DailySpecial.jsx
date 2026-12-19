import { Link } from "react-router";
import Countdown from "./Countdown.jsx";

function DailySpecial({ vendor, item }) {
  return (
    <article className="card">
      <span className="special-badge">⭐ DAILY SPECIAL</span>

      <h3>🔥 {item.name}</h3>

      <p className="muted">{vendor.name}</p>

      <p className="price">RM {item.price.toFixed(2)}</p>

      <div className="daily-special">
        <Countdown endsAt={item.specialEndsAt} />
      </div>

      <Link to={`/vendor/${vendor.id}`} className="btn">
        View Vendor
      </Link>
    </article>
  );
}

export default DailySpecial;
