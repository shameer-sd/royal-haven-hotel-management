import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Hotel, LogOut } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    setIsLoggedIn(false);
    navigate("/");
  };

  const activeStyle =
    "text-amber-400 font-semibold border-b-2 border-amber-400 pb-1";

  const inactiveStyle =
    "text-slate-300 hover:text-white transition duration-200 pb-1";

  return (
    <nav className="bg-slate-950/95 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* ================= LOGO ================= */}
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="flex items-center gap-3 group"
        >
          {/* Hotel Icon */}
          <div className="w-11 h-11 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center transition duration-300 group-hover:bg-amber-500/20 group-hover:border-amber-400">
            <Hotel
              size={30}
              strokeWidth={1.8}
              className="text-amber-400 transition-transform duration-300 group-hover:scale-110"
            />
          </div>

          {/* Hotel Name */}
          <div>
            <span className="text-xl font-bold text-white tracking-wide block leading-tight">
              ROYAL HAVEN
            </span>

            <span className="text-[10px] text-amber-500 font-semibold tracking-[0.2em] block uppercase">
              Luxury Hotel & Spa
            </span>
          </div>
        </Link>

        {/* ================= DESKTOP NAVIGATION ================= */}
        <div className="hidden md:flex items-center gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? activeStyle : inactiveStyle
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? activeStyle : inactiveStyle
            }
          >
            About Us
          </NavLink>

          {isLoggedIn && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? activeStyle : inactiveStyle
              }
            >
              Admin Panel
            </NavLink>
          )}

        </div>

        {/* ================= DESKTOP AUTH ================= */}
        <div className="hidden md:flex items-center">

          {isLoggedIn ? (

            <button
              onClick={handleLogout}
              className="
                px-5 py-2.5
                rounded-xl
                border border-red-500/30
                bg-red-500/5
                text-red-400
                hover:bg-red-500/10
                hover:border-red-400/50
                hover:text-red-300
                font-semibold
                transition duration-300
                cursor-pointer
              "
            >
              <span className="flex items-center gap-2">
                <LogOut size={17} strokeWidth={2} />
                Logout
              </span>
            </button>

          ) : (

            <Link
              to="/login"
              className="
                px-5 py-2.5
                rounded-xl
                bg-amber-500
                hover:bg-amber-400
                text-slate-950
                font-bold
                shadow-lg
                shadow-amber-500/20
                transition duration-300
              "
            >
              Admin Sign In
            </Link>

          )}

        </div>

        {/* ================= MOBILE BUTTON ================= */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="
            md:hidden
            text-slate-300
            hover:text-amber-400
            focus:outline-none
            cursor-pointer
            transition
          "
        >
          {mobileMenuOpen ? (
            <span className="text-2xl font-bold">✕</span>
          ) : (
            <span className="text-2xl font-bold">☰</span>
          )}
        </button>

      </div>

      {/* ================= MOBILE MENU ================= */}
      {mobileMenuOpen && (

        <div className="md:hidden mt-4 pt-4 border-t border-slate-800 flex flex-col gap-3">

          <Link
            to="/"
            onClick={() => {
              setMobileMenuOpen(false);
              window.scrollTo(0, 0);
            }}
            className={`
              py-2
              text-base
              transition
              ${location.pathname === "/"
                ? "text-amber-400 font-semibold"
                : "text-slate-300 hover:text-white"
              }
            `}
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={`
              py-2
              text-base
              transition
              ${location.pathname === "/about"
                ? "text-amber-400 font-semibold"
                : "text-slate-300 hover:text-white"
              }
            `}
          >
            About Us
          </Link>

          {isLoggedIn && (
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`
                py-2
                text-base
                transition
                ${location.pathname === "/dashboard"
                  ? "text-amber-400 font-semibold"
                  : "text-slate-300 hover:text-white"
                }
              `}
            >
              Admin Panel
            </Link>
          )}

          <div className="pt-3 mt-2 border-t border-slate-800">

            {isLoggedIn ? (

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="
                  w-full
                  text-center
                  px-4
                  py-2.5
                  rounded-xl
                  border border-red-500/30
                  bg-red-500/5
                  text-red-400
                  hover:bg-red-500/10
                  hover:border-red-400/50
                  hover:text-red-300
                  font-semibold
                  transition
                  cursor-pointer
                "
              >
                Logout
              </button>

            ) : (

              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="
                  block
                  text-center
                  px-4
                  py-2.5
                  rounded-xl
                  bg-amber-500
                  hover:bg-amber-400
                  text-slate-950
                  font-bold
                  transition
                "
              >
                Admin Sign In
              </Link>

            )}

          </div>

        </div>

      )}

    </nav>
  );
}

export default Navbar;