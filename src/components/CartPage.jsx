import CartItem from "./CartItem.jsx";
import CheckoutForm from "./CheckoutForm.jsx";
import { useCart } from "../hooks/useCart.js";

function CartPage({ onOrderPlaced }) {
  const { cart, total, changeQty, removeFromCart, placeOrder } = useCart();

  function handleCheckout(details) {
    const newOrder = placeOrder(details);
    onOrderPlaced(newOrder);
  }

  if (cart.length === 0) {
    return (
      <section>
        <h2 className="section-title">Your Cart</h2>

        <p className="muted">
          Your cart is empty. Pick something from a menu first.
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">Your Cart</h2>

      <div className="cart-layout">
        <div className="card">
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.item.id}
                line={line}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
              />
            ))}
          </ul>

          <p className="cart-total">Total: RM {total.toFixed(2)}</p>
        </div>

        <CheckoutForm onPlaceOrder={handleCheckout} />
      </div>
    </section>
  );
}

export default CartPage;
