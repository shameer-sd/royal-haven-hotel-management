import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditRoom() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [roomNumber, setRoomNumber] = useState("");
    const [roomType, setRoomType] = useState("");
    const [price, setPrice] = useState("");
    const [capacity, setCapacity] = useState("");
    const [description, setDescription] = useState("");

    const [loading, setLoading] = useState(true);

    // Get existing room
    useEffect(() => {
        const fetchRoom = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/rooms/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    alert(data.message || "Failed to fetch room");
                    navigate("/rooms");
                    return;
                }

                const room = data.room;

                setRoomNumber(room.roomNumber);
                setRoomType(room.roomType);
                setPrice(room.price);
                setCapacity(room.capacity);
                setDescription(room.description || "");

            } catch (error) {
                console.error(error);
                alert("Unable to connect to server");
                navigate("/rooms");
            } finally {
                setLoading(false);
            }
        };

        fetchRoom();
    }, [id, navigate]);

    // Update room
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/rooms/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        roomNumber,
                        roomType,
                        price,
                        capacity,
                        description,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to update room");
                return;
            }

            alert("Room updated successfully!");

            navigate("/rooms");

        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-slate-300 text-lg">
                    Loading room...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white px-6 py-12">

            <div className="max-w-3xl mx-auto">

                {/* ================= HEADER ================= */}

                <div className="mb-8">

                    <p className="text-amber-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">
                        Royal Haven
                    </p>

                    <h1 className="text-4xl font-bold text-white">
                        Edit Room
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Update room information and details
                    </p>

                </div>


                {/* ================= FORM CARD ================= */}

                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl p-8 md:p-10">

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Room Number */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Room Number
                            </label>

                            <input
                                type="text"
                                value={roomNumber}
                                onChange={(e) => setRoomNumber(e.target.value)}
                                placeholder="Enter room number"
                                required
                                className="
                                    w-full
                                    bg-slate-950
                                    border border-slate-700
                                    text-white
                                    placeholder-slate-500
                                    rounded-xl
                                    px-4 py-3
                                    outline-none
                                    transition
                                    focus:border-amber-500
                                    focus:ring-2
                                    focus:ring-amber-500/20
                                "
                            />
                        </div>


                        {/* Room Type */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Room Type
                            </label>

                            <select
                                value={roomType}
                                onChange={(e) => setRoomType(e.target.value)}
                                required
                                className="
                                    w-full
                                    bg-slate-950
                                    border border-slate-700
                                    text-white
                                    rounded-xl
                                    px-4 py-3
                                    outline-none
                                    transition
                                    focus:border-amber-500
                                    focus:ring-2
                                    focus:ring-amber-500/20
                                "
                            >
                                <option value="">Select room type</option>
                                <option value="Single">Single</option>
                                <option value="Double">Double</option>
                                <option value="Deluxe">Deluxe</option>
                                <option value="Suite">Suite</option>
                            </select>
                        </div>


                        {/* Price */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Price per Night
                            </label>

                            <div className="relative">

                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400 font-semibold">
                                    ₹
                                </span>

                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    placeholder="Enter price per night"
                                    required
                                    min="0"
                                    className="
                                        w-full
                                        bg-slate-950
                                        border border-slate-700
                                        text-white
                                        placeholder-slate-500
                                        rounded-xl
                                        pl-10 pr-4 py-3
                                        outline-none
                                        transition
                                        focus:border-amber-500
                                        focus:ring-2
                                        focus:ring-amber-500/20
                                    "
                                />

                            </div>
                        </div>


                        {/* Capacity */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Capacity
                            </label>

                            <input
                                type="number"
                                value={capacity}
                                onChange={(e) => setCapacity(e.target.value)}
                                placeholder="Enter capacity"
                                required
                                min="1"
                                className="
                                    w-full
                                    bg-slate-950
                                    border border-slate-700
                                    text-white
                                    placeholder-slate-500
                                    rounded-xl
                                    px-4 py-3
                                    outline-none
                                    transition
                                    focus:border-amber-500
                                    focus:ring-2
                                    focus:ring-amber-500/20
                                "
                            />
                        </div>


                        {/* Description */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Description
                            </label>

                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Describe the room..."
                                rows="5"
                                className="
                                    w-full
                                    bg-slate-950
                                    border border-slate-700
                                    text-white
                                    placeholder-slate-500
                                    rounded-xl
                                    px-4 py-3
                                    outline-none
                                    resize-none
                                    transition
                                    focus:border-amber-500
                                    focus:ring-2
                                    focus:ring-amber-500/20
                                "
                            />
                        </div>


                        {/* ================= BUTTONS ================= */}

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">

                            <button
                                type="button"
                                onClick={() => navigate("/rooms")}
                                className="
                                    flex-1
                                    border border-slate-700
                                    bg-slate-800/60
                                    hover:bg-slate-800
                                    text-slate-300
                                    hover:text-white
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


                            <button
                                type="submit"
                                className="
                                    flex-1
                                    bg-amber-500
                                    hover:bg-amber-400
                                    text-slate-950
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
                                Update Room
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default EditRoom;