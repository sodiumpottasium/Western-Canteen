import Cart from "./Cart"
function ProductList({ products, addToCart }) {
  return (
    <div>
      <h2>Products</h2>
      <ul className="list">
        {products.map((product) => (
          <li key={product.id}>
            <div>
              <strong>{product.name}</strong> - ${product.price}
 
              {/* && operator: show badge only if onSale is true */}
              {product.onSale && <span className="badge">SALE</span>}
 
              {/* ternary: choose between two messages */}
              <p className={product.inStock ? "in-stock" : "out-stock"}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </p>
            </div>
 
            <button
              disabled={!product.inStock}
              onClick={() => addToCart(product)}
            >
              {product.inStock ? "Add to Cart" : "Unavailable"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
 
export default ProductList;
