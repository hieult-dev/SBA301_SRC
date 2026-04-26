import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import ManageTour from "./components/ManageTour";
import TourDetail from "./components/TourDetail"
import SaveTour from "./components/SaveTour"

import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ flex: 1 }}>
        <Routes>
          {/* TODO [EXAM] ROUTES: Bạn có thể để nguyên hoặc đổi tên url cho tường minh. Nhớ map trúng thẻ Component nha */}
          <Route path="/" element={<ManageTour />} />
          <Route path="/add-tour" element={<SaveTour />} />
          <Route path="/tour/:id" element={<TourDetail />} />
          <Route path="/update-tour/:id" element={<SaveTour />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
