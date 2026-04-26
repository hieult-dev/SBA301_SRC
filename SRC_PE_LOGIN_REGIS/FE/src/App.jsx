import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import ManageShoes from "./components/ManageShoes";
import ShoesDetail from "./components/ShoesDetail";
import SaveShoes from "./components/SaveShoes";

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
          <Route path="/manager" element={<AuthGuard><ManageShoes /></AuthGuard>} />
          <Route path="/add-shoes" element={<AuthGuard><SaveShoes /></AuthGuard>} />
          <Route path="/shoes/:id" element={<AuthGuard><ShoesDetail /></AuthGuard>} />
          <Route path="/update-shoes/:id" element={<AuthGuard><SaveShoes /></AuthGuard>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
