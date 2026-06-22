import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function AddCar() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    image: "",
    pricePerDay: "",
    available: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/cars", formData);

      toast.success("Car Added Successfully");
      setTimeout(() => {
  navigate("/");
}, 1000);

      setFormData({
        name: "",
        brand: "",
        image: "",
        pricePerDay: "",
        available: true,
      });

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to add car"
      );
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 shadow rounded">
      <h1 className="text-3xl font-bold mb-6">
        Add New Car
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Car Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          type="number"
          name="pricePerDay"
          placeholder="Price Per Day"
          value={formData.pricePerDay}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="available"
            checked={formData.available}
            onChange={handleChange}
          />

          Available
        </label>

        <button
          className="bg-blue-600 text-white py-3 rounded"
        >
          Add Car
        </button>
      </form>
    </div>
  );
}

export default AddCar;