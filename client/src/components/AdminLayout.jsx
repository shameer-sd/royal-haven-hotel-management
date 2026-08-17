import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function AdminLayout({ children, activeTab }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    navigate("/");
  };

  const navItems = [
    { id: "dashboard", label: "📊 Dashboard", path: "/dashboard" },
    { id: "rooms", label: "🛏️ Rooms", path: "/rooms" },
    { id: "bookings", label: "📅 Bookings", path: "/bookings" },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      <Navbar />

      {/* Content Area with Sidebar */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row px-4 md:px-6 py-8 gap-8">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 space-y-6 shadow-xl">
            <div>
              <h3 className="text-lg font-bold text-white tracking-wide">Admin Control</h3>
              <p className="text-[10px] text-amber-500 font-semibold tracking-widest mt-0.5 uppercase">Management Panel</p>
            </div>

            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.path)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-bold text-sm tracking-wide transition cursor-pointer ${
                      isActive
                        ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
                        : "text-slate-350 hover:bg-slate-900 hover:text-white border border-transparent hover:border-slate-800"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-slate-800/80 pt-4">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 rounded-xl text-red-400 hover:bg-red-950/20 hover:text-red-300 transition font-bold text-sm cursor-pointer"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default AdminLayout;
