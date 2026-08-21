import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Map room types to beautiful high-quality room photos
const getRoomImage = (roomType) => {
  const type = roomType?.toLowerCase() || "";
  if (type.includes("deluxe")) {
    return "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80";
  } else if (type.includes("suite")) {
    return "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80";
  } else if (type.includes("double") || type.includes("twin")) {
    return "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80";
  } else if (type.includes("single")) {
    return "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80";
  }
  return "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80";
};

function Home() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("All");

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/rooms`
        );
        const data = await response.json();
        if (response.ok) {
          // Keep only Available rooms for booking preview on landing page
          setRooms(data.rooms || []);
        }
      } catch (error) {
        console.error("Failed to fetch rooms for homepage:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  // Filter unique types for the filter buttons
  const uniqueTypes = ["All", ...new Set(rooms.map((room) => room.roomType))];

  const filteredRooms = filterType === "All"
    ? rooms
    : rooms.filter((room) => room.roomType === filterType);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 scale-105"
          style={{ backgroundImage: `url('/hero.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-left">
          <div className="max-w-2xl space-y-6">
            <span className="text-amber-400 text-sm font-bold tracking-widest uppercase block animate-bounce">
              ✨ Welcome to Serenity & Opulence
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              A Sanctuary of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">
                Luxury & Comfort
              </span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Experience stunning ocean vistas, michelin-starred gastronomy, and curated suites designed for absolute rest.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#rooms"
                className="px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold tracking-wide shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition"
              >
                Explore Rooms & Suites
              </a>
              <Link
                to="/about"
                className="px-8 py-4 rounded-xl border border-white/20 hover:border-white text-white font-semibold backdrop-blur-sm hover:bg-white/5 hover:scale-105 active:scale-95 transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Brand Value / Stats */}
      <section className="bg-slate-950 py-12 px-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-amber-400">150+</h3>
            <p className="text-sm text-slate-400 mt-1 uppercase tracking-wider">Premium Suites</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-amber-400">5★</h3>
            <p className="text-sm text-slate-400 mt-1 uppercase tracking-wider">Guest Rating</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-amber-400">24/7</h3>
            <p className="text-sm text-slate-400 mt-1 uppercase tracking-wider">Butler Service</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-amber-400">100%</h3>
            <p className="text-sm text-slate-400 mt-1 uppercase tracking-wider">Relaxation</p>
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section id="rooms" className="py-24 px-6 max-w-7xl mx-auto w-full scroll-mt-20">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-amber-500 text-xs font-bold uppercase tracking-widest">Our Accommodations</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Luxury Rooms & Suites</h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto rounded-full" />
          <p className="text-slate-400 text-sm">
            Select from our catalog of rooms. Each features premium amenities, private terraces, and bespoke furnishings.
          </p>
        </div>

        {/* Filter Buttons */}
        {rooms.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {uniqueTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-5 py-2 rounded-full text-sm font-semibold tracking-wide border transition duration-200 cursor-pointer ${filterType === type
                  ? "bg-amber-500 text-slate-950 border-amber-500 font-bold"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:text-white hover:border-slate-600"
                  }`}
              >
                {type}
              </button>
            ))}
          </div>
        )}

        {/* Rooms Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-400">Fetching rooms availability...</p>
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="text-center py-12 bg-slate-800/30 rounded-2xl border border-slate-800">
            <span className="text-4xl mb-3 block">🛏️</span>
            <h3 className="text-xl font-semibold text-slate-200">No Rooms Available</h3>
            <p className="text-slate-500 text-sm mt-1">Please check back later or contact admin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.map((room) => (
              <div
                key={room._id}
                className="bg-slate-950 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl hover:shadow-slate-950/50 hover:border-amber-500/30 transition duration-300 group flex flex-col"
              >
                {/* Room Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={getRoomImage(room.roomType)}
                    alt={room.roomType}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-slate-950/90 backdrop-blur-md text-amber-400 font-bold px-4 py-2 rounded-xl text-lg border border-amber-500/20 shadow-md">
                    ₹{room.price}<span className="text-xs text-slate-400 font-medium"> / Night</span>
                  </div>
                  {/* Status Badge */}
                  <div className={`absolute top-4 left-4 font-semibold px-3 py-1 rounded-lg text-xs shadow-md ${room.status === "Available"
                    ? "bg-emerald-600/90 text-white"
                    : room.status === "Booked"
                      ? "bg-amber-600/90 text-white"
                      : "bg-red-600/90 text-white"
                    }`}>
                    {room.status}
                  </div>
                </div>

                {/* Room Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition">
                        {room.roomType}
                      </h3>
                      <span className="text-xs text-slate-400 bg-slate-850 px-2.5 py-1 rounded-md font-mono">
                        No. {room.roomNumber}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed">
                      {room.description || "Indulge in our carefully designed accommodation equipped with state of the art utilities, premium bedding, and a peaceful ambiance for your ultimate comfort."}
                    </p>
                  </div>

                  <div className="border-t border-slate-800/80 mt-6 pt-4 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 font-medium">
                      👤 Capacity: {room.capacity} Guest{room.capacity > 1 ? "s" : ""}
                    </span>
                    <Link
                      to="/login"
                      className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 transition"
                    >
                      Book Now ➔
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Amenities Section */}
      <section className="bg-slate-950 py-24 px-6 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-amber-500 text-xs font-bold uppercase tracking-widest font-mono">World Class Amenities</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Designed for Indulgence</h2>
            <div className="h-1 w-16 bg-amber-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-900 border border-slate-800/50 p-8 rounded-2xl hover:border-amber-500/20 transition group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">🏊</div>
              <h3 className="text-lg font-bold text-white mb-2">Infinity Pool</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Relax with a panoramic view of the coastline in our temperature-controlled infinity skyline pool.</p>
            </div>
            <div className="bg-slate-900 border border-slate-800/50 p-8 rounded-2xl hover:border-amber-500/20 transition group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">💆</div>
              <h3 className="text-lg font-bold text-white mb-2">Wellness & Spa</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Restore your inner balance with customized massage therapies and luxury skin care treatments.</p>
            </div>
            <div className="bg-slate-900 border border-slate-800/50 p-8 rounded-2xl hover:border-amber-500/20 transition group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">🍷</div>
              <h3 className="text-lg font-bold text-white mb-2">Fine Gastronomy</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Savor exceptional culinary creations crafted by Michelin-starred masterchefs in our main dining room.</p>
            </div>
            <div className="bg-slate-900 border border-slate-800/50 p-8 rounded-2xl hover:border-amber-500/20 transition group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">🛎️</div>
              <h3 className="text-lg font-bold text-white mb-2">Butler Service</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Enjoy flawless hospitality round-the-clock with our private concierge and room assistant service.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-amber-500 text-xs font-bold uppercase tracking-widest font-mono">Our Reviews</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">What Our Guests Say</h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-950 border border-slate-800/80 p-8 rounded-2xl space-y-4">
            <div className="text-amber-400 text-lg">★★★★★</div>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "The most beautiful hotel stay I've ever experienced. The beachfront sunset from the pool was breathtaking, and the butler service was flawless."
            </p>
            <div className="pt-2 border-t border-slate-900 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-amber-400">AM</div>
              <div>
                <p className="text-sm font-semibold text-white">Alisha Morris</p>
                <p className="text-xs text-slate-500">Suite Guest, 2026</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-950 border border-slate-800/80 p-8 rounded-2xl space-y-4">
            <div className="text-amber-400 text-lg">★★★★★</div>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "Every meal in the dining room was a culinary masterpiece. The rooms are incredibly silent and the bedding is of outstanding comfort."
            </p>
            <div className="pt-2 border-t border-slate-900 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-amber-400">JH</div>
              <div>
                <p className="text-sm font-semibold text-white">Julian Howard</p>
                <p className="text-xs text-slate-500">Executive Guest, 2025</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-950 border border-slate-800/80 p-8 rounded-2xl space-y-4">
            <div className="text-amber-400 text-lg">★★★★★</div>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "Outstanding luxury spa experience and clean private sandy beach. I would highly recommend the Deluxe Suite. A true heaven of peace."
            </p>
            <div className="pt-2 border-t border-slate-900 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-amber-400">SR</div>
              <div>
                <p className="text-sm font-semibold text-white">Samantha Reed</p>
                <p className="text-xs text-slate-500">Boutique Guest, 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-500 to-yellow-600 py-16 px-6 text-center text-slate-950 font-sans border-t border-amber-600">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Ready to Begin Your Premium Stay?</h2>
          <p className="text-slate-900 max-w-xl mx-auto font-medium leading-relaxed">
            Reserve your suite now to secure our limited beachfront views. Let us make your dream vacation a beautiful reality.
          </p>
          <div>
            <Link
              to="/login"
              className="inline-block px-10 py-4.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold tracking-wide shadow-2xl shadow-slate-950/20 active:scale-95 transition"
            >
              Sign In & Book Your Stay
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;