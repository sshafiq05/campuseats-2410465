import { useParams, Link } from "react-router";

import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useVendor } from "../hooks/useVendor.js";

function VendorPage() {
  const { id } = useParams();

  const { vendor, menu, loading, error } = useVendor(id);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  }

  if (!vendor) {
    return (
      <section>
        <h2>Vendor not found</h2>
        <Link to="/">Back to vendors</Link>
      </section>
    );
  }

  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
  }));

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>

      <h2 className="section-title">{vendor.name}</h2>

      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>

      <MenuList items={items} />
    </section>
  );
}

export default VendorPage;
