import { useDispatch } from "react-redux";
import { addProduct } from "../redux/productsSlice";
import { useState } from "react";

const AddProduct = () => {
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (name) {
      dispatch(addProduct({ id: Date.now(), name }));
      setName("");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        placeholder="Enter product name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button
        className="btn-add"
        onClick={handleAdd}
        style={{ marginLeft: "10px" }}
      >
        Add Product
      </button>
    </div>
  );
};

export default AddProduct;
