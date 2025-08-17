
function ProductCard({ products }) {
      const handleBuy = (ngalan) => {
    console.log(`You clicked Buy Now for: ${ngalan}`);
  };
return(
        <div className="product-card">
         {products.map((product)=>(
          <div key={product.id} className="card">
            <img src={product.image} alt={product.ngalan} className="image" />  
            <h2>{product.ngalan}</h2>
            <p className="price">₱{product.price}</p>
            <p>{product.discription}</p>
              <button onClick={() => handleBuy(product.ngalan)}>
            Buy Now
          </button>
          </div>
         ))}
        </div>
);
}
export default ProductCard ;