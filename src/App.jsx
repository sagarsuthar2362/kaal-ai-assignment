import React from "react";
import MeditationPage from "./pages/MeditationPage";
import { Route, Routes } from "react-router-dom";
import SessionPage from "./pages/SessionPage";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MeditationPage />} />
        <Route path="/:slug" element={<SessionPage />} />
      </Routes>
    </div>
  );
};

export default App;
