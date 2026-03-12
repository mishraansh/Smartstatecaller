import CartItem from "./Cartitem.jsx";

function Cart({ cart, onUpdateQuantity, onRemove, total }) {
  if (cart.length === 0) {
    return <div className="cart empty">Your cart is empty</div>;
  }

  // yahan card componet tabhi shoow hoga jab  if condition mai cart state ki value 0 sai badhaigi matlab jab cartsigb <button></button> dabaya jayega tabi cart state ki value 0 sai badhaigi if condition sai yah manahge kiya ja raha hai

  return (
    <div className="cart">
      <h2>Shopping cart</h2>
      {cart.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onUpdateQuantity={onUpdateQuantity}
          onRemove={onRemove}
        />
      ))}
      <div className="cart-total">
        <h3>Total: ${typeof total === "string" ? total : total.toFixed(2)}</h3>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
