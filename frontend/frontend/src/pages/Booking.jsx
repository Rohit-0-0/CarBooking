import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function Booking() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    bookingDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/bookings", {
        ...formData,
        carId: id,
      });

      toast.success("Booking Successful");

      setFormData({
        customerName: "",
        email: "",
        bookingDate: "",
      });

    } catch(error){
      toast.error(error.response.data.message);
}
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">
        Book Car
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <input
          type="text"
          name="customerName"
          placeholder="Name"
          value={formData.customerName}
          onChange={handleChange}
          className="border p-2"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2"
          required
        />

        <input
          type="date"
          name="bookingDate"
          value={formData.bookingDate}
          onChange={handleChange}
          className="border p-2"
          required
        />

        <button
          className="bg-green-600 text-white py-2 rounded"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default Booking;