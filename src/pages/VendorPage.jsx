import { useParams, Link } from "react-router";

import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useVendors } from "../hooks/useVendors.js";

function VendorPage() {
  const { id } = useParams();

  const { vendors, loading, error, reload } = useVendors();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />;
  }

  const vendor = vendors.find((vendor) => String(vendor.id) === id);

  if (!vendor) {
    return (
      <section>
        <h2>Vendor not found</h2>

        <p className="muted">The vendor you are looking for does not exist.</p>

        <Link to="/" className="btn">
          Back to vendors
        </Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/" className="link">
        ← Back to vendors
      </Link>

      <h2 className="section-title">Menu: {vendor.name}</h2>

      <p className="muted">{vendor.location}</p>

      <MenuList items={vendor.menu} />
    </section>
  );
}

export default VendorPage;
