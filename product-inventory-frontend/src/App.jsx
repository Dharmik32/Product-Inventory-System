import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";

function App() {
  return (
    <BrowserRouter>
      <div className="p-5 bg-gray-100 min-h-screen">
        <nav className="mb-5 flex gap-4">
          <Link className="bg-blue-500 text-white px-4 py-2 rounded" to="/">
            Products
          </Link>

          <Link className="bg-green-500 text-white px-4 py-2 rounded" to="/add">
            Add Product
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/add" element={<AddProduct />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
