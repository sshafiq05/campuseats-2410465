import { useCart } from "../hooks/useCart.js";

function MenuList({ items }) {
  const { addToCart } = useCart();

  if (!items || items.length === 0) {
    return <p className="muted">No menu items available.</p>;
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <article className="card menu-card" key={item.id}>
          {item.photoUrl ? (
            <img
              className="photo"
              src={item.photoUrl}
              alt={item.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="thumb" aria-hidden="true">
              {item.name.charAt(0)}
            </div>
          )}

          <h3>{item.name}</h3>

          <p className="muted">Category: {item.category}</p>

          <p className="muted">{item.description}</p>

          <p className="price">RM {item.price.toFixed(2)}</p>

          {item.popular && <p className="muted">Popular item</p>}

          <button
            type="button"
            className="btn"
            disabled={!item.available}
            onClick={() => addToCart(item)}
          >
            {item.available ? "Add to cart" : "Sold out"}
          </button>
        </article>
      ))}
    </div>
  );
}

export default MenuList;
