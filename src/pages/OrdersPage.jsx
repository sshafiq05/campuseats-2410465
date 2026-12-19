import { Link } from "react-router";

import { useMyOrders } from "../hooks/useMyOrders.js";
import OrderStatus from "../components/OrderStatus.jsx";
import OrderActions from "../components/OrderActions.jsx";

function OrdersPage() {
  const { orders, loading, error } = useMyOrders();

  if (loading) {
    return (
      <section>
        <h2 className="section-title">My Orders</h2>
        <p className="muted">Loading your orders...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h2 className="section-title">My Orders</h2>
        <p className="field-error">Could not load orders: {error}</p>
      </section>
    );
  }

  if (orders.length === 0) {
    return (
      <section>
        <h2 className="section-title">My Orders</h2>

        <p className="muted">No orders yet. Place your first order!</p>

        <Link to="/">Browse vendors</Link>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">My Orders</h2>

      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">
              {order.vendorName} · pickup {order.pickupTime}
            </p>

            <p className="muted">
              {order.items
                .map((item) => `${item.qty}× ${item.name}`)
                .join(", ")}
            </p>

            <p className="muted">
              Placed{" "}
              {order.createdAt
                ? order.createdAt.toDate().toLocaleString("en-MY")
                : "just now"}
            </p>

            <p className="price">RM {order.total.toFixed(2)}</p>

            <OrderStatus status={order.status} />

            {order.status === "Received" && <OrderActions order={order} />}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default OrdersPage;
