import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Rooms() {
    const navigate = useNavigate();

    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRooms = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/rooms`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to fetch rooms");
                return;
            }

            setRooms(data.rooms);
        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this room?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
              `${import.meta.env.VITE_API_URL}/api/rooms/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to delete room");
                return;
            }

            alert("Room deleted successfully!");

            fetchRooms();
        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        }
    };

    useEffect(() => {
        fetchRooms();
    }, []);

    return (
        <div className="min-h-screen bg-slate-950 text-white px-6 py-12">

            <div className="max-w-7xl mx-auto">

                {/* ================= HEADER ================= */}

                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">

                    <div>
                        <p className="text-amber-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">
                            Royal Haven
                        </p>

                        <h1 className="text-4xl font-bold text-white">
                            Rooms
                        </h1>

                        <p className="text-slate-400 mt-2">
                            Manage your hotel rooms
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/add-room")}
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
                        + Add Room
                    </button>

                </div>


                {/* ================= LOADING ================= */}

                {loading ? (

                    <div className="flex items-center justify-center py-20">
                        <p className="text-slate-400 text-lg">
                            Loading rooms...
                        </p>
                    </div>

                ) : rooms.length === 0 ? (

                    /* ================= NO ROOMS ================= */

                    <div className="
                        bg-slate-900/80
                        border border-slate-800
                        rounded-2xl
                        p-12
                        text-center
                    ">
                        <h2 className="text-2xl font-bold text-white">
                            No rooms found
                        </h2>

                        <p className="text-slate-400 mt-2">
                            Add your first hotel room.
                        </p>

                        <button
                            onClick={() => navigate("/add-room")}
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
                                cursor-pointer
                            "
                        >
                            Add First Room
                        </button>
                    </div>

                ) : (

                    /* ================= ROOM CARDS ================= */

                    <div className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-3
                        gap-6
                    ">

                        {rooms.map((room) => (

                            <div
                                key={room._id}
                                className="
                                    bg-slate-900/80
                                    border border-slate-800
                                    rounded-2xl
                                    p-6
                                    shadow-xl
                                    hover:border-amber-500/30
                                    transition
                                    duration-300
                                "
                            >

                                {/* Card Header */}

                                <div className="flex justify-between items-start gap-4">

                                    <div>

                                        <p className="
                                            text-amber-500
                                            text-xs
                                            font-semibold
                                            tracking-widest
                                            uppercase
                                            mb-2
                                        ">
                                            Room
                                        </p>

                                        <h2 className="text-2xl font-bold text-white">
                                            {room.roomNumber}
                                        </h2>

                                        <p className="text-slate-400 mt-1">
                                            {room.roomType}
                                        </p>

                                    </div>


                                    {/* Status */}

                                    <span
                                        className={`
                                            px-3
                                            py-1.5
                                            rounded-full
                                            text-xs
                                            font-semibold
                                            whitespace-nowrap
                                            ${room.status === "Available"
                                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                : "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                                            }
                                        `}
                                    >
                                        {room.status}
                                    </span>

                                </div>


                                {/* Divider */}

                                <div className="border-t border-slate-800 my-6"></div>


                                {/* Room Details */}

                                <div className="space-y-4">

                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">
                                            Price per night
                                        </span>

                                        <span className="text-amber-400 font-bold">
                                            ₹{room.price}
                                        </span>
                                    </div>


                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">
                                            Capacity
                                        </span>

                                        <span className="text-white font-medium">
                                            {room.capacity} Guests
                                        </span>
                                    </div>

                                </div>


                                {/* Buttons */}

                                <div className="flex gap-3 mt-7">

                                    <button
                                        onClick={() =>
                                            navigate(`/edit-room/${room._id}`)
                                        }
                                        className="
                                            flex-1
                                            border border-slate-700
                                            bg-slate-800/60
                                            hover:bg-slate-800
                                            hover:border-amber-500/40
                                            text-slate-300
                                            hover:text-white
                                            py-2.5
                                            rounded-xl
                                            font-semibold
                                            transition
                                            duration-300
                                            cursor-pointer
                                        "
                                    >
                                        Edit
                                    </button>


                                    <button
                                        onClick={() =>
                                            handleDelete(room._id)
                                        }
                                        className="
                                            flex-1
                                            border border-red-500/20
                                            bg-red-500/5
                                            hover:bg-red-500/10
                                            hover:border-red-500/40
                                            text-red-400
                                            hover:text-red-300
                                            py-2.5
                                            rounded-xl
                                            font-semibold
                                            transition
                                            duration-300
                                            cursor-pointer
                                        "
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Rooms;