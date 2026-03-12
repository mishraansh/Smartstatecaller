import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";
function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="cart-item">
      <div className="item-details">
        <h4>{item.name}</h4>
        <p>{item.price}</p>
        <div className="quantity-controls">
          <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>
            <FaMinus />
          </button>
          <span>{item.quantity}</span>
          <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
            <FaPlus />
          </button>
        </div>
      </div>
      <button className="remove-btn" onClick={() => onRemove(item.id)}>
        <FaTrash />
      </button>
      {/* + _ wale dustibin wale jo button wah wah yehab sai genrate ho rahia hai aur name
       jo likha hai aur price ka jo html hai wah yahan sai laod ho raha hai  yeh component cart.jsx 
        mai dala ja raha taaki do componet milalker ek card ban sake  cart sign wale button dabaanai 
        kai baad jo response genrata ho raha hai woh cart.jsx,cartItem.jsx ko milakar ban raha hai */}
    </div> 
  );
}

export default CartItem;
