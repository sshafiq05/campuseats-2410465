import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { applyAsVendor, subscribeToMyVendor } from "../services/vendors.js";

function BecomeVendorPage() {
  const { user, profile } = useAuth();

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [openHours, setOpenHours] = useState("08:00 - 22:00");

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.uid) return;

    const unsubscribe = subscribeToMyVendor(
      user.uid,
      (data) => {
        setApplication(data);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError("Failed to load your application.");
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [user?.uid]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!name.trim() || !location.trim() || !openHours.trim()) {
      setError("Please complete all fields.");
      return;
    }

    setBusy(true);

    try {
      await applyAsVendor(user, {
        name: name.trim(),
        location: location.trim(),
        openHours: openHours.trim(),
      });
    } catch (err) {
      console.error(err);
      setError("Failed to submit application. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return <p className="muted">Loading application...</p>;
  }

  if (application) {
    return (
      <section>
        <h2 className="section-title">Vendor Application</h2>

        <div className="card">
          <h3>{application.name}</h3>
          <p className="muted">{application.location}</p>
          <p className="muted">Opening hours: {application.openHours}</p>

          {application.approved ? (
            <p className="status open">Application approved!</p>
          ) : (
            <p className="status closed">Pending admin approval</p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">Become a Vendor</h2>

      <p className="muted">
        Apply to register your shop on CampusEats. Your application will be
        reviewed by an administrator.
      </p>

      <form className="card form" onSubmit={handleSubmit}>
        <h3>Vendor Application Form</h3>

        <label htmlFor="vendorName">Shop Name</label>
        <input
          id="vendorName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your shop name"
          required
        />

        <label htmlFor="location">Shop Location</label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Mahallah Ali, Block A"
          required
        />

        <label htmlFor="openHours">Opening Hours</label>
        <input
          id="openHours"
          type="text"
          value={openHours}
          onChange={(e) => setOpenHours(e.target.value)}
          placeholder="08:00 - 22:00"
          required
        />

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn" disabled={busy}>
          {busy ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </section>
  );
}

export default BecomeVendorPage;
