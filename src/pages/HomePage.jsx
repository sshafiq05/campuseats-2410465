import { Link } from "react-router";

import VendorCard from "../components/VendorCard.jsx";
import DailySpecial from "../components/DailySpecial.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useVendors } from "../hooks/useVendors.js";
import { useAuth } from "../hooks/useAuth.js";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();
  const { user, loading: authLoading } = useAuth();

  if (loading || authLoading) return <Loading />;

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />;
  }

  const dailySpecials = vendors
    .map((vendor) => {
      const item = vendor.menu?.find(
        (item) => item.popular && item.available !== false,
      );

      return item ? { vendor, item } : null;
    })
    .filter(Boolean);

  return (
    <>
      <section>
        {user ? (
          <>
            <h2 className="section-title">
              🔥 Today's special for {user.displayName || user.email}
            </h2>

            <div className="grid">
              {dailySpecials.map((special) => (
                <DailySpecial
                  key={special.item.id}
                  vendor={special.vendor}
                  item={special.item}
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="section-title">🔥 Today's Special</h2>

            <p className="muted">Log in to see today's special.</p>

            <Link to="/login" className="btn">
              Log in
            </Link>
          </>
        )}
      </section>

      <section>
        <h2 className="section-title">Choose a Vendor</h2>

        <div className="vendor-grid">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
