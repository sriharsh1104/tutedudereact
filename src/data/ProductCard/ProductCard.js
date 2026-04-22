function ProductCart({
    name,
    description,
    price,
    image,
    isOnSale = false,
    salePrice = price,
  }) {
    return (
      <div className="product-card">
        <img src={image} alt={name} />
        <h3>{name}</h3>
        {isOnSale && <span className="sale-bridge">SALE</span>}
        <p>{description}</p>
        <span className="price"> ${price}</span>
        {isOnSale ? (
          <>
            <span className="original-price">${price}</span>
            <span className="sale-price">${salePrice}</span>
          </>
        ) : (
          `$${price}`
        )}
        <button onClick={() => alert(`Added ${name} to cart`)}>
          Add to cart
        </button>
        <Card />
      </div>
    );
  }
  export default ProductCart;