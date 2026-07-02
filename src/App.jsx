import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { motion } from "framer-motion";

const HomePage = lazy(() => import("./pages/HomePage"));
const DiscoverPage = lazy(() => import("./pages/DiscoverPage"));
const CampsiteDetail = lazy(() => import("./pages/CampsiteDetail"));
const TripsPage = lazy(() => import("./pages/TripsPage"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));
const ChecklistsPage = lazy(() => import("./pages/ChecklistsPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const PaidCampsitesPage = lazy(() => import("./pages/PaidCampsitesPage"));
const GuidesPage = lazy(() => import("./pages/GuidesPage"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full"
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/campsite/:id" element={<CampsiteDetail />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/checklists" element={<ChecklistsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/paid-campsites" element={<PaidCampsitesPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
