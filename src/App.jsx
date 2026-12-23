// import React from "react";

import { Route, Routes } from "react-router-dom";
import Header from "./component/layout/Header";
import { Home } from "./pages/Home";
import Search from "./pages/search";
import Schedule from "./pages/Schedule";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <div className="min-h-screen bg-yoru-bg text-yoru-text">
      <Header />
      <main className="px-8 py-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
