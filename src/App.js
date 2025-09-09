
import React, { useState } from "react";
import "./App.css"; 

export default function App() {
  
  const products = [
    { id: 1, name: "Laptop", price: 500, image: "/assets/laptopp.png" }, 
    { id: 2, name: "Headphones", price: 50, image: "/assets/headphones.png" },
    { id: 3, name: "Keyboard", price: 30, image: "/assets/keyboard.png" },
    { id: 4, name: "Mouse", price: 20, image: "/assets/mouse.png" },
    
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

 
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <div className="app">
    
      <div className="marketplace">
        <h2>Marketplace</h2>
        <div className="products">
          {products.map((product) => (
            <div key={product.id} className="product-card">
          
              <img
                src={product.image}
                alt={product.name}
                className="product-img"
              />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

   
      <div className="cart">
        <h2>
          Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})
        </h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item">
              <span>
                {item.name} (x{item.quantity}) - ${item.price * item.quantity}
              </span>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
