import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./ProductLists";
import ProductDetail from "./ProductDetail";
import './App.css'

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <Link to="/" className="brand">Products</Link>
      </header>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}


