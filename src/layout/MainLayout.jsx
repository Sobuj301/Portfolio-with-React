import { useState } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/footer/Footer";

const MainLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-base-100">
      <aside className="hidden md:block w-64 fixed h-full bg-base-200 border-r">
        <Sidebar />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">

          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />

          <div className="absolute left-0 top-0 w-64 h-full bg-base-200">
            <Sidebar onClose={() => setOpen(false)} />
          </div>

        </div>
      )}
      <div className="flex-1 md:ml-64">

        <header className="fixed top-0 left-0 md:left-64 right-0 h-16 bg-base-100 border-b shadow-sm z-40">
          <Navbar onMenuClick={() => setOpen(true)} />
        </header>

        {/* Page content */}
        <main className="pt-16 p-6">
          <Outlet />
        </main>

        <Footer />

      </div>
    </div>
  );
};

export default MainLayout;