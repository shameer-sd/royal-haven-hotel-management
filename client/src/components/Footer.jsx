import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

        {/* About Section */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl">🏨</span>
            <div>
              <span className="text-xl font-bold text-white tracking-wide block">ROYAL HAVEN</span>
              <span className="text-[9px] text-amber-500 font-semibold tracking-widest block -mt-1 uppercase">Luxury Hotel & Spa</span>
            </div>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed pt-2">
            Experience the pinnacle of luxury, exquisite dining, and world-class relaxation at Royal Haven. Your sanctuary of comfort.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold text-lg tracking-wide uppercase border-b border-amber-500/20 pb-2 w-fit">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-amber-400 transition duration-200">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-amber-400 transition duration-200">About Us</Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-amber-400 transition duration-200">Admin Login</Link>
            </li>
          </ul>
        </div>

        {/* Services & Amenities */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold text-lg tracking-wide uppercase border-b border-amber-500/20 pb-2 w-fit">Experience</h3>
          <ul className="space-y-2 text-sm">
            <li>✨ Wellness & Spa Retreat</li>
            <li>🏊 Infinite Skyline Pool</li>
            <li>🍷 Michelin-Starred Dining</li>
            <li>🛎️ 24/7 Butler & Room Service</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold text-lg tracking-wide uppercase border-b border-amber-500/20 pb-2 w-fit">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <span>📍</span>
              <span>100 Royal Boulevard, Oceanfront, CA</span>
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span>
              <span className="hover:text-amber-400 transition duration-200">+1 (800) 555-0199</span>
            </li>
            <li className="flex items-center gap-2">
              <span>✉️</span>
              <span className="hover:text-amber-400 transition duration-200">stay@royalhaven.com</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs">
        <p>© {new Date().getFullYear()} Royal Haven. All rights reserved.</p>
        <p className="flex gap-4 mt-4 sm:mt-0">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
