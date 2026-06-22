import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-black text-white p-4 flex gap-6">
  <Link to="/">
  Cars
</Link>

<Link to="/bookings">
  Bookings
</Link>

<Link to="/add-car">
  Add Car
</Link>
    </div>
  );
}

export default Navbar;