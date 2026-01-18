import { useSelector } from "react-redux";

const Cart = () => {
  const cart = useSelector(state => state.cart);

  return (
    <div className="cart-container">
      <h3>Shopping Cart</h3>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Cart;
