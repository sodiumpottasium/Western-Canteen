import { useEffect, useState } from "react";
import Cart from "./components/Cart";
import DishCard from "./components/DishCard";
import friedrice from "./assets/friedrice.jpg";
import kuyteav from "./assets/kuyteav.jpg";
import loklak from "./assets/loklak.jpg";
import fishamok from "./assets/fishamok.jpeg";
import numbanhchok from "./assets/numbanhchok.jpg";
import icedcoffee from "./assets/icedcoffee.jpg";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [activePage, setActivePage] = useState("home");
  const [selectedDishId, setSelectedDishId] = useState(1);

  const dishes = [
    { id: 1, name: "Fried Rice", price: 6000, img: friedrice, popular: true, inStock: true },
    { id: 2, name: "Kuy Teav", price: 7000, img: kuyteav, popular: false, inStock: true },
    { id: 3, name: "Lok Lak", price: 15000, img: loklak, popular: false, inStock: true },
    { id: 4, name: "Fish Amok", price: 10000, img: fishamok, popular: true, inStock: false },
    { id: 5, name: "Num Banh Chok", price: 6000, img: numbanhchok, popular: false, inStock: true },
    { id: 6, name: "Iced Coffee", price: 5000, img: icedcoffee, popular: false, inStock: true },
  ];

  useEffect(() => {
    const readRoute = () => {
      const hash = window.location.hash.replace("#", "");
      const [page, dishId] = hash.split("/");

      if (page === "cart") {
        setActivePage("cart");
      } else if (page === "detail") {
        setActivePage("detail");
        setSelectedDishId(Number(dishId) || 1);
      } else {
        setActivePage("home");
      }
    };

    readRoute();
    window.addEventListener("hashchange", readRoute);
    return () => window.removeEventListener("hashchange", readRoute);
  }, []);

  const navigate = (page, dishId) => {
    const hash = dishId ? `#${page}/${dishId}` : `#${page}`;
    window.location.hash = hash;
  };

  const addToCart = (dish) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === dish.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...dish,
          quantity: 1,
          cartId: `${dish.id}-${Date.now()}-${Math.random()}`,
        },
      ];
    });
  };

  const removeFromCart = (cartId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.cartId !== cartId)
    );
  };

  const increaseQuantity = (cartId) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.cartId === cartId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (cartId) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const selectedDish =
    dishes.find((dish) => dish.id === selectedDishId) || dishes[0];

  return (
    <>
      <header className="navbar">
        <button className="brand" onClick={() => navigate("home")}>
          Western Canteen
        </button>
        <nav className="nav-links" aria-label="Main navigation">
          <button
            className={activePage === "home" ? "nav-link active" : "nav-link"}
            onClick={() => navigate("home")}
          >
            Home
          </button>
          <button
            className={activePage === "cart" ? "nav-link active" : "nav-link"}
            onClick={() => navigate("cart")}
          >
            Cart <span className="cart-count">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </button>
        </nav>
      </header>

      {activePage === "home" && (
        <main className="menu">
          <h1>Western Canteen Menu</h1>
          <div className="menu-grid">
            {dishes.map((dish) => (
              <DishCard
                key={dish.id}
                {...dish}
                onAdd={addToCart}
                onView={() => navigate("detail", dish.id)}
              />
            ))}
          </div>
        </main>
      )}

      {activePage === "detail" && (
        <main className="detail-page">
          <button className="back-button" onClick={() => navigate("home")}>
            Back to Menu
          </button>
          <section className="detail-card">
            <img src={selectedDish.img} alt={selectedDish.name} />
            <div className="detail-content">
              {selectedDish.popular && <span className="detail-badge">Popular</span>}
              <h1>{selectedDish.name}</h1>
              <p className="detail-price">{selectedDish.price.toLocaleString("en-US")} Riel</p>
              <p className="detail-description">
                Freshly prepared Western Canteen favorite, served hot and ready to enjoy.
              </p>
              <span className={`status ${selectedDish.inStock ? "in-stock" : "sold-out"}`}>
                {selectedDish.inStock ? "In Stock" : "Sold Out"}
              </span>
              <button
                className="detail-order"
                disabled={!selectedDish.inStock}
                onClick={() => addToCart(selectedDish)}
              >
                {selectedDish.inStock ? "Add to Cart" : "Sold Out"}
              </button>
            </div>
          </section>
        </main>
      )}

      {activePage === "cart" && (
        <main className="cart-page">
          <h1>My Cart</h1>
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
          />
        </main>
      )}
    </>
  );
}
export default App;
