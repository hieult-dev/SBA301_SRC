import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import ManageShoes from "./components/ManageShoes";
import ShoesDetail from "./components/ShoesDetail";
import SaveShoes from "./components/SaveShoes";

import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ flex: 1 }}>
        <Routes>
          {/* TODO [EXAM] ROUTES: Bạn có thể để nguyên hoặc đổi tên url cho tường minh. Nhớ map trúng thẻ Component nha */}
          <Route path="/" element={<ManageShoes />} />
          <Route path="/add-shoes" element={<SaveShoes />} />
          <Route path="/shoes/:id" element={<ShoesDetail />} />
          <Route path="/update-shoes/:id" element={<SaveShoes />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
