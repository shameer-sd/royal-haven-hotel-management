import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Bookings() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/bookings`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to fetch bookings");
                return;
            }

            setBookings(data.bookings);
        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, status) => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/bookings/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        status,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to update booking");
                return;
            }

            alert(`Booking ${status}`);

            fetchBookings();
        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-slate-300 text-lg">
                    Loading bookings...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white px-6 py-12">

            <div className="max-w-7xl mx-auto">

                {/* ================= HEADER ================= */}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">

                    <div>
                        <p className="text-amber-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">
                            Royal Haven
                        </p>

                        <h1 className="text-4xl font-bold text-white">
                            Bookings
                        </h1>

                        <p className="text-slate-400 mt-2">
                            Manage hotel reservations and guest stays
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/add-booking")}
                        className="
                            bg-amber-500
                            hover:bg-amber-400
                            text-slate-950
                            px-6
                            py-3
                            rounded-xl
                            font-bold
                            shadow-lg
                            shadow-amber-500/20
                            transition
                            duration-300
                            cursor-pointer
                        "
                    >
                        + Add Booking
                    </button>

                </div>


                {/* ================= NO BOOKINGS ================= */}

                {bookings.length === 0 ? (

                    <div className="
                        bg-slate-900/80
                        border
                        border-slate-800
                        rounded-2xl
                        shadow-2xl
                        p-12
                        text-center
                    ">

                        <div className="text-5xl mb-5">
                            📅
                        </div>

                        <h2 className="text-2xl font-bold text-white">
                            No Bookings Found
                        </h2>

                        <p className="text-slate-400 mt-2">
                            There are currently no bookings.
                        </p>

                        <button
                            onClick={() => navigate("/add-booking")}
                            className="
                                mt-6
                                bg-amber-500
                                hover:bg-amber-400
                                text-slate-950
                                px-6
                                py-3
                                rounded-xl
                                font-bold
                                transition
                                duration-300
                                cursor-pointer
                            "
                        >
                            Add Your First Booking
                        </button>

                    </div>

                ) : (

                    /* ================= BOOKING CARDS ================= */

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {bookings.map((booking) => (

                            <div
                                key={booking._id}
                                className="
                                    bg-slate-900/80
                                    border
                                    border-slate-800
                                    rounded-2xl
                                    shadow-xl
                                    p-6
                                    hover:border-slate-700
                                    transition
                                    duration-300
                                "
                            >

                                {/* TOP SECTION */}

                                <div className="flex justify-between items-start gap-4">

                                    <div>

                                        <p className="text-amber-500 text-xs font-semibold tracking-[0.2em] uppercase">
                                            Reservation
                                        </p>

                                        <h2 className="text-2xl font-bold text-white mt-1">
                                            Booking
                                        </h2>

                                        <p className="text-xs text-slate-500 mt-2 break-all">
                                            ID: {booking._id}
                                        </p>

                                    </div>


                                    {/* STATUS */}

                                    <span
                                        className={`
                                            px-3
                                            py-1.5
                                            rounded-full
                                            text-xs
                                            font-semibold
                                            whitespace-nowrap
                                            ${booking.status === "Booked"
                                                ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                                : booking.status === "Checked In"
                                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                    : booking.status === "Checked Out"
                                                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                                            }
                                        `}
                                    >
                                        {booking.status}
                                    </span>

                                </div>


                                {/* DIVIDER */}

                                <div className="border-t border-slate-800 my-6"></div>


                                {/* BOOKING INFORMATION */}

                                <div className="space-y-4">

                                    <div className="flex justify-between gap-4">
                                        <span className="text-slate-500">
                                            Room
                                        </span>

                                        <span className="text-slate-200 font-medium">
                                            {booking.room
                                                ? `Room ${booking.room.roomNumber}`
                                                : "Room unavailable"}
                                        </span>
                                    </div>


                                    <div className="flex justify-between gap-4">
                                        <span className="text-slate-500">
                                            Guest
                                        </span>

                                        <span className="text-slate-200 font-medium">
                                            {booking.customerName}
                                        </span>
                                    </div>


                                    <div className="flex justify-between gap-4">
                                        <span className="text-slate-500">
                                            Email
                                        </span>

                                        <span className="text-slate-300 text-right break-all">
                                            {booking.email || "N/A"}
                                        </span>
                                    </div>


                                    <div className="flex justify-between gap-4">
                                        <span className="text-slate-500">
                                            Guests
                                        </span>

                                        <span className="text-slate-200 font-medium">
                                            {booking.guests}
                                        </span>
                                    </div>


                                    <div className="flex justify-between gap-4">
                                        <span className="text-slate-500">
                                            Check-in
                                        </span>

                                        <span className="text-slate-200">
                                            {booking.checkInDate
                                                ? new Date(
                                                    booking.checkInDate
                                                ).toLocaleDateString()
                                                : "N/A"}
                                        </span>
                                    </div>


                                    <div className="flex justify-between gap-4">
                                        <span className="text-slate-500">
                                            Check-out
                                        </span>

                                        <span className="text-slate-200">
                                            {booking.checkOutDate
                                                ? new Date(
                                                    booking.checkOutDate
                                                ).toLocaleDateString()
                                                : "N/A"}
                                        </span>
                                    </div>


                                    {/* TOTAL */}

                                    <div className="
                                        border-t
                                        border-slate-800
                                        pt-4
                                        flex
                                        justify-between
                                        items-center
                                    ">

                                        <span className="text-slate-400 font-medium">
                                            Total Amount
                                        </span>

                                        <span className="text-2xl font-bold text-amber-400">
                                            ₹{booking.totalPrice}
                                        </span>

                                    </div>

                                </div>


                                {/* ================= ACTION BUTTONS ================= */}

                                <div className="flex gap-3 mt-6">

                                    {booking.status === "Booked" && (
                                        <>

                                            <button
                                                onClick={() =>
                                                    handleStatusChange(
                                                        booking._id,
                                                        "Checked In"
                                                    )
                                                }
                                                className="
                                                    flex-1
                                                    border
                                                    border-emerald-500/30
                                                    bg-emerald-500/10
                                                    hover:bg-emerald-500/20
                                                    text-emerald-400
                                                    hover:text-emerald-300
                                                    py-3
                                                    rounded-xl
                                                    font-semibold
                                                    transition
                                                    duration-300
                                                    cursor-pointer
                                                "
                                            >
                                                Check In
                                            </button>


                                            <button
                                                onClick={() =>
                                                    handleStatusChange(
                                                        booking._id,
                                                        "Cancelled"
                                                    )
                                                }
                                                className="
                                                    flex-1
                                                    border
                                                    border-red-500/30
                                                    bg-red-500/10
                                                    hover:bg-red-500/20
                                                    text-red-400
                                                    hover:text-red-300
                                                    py-3
                                                    rounded-xl
                                                    font-semibold
                                                    transition
                                                    duration-300
                                                    cursor-pointer
                                                "
                                            >
                                                Cancel
                                            </button>

                                        </>
                                    )}


                                    {booking.status === "Checked In" && (

                                        <button
                                            onClick={() =>
                                                handleStatusChange(
                                                    booking._id,
                                                    "Checked Out"
                                                )
                                            }
                                            className="
                                                w-full
                                                border
                                                border-blue-500/30
                                                bg-blue-500/10
                                                hover:bg-blue-500/20
                                                text-blue-400
                                                hover:text-blue-300
                                                py-3
                                                rounded-xl
                                                font-semibold
                                                transition
                                                duration-300
                                                cursor-pointer
                                            "
                                        >
                                            Check Out
                                        </button>

                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Bookings;