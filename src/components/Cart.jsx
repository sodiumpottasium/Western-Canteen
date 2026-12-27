function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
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
 
  return (
    <div>
      <h2>My Cart ({cart.length})</h2>
 
      <ul className="list">
        {cart.map((item) => (
          <li key={item.cartId}>
            <span>{item.name} - {formatRiel(item.price)} Riel</span>
            <button
              className="remove"
              onClick={() => removeFromCart(item.cartId)}
            >
              Remove
            </button>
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
