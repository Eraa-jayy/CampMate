import Sidebar from "./Sidebar";
import TopNav from "./TopNav";

export default function PageContainer({ children, topNav = false, className = "" }) {
  const contentClass = ["ml-[220px]", topNav ? "pt-[68px]" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Sidebar />
      {topNav && <TopNav />}
      <main className={contentClass}>{children}</main>
    </div>
  );
}
