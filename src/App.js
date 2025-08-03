import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.js";
import DoctorProfile from "./pages/DoctorProfile.js";
import BookAppointment from "./pages/BookAppointment.js";

function App() {
  return (
    <div className="p-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/book/:id" element={<BookAppointment />} />
      </Routes>
    </div>
  );
}

export default App;
