import "./App.css";



// export default ProductCard;
function App() {
  const productName = "Gaming Mobile";
  const productPrice = 4299;
  const productDescription = "High-performace laptop for gaming";
  const isOnSale = true;
  const productImage = "/data/tutedudereact/src/assets/hero.png";
  const productId = "laptop-001";
  return (
    <div className="App">
      <h1> Product Showcase</h1>
      <Section title="Our Products">
        {products?.map((product) => (
          <ProductCart key={product.id} {...product} />
        ))}
      </Section>
    </div>
  );
}
export default App;
