import { lazy } from "react";

const DiscoverPage = lazy(() => import("../pages/DiscoverPage"));
const CommunityPage = lazy(() => import("../pages/CommunityPage"));
const TripsPage = lazy(() => import("../pages/TripsPage"));
const ChecklistsPage = lazy(() => import("../pages/ChecklistsPage"));
const ProfilePage = lazy(() => import("../pages/ProfilePage"));
const CampsiteDetail = lazy(() => import("../pages/CampsiteDetail"));

export { DiscoverPage, CommunityPage, TripsPage, ChecklistsPage, ProfilePage, CampsiteDetail };
