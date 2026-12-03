import React, { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:3000";

function App() {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({}); // { productId: qty } shown on each card
  const [cart, setCart] = useState([]); // [{ id, name, price, quantity }]
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API}/products`);
      const data = await res.json();
      if (Array.isArray(data)) setProducts(data);
      else setMessage({ type: "error", text: data.error });
    } catch {
      setMessage({ type: "error", text: "Cannot reach the server. Is the backend running?" });
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API}/orders`);
      const data = await res.json();
      if (Array.isArray(data)) setOrders(data);
    } catch {
      // error already shown by fetchProducts
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // Quantity on a card (default 1)
  const getQty = (id) => quantities[id] || 1;

  const increase = (id) => {
    setQuantities({ ...quantities, [id]: getQty(id) + 1 });
  };

  const decrease = (id) => {
    if (getQty(id) > 1) {
      setQuantities({ ...quantities, [id]: getQty(id) - 1 });
    }
  };

  // Add button: put product in cart (or add to its quantity if already there)
  const addToCart = (product) => {
    const qty = getQty(product.id);
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
        )
      );
    } else {
      setCart([...cart, { id: product.id, name: product.name, price: product.price, quantity: qty }]);
    }

    setQuantities({ ...quantities, [product.id]: 1 }); // reset card qty
    setMessage(null);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalBill = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Save the order in the DB
  const placeOrder = async () => {
    if (cart.length === 0) return;

    const res = await fetch(`${API}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map((item) => ({ productId: item.id, quantity: item.quantity })),
      }),
    });
    const data = await res.json();

    if (res.ok) {
      setMessage({ type: "success", text: `Order #${data.id} placed successfully! Total: Rs. ${data.total}` });
      setCart([]);
      fetchOrders();
    } else {
      setMessage({ type: "error", text: data.error });
    }
  };

  return (
    <div>
      <header className="header">
        <h1>Order Placement</h1>
        <span className="cart-badge">🛒 {cartCount} item(s)</span>
      </header>

      <div className="container">
        {/* Products */}
        <section>
          <h2 className="section-title">Products</h2>
          <div className="products">
            {products.map((product) => (
              <div key={product.id} className="card">
                <div className="card-image">{product.image}</div>
                <h3 className="card-name">{product.name}</h3>
                <p className="card-price">Rs. {product.price}</p>

                <div className="qty">
                  <button onClick={() => decrease(product.id)}>−</button>
                  <span>{getQty(product.id)}</span>
                  <button onClick={() => increase(product.id)}>+</button>
                </div>

                <button className="btn-primary" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Cart */}
        <aside className="cart">
          <h2 className="section-title">Your Cart</h2>

          {cart.length === 0 ? (
            <p className="empty">Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div>
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-sub">
                    Rs. {item.price} × {item.quantity}
                  </div>
                </div>
                <div className="cart-item-total">Rs. {item.price * item.quantity}</div>
                <button className="btn-remove" title="Remove" onClick={() => removeFromCart(item.id)}>
                  ×
                </button>
              </div>
            ))
          )}

          <div className="total-row">
            <span>Total Bill</span>
            <span>Rs. {totalBill}</span>
          </div>

          <button className="btn-order" onClick={placeOrder} disabled={cart.length === 0}>
            Place Order
          </button>

          {message && <div className={`message ${message.type}`}>{message.text}</div>}
        </aside>
      </div>

      {/* Placed orders */}
      <section className="orders">
        <h2 className="section-title">Placed Orders</h2>
        {orders.length === 0 ? (
          <p className="empty">No orders yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Items</th>
                <th>Date</th>
                <th className="num">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}</td>
                  <td>{new Date(order.createdAt).toLocaleString()}</td>
                  <td className="num">Rs. {order.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default App;