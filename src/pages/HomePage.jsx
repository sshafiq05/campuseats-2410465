import { useEffect, useState } from "react";
import { Link } from "react-router";

import VendorCard from "../components/VendorCard.jsx";
import DailySpecial from "../components/DailySpecial.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useVendors } from "../hooks/useVendors.js";
import { useAuth } from "../hooks/useAuth.js";
import { subscribeToMenu } from "../services/vendors.js";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();
  const { user, loading: authLoading } = useAuth();

  const [menus, setMenus] = useState({});
  const [menuError, setMenuError] = useState(null);

  // Subscribe to each vendor's menu in real time
  useEffect(() => {
    if (vendors.length === 0) {
      setMenus({});
      return;
    }

    const unsubscribes = vendors.map((vendor) =>
      subscribeToMenu(
        vendor.id,
        (items) => {
          setMenus((prev) => ({
            ...prev,
            [vendor.id]: items,
          }));
        },
        (err) => {
          setMenuError(err.message);
        },
      ),
    );

    return () => {
      unsubscribes.forEach((unsubscribe) => unsubscribe());
    };
  }, [vendors]);

  if (loading || authLoading) return <Loading />;

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />;
  }

  // Get actual Daily Special items from Firestore
  const dailySpecials = vendors.flatMap((vendor) => {
    const items = menus[vendor.id] ?? [];

    return items
      .filter(
        (item) =>
          item.special === true &&
          item.available !== false &&
          item.specialEndsAt,
      )
      .map((item) => ({
        vendor,
        item,
      }));
  });

  return (
    <>
      <section>
        {user ? (
          <>
            <h2 className="section-title">
              🔥 Today's special for {user.displayName || user.email}
            </h2>

            {menuError && (
              <p className="field-error">
                Could not load specials: {menuError}
              </p>
            )}

            {dailySpecials.length > 0 ? (
              <div className="grid">
                {dailySpecials.map(({ vendor, item }) => (
                  <DailySpecial key={item.id} vendor={vendor} item={item} />
                ))}
              </div>
            ) : (
              <p className="muted">No daily specials available right now.</p>
            )}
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
