// import { useState } from "react";
import { Route, Routes } from "react-router";
import "./App.css";
import Login from "./pages/Login";
import DashBoard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
