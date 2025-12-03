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

  // Google login 
  const handleGoogleSignIn = () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("Google login successful:", result.user);
        navigate("/dashboard");
      })
      .catch((err) => console.error("Google login error:", err.message));
  };

  // GitHub login 
  const handleGithubSignIn = () => {
    const provider = new GithubAuthProvider();
    provider.setCustomParameters({ prompt: "login" }); 

    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("GitHub login successful:", result.user);
        navigate("/dashboard");
      })
      .catch((err) => console.error("GitHub login error:", err.message));
  };

  // Facebook login (popup)
  const handleFacebookSignIn = () => {
    const provider = new FacebookAuthProvider();

    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("Facebook login successful:", result.user);
        navigate("/dashboard");
      })
      .catch((err) => console.error("Facebook login error:", err.message));
  };

  // Yahoo login (popup)
  const handleYahooSignIn = () => {
    const provider = new OAuthProvider("yahoo.com");

    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("Yahoo login successful:", result.user);
        navigate("/dashboard");
      })
      .catch((err) => console.error("Yahoo login error:", err.message));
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
