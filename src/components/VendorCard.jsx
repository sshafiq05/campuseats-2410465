import { Link } from "react-router";

function VendorCard({ vendor }) {
  return (
    <article className="card vendor-card" aria-label={vendor.name}>
      <div className="thumb" aria-hidden="true">
        {vendor.name.charAt(0)}
      </div>

      <div>
        <h2>{vendor.name}</h2>

        <p className="muted">{vendor.location}</p>

        <p className="muted">Open: {vendor.openHours}</p>

        <span className={vendor.isOpen ? "status open" : "status closed"}>
          {vendor.isOpen ? "Open now" : "Closed"}
        </span>

        <Link
          to={`/vendor/${vendor.id}`}
          className="btn"
          style={{
            display: "inline-block",
            marginTop: "0.75rem",
            textDecoration: "none",
          }}
        >
          View menu
        </Link>
      </div>
    </article>
  );
}

export default VendorCard;
