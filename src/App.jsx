// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import CoursePage from "./pages/CoursePage";



function App() {
  return (
    <div className="bg-white min-h-screen">
      
      <Navbar />
      <CoursePage />
    </div>
  );
}

export default App;
