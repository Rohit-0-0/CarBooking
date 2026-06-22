import { Routes, Route } from "react-router-dom";

import Cars from "./pages/Cars";
import Booking from "./pages/Booking";
import Bookings from "./pages/Bookings";
import Navbar from "./pages/Navbar";
import AddCar from "./pages/AddCar";

function App() {
  return (<>
  <Navbar />
    <Routes>
      <Route path="/" element={<Cars />} />

      <Route
        path="/book/:id"
        element={<Booking />}
      />
      <Route
  path="/bookings"
  element={<Bookings />}
/>
    <Route path="/add-car" element={<AddCar />} />
    </Routes>
    </>
  );
}

export default App;