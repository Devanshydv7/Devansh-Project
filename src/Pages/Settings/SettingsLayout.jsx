import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function SettingsLayout() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold mb-6">Setting</h1>

      <div className="flex gap-8">
      
        <aside className="w-64 shrink-0">
          <Sidebar />
        </aside>

      
        <div className="w-px bg-gray-200" />

     
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </section>
  );
}

export default SettingsLayout;
