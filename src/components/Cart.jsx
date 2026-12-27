function Cart({ cart, removeFromCart, increaseQuantity, decreaseQuantity }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const formatRiel = (amount) => amount.toLocaleString("en-US");
 
  // if statement: empty cart
  if (cart.length === 0) {
    return (
      <div>
        <h2>My Cart</h2>
        <p className="empty">Your cart is empty</p>
      </div>
    );
  }
 
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <h2>My Cart ({itemCount})</h2>
 
      <ul className="list">
        {cart.map((item) => (
          <li key={item.cartId}>
            <div className="cart-item-info">
              {item.img && (
                <img
                  className="cart-item-image"
                  src={item.img}
                  alt={item.name}
                />
              )}
              <span>{item.name} - {formatRiel(item.price)} Riel</span>
            </div>
            <div className="cart-item-actions">
              <div className="quantity-controls" aria-label={`Quantity for ${item.name}`}>
                <button
                  className="quantity-button"
                  onClick={() => decreaseQuantity(item.cartId)}
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  -
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button
                  className="quantity-button"
                  onClick={() => increaseQuantity(item.cartId)}
                  aria-label={`Increase ${item.name} quantity`}
                >
                  +
                </button>
              </div>
              <button
                className="remove"
                onClick={() => removeFromCart(item.cartId)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
 
      <h3>Total: {formatRiel(total)} Riel</h3>
 
      {/* && operator: free delivery message */}
      {total >= 20000 && <p className="free">You get FREE delivery!</p>}
    </div>
  );
}
 
export default Cart;
