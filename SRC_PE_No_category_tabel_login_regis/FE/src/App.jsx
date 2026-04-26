import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import ManageTour from "./components/ManageTour";
import TourDetail from "./components/TourDetail"
import SaveTour from "./components/SaveTour"

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import AuthGuard from "./components/AuthGuard";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ flex: 1 }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route path="/manager" element={<AuthGuard><ManageTour /></AuthGuard>} />
          <Route path="/add-tour" element={<AuthGuard><SaveTour /></AuthGuard>} />
          <Route path="/tour/:id" element={<AuthGuard><TourDetail /></AuthGuard>} />
          <Route path="/update-tour/:id" element={<AuthGuard><SaveTour /></AuthGuard>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
