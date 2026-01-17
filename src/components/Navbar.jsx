import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LEFT LOGO */}
        <Link to="/" className="text-2xl font-bold text-black">
          Exclusive
        </Link>

        {/* CENTER MENU */}
        <nav className="hidden md:flex gap-8 text-sm text-gray-700">
          <Link to="/" className="hover:text-black">Home</Link>
          <Link to="/contact" className="hover:text-black">Contact</Link>
          <Link to="/about" className="hover:text-black">About</Link>
          {!user && (
            <Link to="/register" className="hover:text-black">
              Sign Up
            </Link>
          )}
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          
          {/* SEARCH */}
          <div className="hidden md:flex items-center bg-gray-100 px-3 py-1 rounded-md">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="bg-transparent outline-none text-sm w-40"
            />
            <span className="text-gray-500 cursor-pointer">🔍</span>
          </div>

          {/* ICONS */}
          <span className="text-xl cursor-pointer">🤍</span>
          <Link to="/cart" className="text-xl cursor-pointer">🛒</Link>

          {/* AUTH */}
          {user ? (
            <>
              <span className="text-sm text-gray-600">
                Hi, {user.username}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm text-red-500 hover:underline"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-sm text-gray-700 hover:text-black"
            >
              Login
            </Link>
          )}
        </div>

      </div>
    </header>
  );
};

export default Navbar;

