import { useEffect, useState } from "react";
import api from "../services/api";

function Bookings() {
  const [bookings, setBookings] = useState([]);

  
  const fetchBookings = async () => {
      try {
          const res = await api.get("/bookings");
          setBookings(res.data);
        } catch (error) {
            console.log(error);
        }
    };
    useEffect(() => {
      fetchBookings();
    }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        All Bookings
      </h1>

      <div className="grid gap-4">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="border rounded-lg p-4 shadow"
          >
            <h2 className="font-bold text-xl">
              {booking.customerName}
            </h2>

            <p>{booking.email}</p>

            <p>
              Booking Date:
              {" "}
              {new Date(
                booking.bookingDate
              ).toLocaleDateString()}
            </p>

            <p>
              Car:
              {" "}
              {booking.carId?.name}
            </p>

            <p>
              Brand:
              {" "}
              {booking.carId?.brand}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bookings;