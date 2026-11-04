import { useCart } from "../hooks/useCart.js";

function OrdersPage() {
  const { orders } = useCart();

  return (
    <section>
      <h2 className="section-title">My Orders</h2>

      {orders.length === 0 ? (
        <p className="muted">You have no orders yet.</p>
      ) : (
        <div className="grid">
          {orders.map((order, index) => (
            <article className="card" key={index}>
              <h3>Order #{index + 1}</h3>

              <p>Name: {order.name}</p>

              <p>Mahallah: {order.mahallah}</p>

              <p>Pickup time: {order.pickupTime}</p>

              <p className="price">Total: RM {order.total.toFixed(2)}</p>

              <h4>Items</h4>

              <ul>
                {order.items.map((line) => (
                  <li key={line.item.id}>
                    {line.item.name} × {line.qty}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default OrdersPage;
