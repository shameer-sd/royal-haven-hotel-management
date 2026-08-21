import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
  const navigate = useNavigate();

  const [totalRooms, setTotalRooms] = useState(0);
  const [availableRooms, setAvailableRooms] = useState(0);
  const [bookedRooms, setBookedRooms] = useState(0);
  const [totalBookings, setTotalBookings] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");

        const roomResponse = await fetch(
          `${import.meta.env.VITE_API_URL}/api/rooms`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const roomData = await roomResponse.json();

        if (!roomResponse.ok) {
          throw new Error(roomData.message || "Failed to fetch rooms");
        }

        setTotalRooms(roomData.totalRooms);

        const available = roomData.rooms.filter(
          (room) => room.status === "Available"
        ).length;

        const booked = roomData.rooms.filter(
          (room) => room.status === "Booked"
        ).length;

        setAvailableRooms(available);
        setBookedRooms(booked);

        const bookingResponse = await fetch(
          `${import.meta.env.VITE_API_URL}/api/bookings`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const bookingData = await bookingResponse.json();

        if (!bookingResponse.ok) {
          throw new Error(
            bookingData.message || "Failed to fetch bookings"
          );
        }

        setTotalBookings(bookingData.totalBookings);

        const revenue = bookingData.bookings.reduce(
          (total, booking) => total + (booking.totalPrice || 0),
          0
        );

        setTotalRevenue(revenue);
      } catch (error) {
        console.error("Dashboard Error:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Public-style Navbar */}
      <Navbar />

      {/* Dashboard Header */}
      <section className="relative overflow-hidden border-b border-slate-800">

        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />

        <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-20">

          <p className="uppercase tracking-[0.3em] text-sm text-amber-400 mb-4">
            Royal Haven
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Hotel Dashboard
          </h1>

          <p className="text-slate-400 text-lg mt-5 max-w-2xl">
            Welcome back, Admin. Manage your rooms, bookings and hotel
            operations from one place.
          </p>

        </div>
      </section>

      {/* Statistics */}
      <main className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">

          <p className="text-amber-500 uppercase tracking-[0.25em] text-sm font-semibold">
            Overview
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Hotel Performance
          </h2>

          <div className="h-1 w-16 bg-amber-500 mx-auto mt-5 rounded-full" />

        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">

          {/* Total Rooms */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/40 transition">

            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-2xl mb-5">
              🛏️
            </div>

            <p className="text-slate-400 text-sm uppercase tracking-wider">
              Total Rooms
            </p>

            <h3 className="text-4xl font-bold text-white mt-2">
              {totalRooms}
            </h3>

          </div>

          {/* Available */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/40 transition">

            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-2xl mb-5">
              ✓
            </div>

            <p className="text-slate-400 text-sm uppercase tracking-wider">
              Available
            </p>

            <h3 className="text-4xl font-bold text-emerald-400 mt-2">
              {availableRooms}
            </h3>

          </div>

          {/* Booked */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/40 transition">

            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-2xl mb-5">
              🔑
            </div>

            <p className="text-slate-400 text-sm uppercase tracking-wider">
              Booked Rooms
            </p>

            <h3 className="text-4xl font-bold text-orange-400 mt-2">
              {bookedRooms}
            </h3>

          </div>

          {/* Bookings */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/40 transition">

            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-2xl mb-5">
              📅
            </div>

            <p className="text-slate-400 text-sm uppercase tracking-wider">
              Total Bookings
            </p>

            <h3 className="text-4xl font-bold text-blue-400 mt-2">
              {totalBookings}
            </h3>

          </div>

          {/* Revenue */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/40 transition">

            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-2xl mb-5">
              ₹
            </div>

            <p className="text-slate-400 text-sm uppercase tracking-wider">
              Total Revenue
            </p>

            <h3 className="text-4xl font-bold text-amber-400 mt-2">
              ₹{totalRevenue}
            </h3>

          </div>

        </div>

        {/* Management section */}
        <section className="mt-20">

          <div className="text-center mb-10">

            <p className="text-amber-500 uppercase tracking-[0.25em] text-sm font-semibold">
              Management
            </p>

            <h2 className="text-3xl font-bold mt-3">
              Manage Your Hotel
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Rooms */}
            <button
              onClick={() => navigate("/rooms")}
              className="group text-left bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-amber-500/50 hover:-translate-y-1 transition duration-300"
            >

              <div className="text-4xl mb-5">
                🛏️
              </div>

              <h3 className="text-xl font-bold">
                Manage Rooms
              </h3>

              <p className="text-slate-400 mt-3 leading-relaxed">
                View available rooms, update room information and manage
                your hotel's accommodation.
              </p>

              <span className="inline-block mt-6 text-amber-400 font-semibold group-hover:translate-x-1 transition">
                View Rooms →
              </span>

            </button>

            {/* Bookings */}
            <button
              onClick={() => navigate("/bookings")}
              className="group text-left bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-amber-500/50 hover:-translate-y-1 transition duration-300"
            >

              <div className="text-4xl mb-5">
                📅
              </div>

              <h3 className="text-xl font-bold">
                Manage Bookings
              </h3>

              <p className="text-slate-400 mt-3 leading-relaxed">
                Review guest reservations and keep track of your hotel's
                current bookings.
              </p>

              <span className="inline-block mt-6 text-amber-400 font-semibold group-hover:translate-x-1 transition">
                View Bookings →
              </span>

            </button>

            {/* Add Booking */}
            <button
              onClick={() => navigate("/add-booking")}
              className="group text-left bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-amber-500/50 hover:-translate-y-1 transition duration-300"
            >

              <div className="text-4xl mb-5">
                ✨
              </div>

              <h3 className="text-xl font-bold">
                New Booking
              </h3>

              <p className="text-slate-400 mt-3 leading-relaxed">
                Create a new guest reservation and book an available room
                for your customers.
              </p>

              <span className="inline-block mt-6 text-amber-400 font-semibold group-hover:translate-x-1 transition">
                Create Booking →
              </span>

            </button>

          </div>

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default Dashboard;