import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function AddBooking() {
    const navigate = useNavigate();

    const [rooms, setRooms] = useState([]);
    const [customerName, setCustomerName] = useState("");
    const [email, setEmail] = useState("");
    const [room, setRoom] = useState("");
    const [checkInDate, setCheckInDate] = useState("");
    const [checkOutDate, setCheckOutDate] = useState("");
    const [guests, setGuests] = useState("");

    const [loading, setLoading] = useState(true);

    // Convert Date object to YYYY-MM-DD
    const formatDateForBackend = (date) => {
        if (!date) return "";

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    // Convert YYYY-MM-DD back to Date object
    const parseDate = (dateString) => {
        if (!dateString) return null;

        const [year, month, day] = dateString.split("-");

        return new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        );
    };

    // Fetch rooms
    const fetchRooms = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/rooms`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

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

    useEffect(() => {
        fetchRooms();
    }, []);

    // Selected room
    const selectedRoom = rooms.find(
        (item) => item._id === room
    );

    // Calculate total price
    const calculateTotal = () => {
        if (!selectedRoom || !checkInDate || !checkOutDate) {
            return 0;
        }

        const start = parseDate(checkInDate);
        const end = parseDate(checkOutDate);

        const difference = end - start;
        const nights =
            difference / (1000 * 60 * 60 * 24);

        if (nights <= 0) {
            return 0;
        }

        return nights * selectedRoom.price;
    };

    const totalPrice = calculateTotal();

    // Submit booking
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!room) {
            alert("Please select a room");
            return;
        }

        if (Number(guests) > selectedRoom.capacity) {
            alert(
                `This room can accommodate a maximum of ${selectedRoom.capacity} guests.`
            );
            return;
        }

        if (!checkInDate || !checkOutDate) {
            alert(
                "Please select check-in and check-out dates"
            );
            return;
        }

        if (
            parseDate(checkOutDate) <=
            parseDate(checkInDate)
        ) {
            alert(
                "Check-out date must be after check-in date"
            );
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/bookings/add`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        customerName,
                        email,
                        room,
                        checkInDate,
                        checkOutDate,
                        guests: Number(guests),
                        totalPrice,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(
                    data.message ||
                    "Failed to create booking"
                );
                return;
            }

            alert("Booking created successfully!");

            navigate("/bookings");
        } catch (error) {
            console.error(error);
            alert("Unable to connect to server");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <p className="text-slate-300 text-lg">
                    Loading rooms...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white px-6 py-12">

            <div className="max-w-3xl mx-auto">

                {/* HEADER */}

                <div className="mb-8">

                    <p className="text-amber-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">
                        Royal Haven
                    </p>

                    <h1 className="text-4xl font-bold text-white">
                        Add New Booking
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Create a new reservation for your hotel
                    </p>

                </div>

                {/* FORM CARD */}

                <div
                    className="
                        bg-slate-900/80
                        border border-slate-800
                        rounded-2xl
                        shadow-2xl
                        p-8
                        md:p-10
                    "
                >

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        {/* Customer Name */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Customer Name
                            </label>

                            <input
                                type="text"
                                value={customerName}
                                onChange={(e) =>
                                    setCustomerName(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter customer name"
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

                        {/* Email */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Email
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="Enter email address"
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

                        {/* Room */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Room
                            </label>

                            <select
                                value={room}
                                onChange={(e) =>
                                    setRoom(e.target.value)
                                }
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
                                <option value="">
                                    Select available room
                                </option>

                                {rooms
                                    .filter(
                                        (item) =>
                                            item.status !==
                                            "Maintenance"
                                    )
                                    .map((item) => (
                                        <option
                                            key={item._id}
                                            value={item._id}
                                        >
                                            Room {item.roomNumber} -{" "}
                                            {item.roomType} - ₹
                                            {item.price}/night
                                        </option>
                                    ))}
                            </select>
                        </div>

                        {/* Check-in Date */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Check-in Date
                            </label>

                            <DatePicker
                                selected={parseDate(
                                    checkInDate
                                )}
                                onChange={(date) =>
                                    setCheckInDate(
                                        formatDateForBackend(date)
                                    )
                                }
                                dateFormat="dd/MM/yyyy"
                                placeholderText="DD/MM/YYYY"
                                minDate={new Date()}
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

                        {/* Check-out Date */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Check-out Date
                            </label>

                            <DatePicker
                                selected={parseDate(
                                    checkOutDate
                                )}
                                onChange={(date) =>
                                    setCheckOutDate(
                                        formatDateForBackend(date)
                                    )
                                }
                                dateFormat="dd/MM/yyyy"
                                placeholderText="DD/MM/YYYY"
                                minDate={
                                    parseDate(checkInDate) ||
                                    new Date()
                                }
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

                        {/* Guests */}

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">
                                Number of Guests
                            </label>

                            <input
                                type="number"
                                value={guests}
                                onChange={(e) =>
                                    setGuests(e.target.value)
                                }
                                placeholder="Enter number of guests"
                                min="1"
                                max={
                                    selectedRoom?.capacity || 1
                                }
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

                            {selectedRoom && (
                                <p className="text-sm text-slate-400 mt-2">
                                    Maximum{" "}
                                    {selectedRoom.capacity}{" "}
                                    guests for Room{" "}
                                    {selectedRoom.roomNumber}
                                </p>
                            )}
                        </div>

                        {/* TOTAL */}

                        <div
                            className="
                                bg-slate-950
                                border border-amber-500/20
                                rounded-xl
                                p-5
                            "
                        >

                            <div className="flex justify-between items-center">

                                <span className="font-semibold text-slate-300">
                                    Total Amount
                                </span>

                                <span className="text-2xl font-bold text-amber-400">
                                    ₹{totalPrice}
                                </span>

                            </div>

                            {selectedRoom &&
                                checkInDate &&
                                checkOutDate &&
                                totalPrice > 0 && (
                                    <p className="text-sm text-slate-500 mt-2">
                                        ₹{selectedRoom.price} ×{" "}
                                        {Math.round(
                                            totalPrice /
                                            selectedRoom.price
                                        )}{" "}
                                        night(s)
                                    </p>
                                )}

                        </div>

                        {/* BUTTONS */}

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/bookings")
                                }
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
                                Create Booking
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default AddBooking;