import { useState } from "react";
import { FaGoogle, FaGithub, FaFacebookF,  FaMicrosoft } from "react-icons/fa";
import { auth } from "../firebase/config.js";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import SocialLogin from "./SocialLogin.jsx"; 


function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {

        setEmail("");
        setPassword("");

        setLoading(false);
        navigate("/dashboard");
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  };

  return (
    <div className="flex justify-center items-center h-[100vh] bg-gray-50">
      <div className="card w-[400px] m-5 p-6 rounded-md shadow-lg shadow-blue-200 bg-white">

        <div className="card-header text-center">
          <h2 className="text-[20px] font-bold tracking-[2px] uppercase">Sign Up</h2>
          <span className="text-sm text-[#777] leading-none">
            Lorem ipsum dolor sit amet consectetur.
          </span>
        </div>

        <div className="card-body mt-5">
          <form onSubmit={handleSubmit} autoComplete="off">

            {/* EMAIL */}
            <div>
              <label className="font-sm font-light capitalize" htmlFor="email">
                User Email :
              </label>

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-[100%] border-2 p-2 rounded-lg mt-1 border-[#777] focus:outline-none"
                type="email"
                placeholder="Enter your email"
                required
                autoComplete="new-email"   
                name="new-email"
              />
            </div>

            {/* PASSWORD */}
            <div className="mt-4">
              <label className="font-sm font-light capitalize" htmlFor="password">
                User Password :
              </label>

              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-[100%] border-2 p-2 rounded-lg mt-1 border-[#777] focus:outline-none"
                type="password"
                placeholder="Enter your password"
                required
                minLength={6}
                autoComplete="new-password"    
                name="new-password"
              />

              {error && (
                <small className="text-red-500 text-sm mt-2 block">{error}</small>
              )}
            </div>

            {/* SIGN UP BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className={`bg-blue-400 mt-4 py-2 px-3 rounded cursor-pointer text-white w-[100%] hover:bg-transparent hover:outline-2 hover:outline-[#777] hover:text-[#000] transition-colors duration-300 ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>

            <p className="text-center py-2 text-sm text-[#777]">
              Already registered? <a href="#" className="text-blue-500">Login</a>
            </p>

            {/* SOCIAL ICONS */}
            {/* <div className="icons flex justify-center gap-4 mt-2 items-center">
              <p className="text-sm text-[#777]">Sign With :</p>
              <FaGoogle size={20} className="cursor-pointer text-[#777] hover:text-blue-500" />
              <FaGithub size={20} className="cursor-pointer text-[#777] hover:text-blue-500" />
              <FaFacebookF size={20} className="cursor-pointer text-[#777] hover:text-blue-500" />
              <FaMicrosoft size={20} className="cursor-pointer text-[#777] hover:text-blue-500" />
            </div> */}

          </form>
          <SocialLogin />
        </div>
      </div>
    </div>
  );
}

export default Signup;
