import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/student/Login";
import ChangePassword from "./pages/student/ChangePassword";
import TutorDashboard from "./pages/tutor/Dashboard";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/change-password" element={<ChangePassword />} />
      <Route path="/tutor/dashboard" element={<TutorDashboard />} />
    </Routes>
  );
}

export default App;
