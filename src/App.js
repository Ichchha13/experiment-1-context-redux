import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const { isLoggedIn, logout, userName, role } = useContext(AuthContext);

  if (!isLoggedIn) return <Login />;

  return (
    <div className="dashboard">
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>

      <h2>Welcome, {userName}</h2>

      {role === "admin" && <AddProduct />}
      <ProductList />
      {role === "user" && <Cart />}
    </div>
  );
}

export default App;
