import "./App.css";

function App() {
  return (
    <div className="App">
      <h1>Product showcase</h1>
      <p> Welcome to our amazing store</p>
      <div className="product-card">
        <img src="src/assets/hero.png" alt="Gaming Laptop"/>
        <h3>Gaming Laptop Pro</h3>
        <p>High-performance laptop for gaming</p>
        <span className="price">$1212 </span>
        <button>Add to Cart</button>
      </div>
      <div className="product-card">
        <img src="src/assets/hero.png" alt="Gaming Laptop"/>
        <h3>smartphone ultra Pro</h3>
        <p>High-performance laptop for gaming</p>
        <span className="price">$22212 </span>
        <button>Add to Cart</button>
      </div>
    </div>
  );
}
export default App;
