import { useState } from "react";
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

  const addToCart = (dish) => {
    setCart((currentCart) => [
      ...currentCart,
      { ...dish, cartId: `${dish.id}-${Date.now()}-${Math.random()}` },
    ]);
  };

  const removeFromCart = (cartId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.cartId !== cartId)
    );
  };

  return (
    <main className="menu">
      <h1 className="menuh1">Western Canteen Menu</h1>
      <div className="menu-layout">
        <div className="menu-grid">
          <DishCard id={1} name="Fried Rice" price={6000}    img={friedrice}   popular={true}  inStock={true}  onAdd={addToCart} />
          <DishCard id={2} name="Kuy Teav" price={7000}      img={kuyteav}     popular={false} inStock={true}  onAdd={addToCart} />
          <DishCard id={3} name="Lok Lak" price={15000}      img={loklak}      popular={false} inStock={true}  onAdd={addToCart} />
          <DishCard id={4} name="Fish Amok" price={10000}    img={fishamok}    popular={true}  inStock={false} onAdd={addToCart} />
          <DishCard id={5} name="Num Banh Chok" price={6000} img={numbanhchok} popular={false} inStock={true}  onAdd={addToCart} />
          <DishCard id={6} name="Iced Coffee" price={5000}   img={icedcoffee}  popular={false} inStock={true}  onAdd={addToCart} />
        </div>
        <Cart cart={cart} removeFromCart={removeFromCart} />
      </div>
    </main>
  );
}
export default App;
