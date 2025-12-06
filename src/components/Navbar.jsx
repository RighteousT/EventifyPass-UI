import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-brandDark text-white px-8 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link 
          to="/" 
          className="text-3xl font-extrabold tracking-wide text-brandOrange hover:opacity-80 transition"
        >
          EventifyPass
        </Link>

        {/* Menu */}
        <div className="space-x-8 text-lg font-medium">
          <Link to="/" className="hover:text-brandOrange transition">
            Home
          </Link>
        </div>

      </div>
    </nav>
  );
}
