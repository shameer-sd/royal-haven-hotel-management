import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Hotel } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // Save JWT token
      localStorage.setItem("token", data.token);

      // Save admin information
      localStorage.setItem("admin", JSON.stringify(data.admin));

      alert("Login successful!");

      // Go to dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 relative">

      {/* Back to Website */}
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition duration-200"
      >
        <span>←</span>
        Back to Website
      </Link>

      <div className="w-full max-w-md">

        {/* ================= LOGO / BRAND ================= */}
        <div className="text-center mb-8">

          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 shadow-lg shadow-amber-500/10 mb-4">
            <Hotel
              size={34}
              strokeWidth={1.8}
              className="text-amber-400"
            />
          </div>

          <h1 className="text-3xl font-bold text-white tracking-wide">
            ROYAL HAVEN
          </h1>

          <p className="text-amber-500 text-xs font-semibold tracking-[0.2em] uppercase mt-1">
            Admin Management
          </p>

        </div>


        {/* ================= LOGIN CARD ================= */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8">

          <h2 className="text-xl font-bold text-white mb-6">
            Sign In to Panel
          </h2>


          <form onSubmit={handleSubmit} className="space-y-5">

            {/* ================= EMAIL ================= */}
            <div>

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="admin@royalhaven.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="
                  w-full
                  px-4
                  py-3
                  bg-slate-950
                  border border-slate-700
                  text-white
                  rounded-xl
                  placeholder-slate-600
                  focus:outline-none
                  focus:ring-2
                  focus:ring-amber-500
                  focus:border-transparent
                  transition
                "
              />

            </div>


            {/* ================= PASSWORD ================= */}
            <div>

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="
                  w-full
                  px-4
                  py-3
                  bg-slate-950
                  border border-slate-700
                  text-white
                  rounded-xl
                  placeholder-slate-600
                  focus:outline-none
                  focus:ring-2
                  focus:ring-amber-500
                  focus:border-transparent
                  transition
                "
              />

            </div>


            {/* ================= LOGIN BUTTON ================= */}
            <button
              type="submit"
              className="
                w-full
                py-3.5
                rounded-xl
                bg-amber-500
                hover:bg-amber-400
                active:bg-amber-600
                text-slate-950
                font-bold
                shadow-lg
                shadow-amber-500/10
                transition
                duration-200
                cursor-pointer
              "
            >
              Sign In
            </button>

          </form>

        </div>


        {/* ================= FOOTER ================= */}
        <p className="text-center text-slate-500 text-xs mt-6 uppercase tracking-wider font-semibold">
          Secure Administration Portal
        </p>

      </div>

    </div>
  );
}

export default Login;