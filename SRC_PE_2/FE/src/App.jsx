import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import ManageProduct from "./components/ManageProduct";
import ProductDetail from "./components/ProductDetail";
import SaveProduct from "./components/SaveProduct";
import Header from "./components/Header";

import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ flex: 1 }}>
        <Routes>
          {/* TODO [EXAM] ROUTES: Bạn có thể để nguyên hoặc đổi tên url cho tường minh. Nhớ map trúng thẻ Component nha */}
          <Route path="/" element={<ManageProduct />} />
          <Route path="/add-product" element={<SaveProduct />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/update-product/:id" element={<SaveProduct />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
