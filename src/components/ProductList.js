import { useSelector, useDispatch } from "react-redux";
import { removeProduct, updateProduct } from "../redux/productsSlice";
import { addToCart } from "../redux/cartSlice";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const ProductList = () => {
  const products = useSelector(state => state.products);
  const dispatch = useDispatch();
  const { role } = useContext(AuthContext);

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  return (
    <div className="products-grid">
      {products.map(p => (
        <div className="product-card" key={p.id}>
          {editId === p.id ? (
            <>
              <input
                value={editName}
                onChange={e => setEditName(e.target.value)}
              />
              <button
                className="btn-add"
                onClick={() => {
                  dispatch(updateProduct({ id: p.id, name: editName }));
                  setEditId(null);
                }}
              >
                Save
              </button>
            </>
          ) : (
            <h4>{p.name}</h4>
          )}

          {role === "admin" && (
            <>
              <button
                className="btn-edit"
                onClick={() => {
                  setEditId(p.id);
                  setEditName(p.name);
                }}
              >
                Edit
              </button>
              <button
                className="btn-delete"
                onClick={() => dispatch(removeProduct(p.id))}
              >
                Delete
              </button>
            </>
          )}

          {role === "user" && (
            <button
              className="btn-add"
              onClick={() => dispatch(addToCart(p))}
            >
              Add to Cart
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProductList;
