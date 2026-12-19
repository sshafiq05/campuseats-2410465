import { useEffect, useState } from "react";

import { useSubscription } from "../hooks/useSubscription.js";

import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
  setMenuDailySpecial,
} from "../services/vendors.js";

const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  photoUrl: "",
};

// Convert Firestore Timestamp into datetime-local format
function toDateTimeLocal(value) {
  if (!value) return "";

  const date = value.toDate ? value.toDate() : new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);

  return localDate.toISOString().slice(0, 16);
}

// Individual menu item
function MenuItemRow({ vendorId, item }) {
  const [special, setSpecial] = useState(item.special === true);
  const [endsAt, setEndsAt] = useState(toDateTimeLocal(item.specialEndsAt));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setSpecial(item.special === true);
    setEndsAt(toDateTimeLocal(item.specialEndsAt));
  }, [item.special, item.specialEndsAt]);

  async function handleSaveSpecial() {
    setMessage("");

    if (special && !endsAt) {
      setMessage("Please select an end date and time.");
      return;
    }

    const endDate = special ? new Date(endsAt) : null;

    if (
      special &&
      (Number.isNaN(endDate.getTime()) || endDate.getTime() <= Date.now())
    ) {
      setMessage("End time must be in the future.");
      return;
    }

    try {
      setSaving(true);

      await setMenuDailySpecial(vendorId, item.id, special, endDate);

      setMessage(special ? "Daily Special updated!" : "Daily Special removed.");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">
          {item.name} · RM
          {Number(item.price).toFixed(2)}
        </p>

        <label>
          <input
            type="checkbox"
            checked={item.available}
            onChange={(e) =>
              setItemAvailable(vendorId, item.id, e.target.checked)
            }
          />
          Available
        </label>

        <div className="form">
          <label>
            <input
              type="checkbox"
              checked={special}
              onChange={(e) => setSpecial(e.target.checked)}
            />
            ⭐ Set as Daily Special
          </label>

          {special && (
            <>
              <label>Special ends at:</label>

              <input
                type="datetime-local"
                value={endsAt}
                onChange={(e) => setEndsAt(e.target.value)}
              />
            </>
          )}

          <button
            type="button"
            className="btn"
            onClick={handleSaveSpecial}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Special"}
          </button>

          {message && (
            <p className="field-error" role="status">
              {message}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        className="link danger"
        onClick={() => deleteMenuItem(vendorId, item.id)}
      >
        Delete
      </button>
    </li>
  );
}

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId], []);

  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  async function handleAdd(e) {
    e.preventDefault();

    const price = Number(values.price);

    if (!values.name.trim() || !(price > 0)) {
      return setError("Name and a price above 0 are required.");
    }

    setError("");

    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
      });

      setValues(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dash-grid">
      {/* Existing menu items */}
      <ul className="card cart-list">
        {menu.map((item) => (
          <MenuItemRow key={item.id} vendorId={vendorId} item={item} />
        ))}
      </ul>

      {/* Add new menu item */}
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>

        {["name", "description", "price", "category", "photoUrl"].map(
          (field) => (
            <input
              key={field}
              name={field}
              placeholder={
                field === "photoUrl" ? "Photo link (optional)" : field
              }
              type={field === "price" ? "number" : "text"}
              value={values[field]}
              onChange={handleChange}
            />
          ),
        )}

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn">
          Add item
        </button>
      </form>
    </div>
  );
}

export default MenuManager;
