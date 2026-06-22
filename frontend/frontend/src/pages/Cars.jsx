import { useEffect, useState } from "react";
import api from "../services/api";
import CarCard from "../components/CarCard";

function Cars() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchCars = async () => {
    try {
         setLoading(true);
      const res = await api.get(`/cars?page=${page}&limit=6&search=${search}`);

      setCars(res.data.cars);

      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchCars();
  }, [page, search]);

  return (
    loading ? (
    <div className="flex justify-center items-center h-[70vh]">
      <div className="h-12 w-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
    ) : (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">Car Booking App</h1>
      <input
        type="text"
        placeholder="Search car..."
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
        className="border p-3 rounded w-full mb-6"
      />

      <div className="grid md:grid-cols-3 gap-6">
        {cars.map((car) => (
          <CarCard key={car._id} car={car} />
        ))}
      </div>

      <div className="flex gap-3 justify-center mt-10">

  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className="border px-4 py-2"
  >
    Prev
  </button>

  <span>
    {page} / {totalPages}
  </span>

  <button
    disabled={page === totalPages}
    onClick={() => setPage(page + 1)}
    className="border px-4 py-2"
  >
    Next
  </button>

</div>
    </div>
    )
  );
}

export default Cars;
