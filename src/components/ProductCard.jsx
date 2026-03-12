import { FaShoppingCart } from "react-icons/fa";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p className="price">${product.price}</p>
      <button onClick={() => onAddToCart(product)}>
        <FaShoppingCart /> 
    
      </button>
      
    </div>
  );
}

export default ProductCard;
// yeh pehlai hi visible rahata hai  aur jab cart sign wale button dabaya jata hai toh onAddToCart function chalta hai aur card genrate hotai hai
// Wireless Earbuds Pro
// $99.99

