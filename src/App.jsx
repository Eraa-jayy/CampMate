import { BrowserRouter, Routes, Route } from "react-router-dom";
import DiscoverPage from "./pages/DiscoverPage";
import CampsiteDetail from "./pages/CampsiteDetail";
import TripsPage from "./pages/TripsPage";
import CommunityPage from "./pages/CommunityPage";
import ChecklistsPage from "./pages/ChecklistsPage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DiscoverPage />} />
        <Route path="/campsite/:id" element={<CampsiteDetail />} />
        <Route path="/trips" element={<TripsPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/checklists" element={<ChecklistsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}
