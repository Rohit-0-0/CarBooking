import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-md">
      <img
        src={car.image}
        alt={car.name}
        className="h-52 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">{car.name}</h2>

        <p className="text-gray-600">{car.brand}</p>

        <p className="mt-2 font-semibold">
          ₹{car.pricePerDay}/day
        </p>

        <p
          className={`mt-2 ${
            car.available
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {car.available ? "Available" : "Unavailable"}
        </p>

        <Link to={`/book/${car._id}`}>
          <button
            disabled={!car.available}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Book Now
          </button>
        </Link>
      </div>
    </div>
  );
}

export default CarCard;