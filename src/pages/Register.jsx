import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        formData,
        { withCredentials: true }
      );
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">

        {/* LEFT IMAGE SECTION */}
        <div className="hidden md:flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1585386959984-a41552231693"
            alt="register"
            className="w-full max-w-md"

          />
        </div>

        {/* RIGHT FORM SECTION */}
        <div className="max-w-md w-full">
          <h2 className="text-3xl font-semibold mb-2">
            Create an account
          </h2>
          <p className="text-gray-500 mb-8">
            Enter your details below
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="username"
              placeholder="Name"
              required
              onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 outline-none focus:border-black"
            />

            <input
              type="email"
              name="email"
              placeholder="Email or Phone Number"
              required
              onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 outline-none focus:border-black"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 outline-none focus:border-black"
            />

            <button
              type="submit"
              className="w-full bg-red-500 text-white py-3 rounded-md font-medium hover:bg-red-600 transition"
            >
              Create Account
            </button>

            <button
              type="button"
              className="w-full border py-3 rounded-md flex items-center justify-center gap-2"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                className="w-4 h-4"
              />
              Sign up with Google
            </button>
          </form>

          <p className="text-center text-sm mt-6">
            Already have an account?
            <Link
              to="/login"
              className="text-red-500 ml-1 hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;

