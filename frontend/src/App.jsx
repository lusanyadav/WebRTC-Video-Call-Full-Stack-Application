import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Authentcation from "./pages/Authentcation";
import { AuthContextProvider } from "./contexts/AuthContext";
import VideoMeet from "./pages/VideoMeet";
import HomeComponent from "./pages/HomeComponent";
import HistoryComponent from "./pages/HistoryComponent";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <AuthContextProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<Authentcation />} />
            <Route path="/home" element={<HomeComponent />} />
            <Route path="/history" element={<HistoryComponent />} />
            <Route path="/:url" element={<VideoMeet />} />
          </Routes>
        </AuthContextProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
