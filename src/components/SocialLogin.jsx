import { FaGoogle, FaGithub, FaFacebookF, FaYahoo } from "react-icons/fa";
import { auth } from "../firebase/config.js";
import {
  GoogleAuthProvider,
  GithubAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

function SocialLogin() {
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Google login successful:", result.user);
      navigate("/dashboard");
    } catch (err) {
      console.error("Google login error:", err.message);
    }
  };

  const handleGithubSignIn = async () => {
    const provider = new GithubAuthProvider();
    provider.setCustomParameters({ prompt: "login" });
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("GitHub login successful:", result.user);
      navigate("/dashboard");
    } catch (err) {
      console.error("GitHub login error:", err.message);
    }
  };

  const handleFacebookSignIn = async () => {
    const provider = new FacebookAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Facebook login successful:", result.user);
      navigate("/dashboard");
    } catch (err) {
      console.error("Facebook login error:", err.message);
    }
  };

  const handleYahooSignIn = async () => {
    const provider = new OAuthProvider("yahoo.com");
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Yahoo login successful:", result.user);
      navigate("/dashboard");
    } catch (err) {
      console.error("Yahoo login error:", err.message);
    }
  };

  return (
    <div className="flex flex-col items-center mt-4">
      <div className="flex justify-center gap-4 items-center">
        <p className="text-sm text-[#777]">Sign With :</p>

        <FaGoogle
          size={20}
          className="cursor-pointer text-[#777] hover:text-blue-500"
          onClick={handleGoogleSignIn}
        />
        <FaGithub
          size={20}
          className="cursor-pointer text-[#777] hover:text-blue-500"
          onClick={handleGithubSignIn}
        />
        <FaFacebookF
          size={20}
          className="cursor-pointer text-[#777] hover:text-blue-500"
          onClick={handleFacebookSignIn}
        />
        <FaYahoo
          size={20}
          className="cursor-pointer text-[#777] hover:text-blue-500"
          onClick={handleYahooSignIn}
        />
      </div>
    </div>
  );
}

export default SocialLogin;
