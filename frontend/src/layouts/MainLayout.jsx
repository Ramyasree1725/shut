import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#070913] text-slate-100">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
