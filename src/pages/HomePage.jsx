import VendorCard from "../components/VendorCard.jsx";
import DailySpecial from "../components/DailySpecial.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useVendors } from "../hooks/useVendors.js";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();

  if (loading) return <Loading />;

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
        <h2 className="section-title">🔥 Today's Daily Specials</h2>

        <div className="grid">
          {dailySpecials.map((special) => (
            <DailySpecial
              key={special.item.id}
              vendor={special.vendor}
              item={special.item}
            />
          ))}
        </div>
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
