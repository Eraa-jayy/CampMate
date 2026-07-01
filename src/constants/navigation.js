import {
  Home, Compass, LayoutGrid, BookOpen, ClipboardList, User,
  Settings, HelpCircle,
} from "lucide-react";

export const sidebarRoutes = [
  { label: "Home", path: "/", icon: Home },
  { label: "Discover", path: "/discover", icon: Compass },
  { label: "Trips", path: "/trips", icon: LayoutGrid },
  { label: "Community", path: "/community", icon: BookOpen },
  { label: "Checklists", path: "/checklists", icon: ClipboardList },
  { label: "Profile", path: "/profile", icon: User },
];

export const footerRoutes = [
  { label: "Settings", icon: Settings },
  { label: "Support", icon: HelpCircle },
];

export const topNavRoutes = [
  { label: "Home", path: "/" },
  { label: "Discover", path: "/discover" },
  { label: "Trips", path: "/trips" },
  { label: "Feed", path: "/community" },
  { label: "Checklist", path: "/checklists" },
];
