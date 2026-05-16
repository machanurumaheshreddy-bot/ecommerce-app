import React from 'react';

function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
  const email = localStorage.getItem('name');

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    if (!localStorage.getItem('token')) {
      alert('Please login first!');
      return;
    }

    const res = await fetch('http://localhost:5000/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, cart })
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '10px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}
          <h2>Total: ₹{total.toFixed(2)}</h2>
          <button
            onClick={placeOrder}
            style={{ background: 'green', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;