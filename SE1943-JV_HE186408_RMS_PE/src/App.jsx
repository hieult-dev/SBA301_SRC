import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import ManageRestaurants from "./components/ManageRestaurants";
import RestaurantsDetail from "./components/RestaurantsDetail"
import SaveRestaurants from "./components/SaveRestaurants"



import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ flex: 1 }}>
        <Routes>
          {/* TODO [EXAM] ROUTES: Bạn có thể để nguyên hoặc đổi tên url cho tường minh. Nhớ map trúng thẻ Component nha */}
          <Route path="/" element={<ManageRestaurants />} />
          <Route path="/add-restaurants" element={<SaveRestaurants />} />
          <Route path="/restaurants/:id" element={<RestaurantsDetail />} />
          <Route path="/update-restaurants/:id" element={<SaveRestaurants />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
