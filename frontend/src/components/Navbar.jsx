import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-500 p-4 text-white flex justify-around">
      <Link to="/" className="hover:text-yellow-300">Home</Link>
      <Link to="/plan" className="hover:text-yellow-300">Plan Trip</Link>
      <Link to="/history" className="hover:text-yellow-300">History</Link>
    </nav>
  );
}

export default Navbar;
