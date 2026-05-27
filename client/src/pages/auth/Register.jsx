import { motion } from "framer-motion";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

import {
  signInWithPopup,
} from "firebase/auth";

import {
  auth,
  provider,
} from "../../firebase";

function Register() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  // REGISTER
  const handleRegister = (e) => {
    e.preventDefault();

    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    localStorage.setItem(
      "token",
      "veltor-user"
    );

    alert(
      "Account Created Successfully"
    );

    navigate("/");
  };

  // GOOGLE LOGIN
  const handleGoogleLogin =
    async () => {
      try {
        const result =
          await signInWithPopup(
            auth,
            provider
          );

        const user = result.user;

        localStorage.setItem(
          "token",
          user.accessToken
        );

        alert(
          "Google Register Successful"
        );

        navigate("/");
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-10"
      style={{
        backgroundColor: "#050505",
      }}
    >
      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1496747611176-843222e1e57c"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />

      <div className="absolute inset-0 bg-black/80"></div>

      {/* Glow */}
      <div
        className="absolute w-[700px] h-[700px] rounded-full blur-[180px]"
        style={{
          background:
            "rgba(212,175,55,0.12)",
        }}
      ></div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[700px] rounded-[35px] p-12 border backdrop-blur-2xl"
        style={{
          background:
            "rgba(17,17,17,0.75)",

          border:
            "1px solid rgba(255,255,255,0.08)",

          boxShadow:
            "0 0 80px rgba(0,0,0,0.7)",
        }}
      >
        {/* Logo */}
        <h1
          className="text-center font-light tracking-[16px]"
          style={{
            color: "#FFFFFF",
            fontSize: "85px",
          }}
        >
          VELTOR
        </h1>

        {/* Subtitle */}
        <p
          className="text-center mt-2 mb-10 tracking-[5px]"
          style={{
            color: "#888888",
            fontSize: "20px",
          }}
        >
          Create Your Account
        </p>

        {/* Name */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full h-[70px] rounded-2xl px-6 text-center placeholder:text-center outline-none text-xl"
            style={{
              background: "#000000",

              border:
                "1px solid rgba(255,255,255,0.08)",

              color: "#FFFFFF",
            }}
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full h-[70px] rounded-2xl px-6 text-center placeholder:text-center outline-none text-xl"
            style={{
              background: "#000000",

              border:
                "1px solid rgba(255,255,255,0.08)",

              color: "#FFFFFF",
            }}
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full h-[70px] rounded-2xl px-6 text-center placeholder:text-center outline-none text-xl"
            style={{
              background: "#000000",

              border:
                "1px solid rgba(255,255,255,0.08)",

              color: "#FFFFFF",
            }}
          />
        </div>

        {/* Confirm */}
        <div className="mb-8">
          <input
            type="password"
            placeholder="Confirm Password"
            value={
              confirmPassword
            }
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            className="w-full h-[70px] rounded-2xl px-6 text-center placeholder:text-center outline-none text-xl"
            style={{
              background: "#000000",

              border:
                "1px solid rgba(255,255,255,0.08)",

              color: "#FFFFFF",
            }}
          />
        </div>

        {/* Register */}
        <button
          onClick={handleRegister}
          className="w-full py-5 rounded-2xl font-bold uppercase tracking-[6px] duration-300 hover:scale-[1.02]"
          style={{
            backgroundColor:
              "#D4AF37",

            color: "#000000",

            fontSize: "22px",
          }}
        >
          Create Account
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div
            className="flex-1 h-[1px]"
            style={{
              background:
                "rgba(255,255,255,0.08)",
            }}
          ></div>

          <span
            style={{
              color: "#888888",

              fontSize: "18px",
            }}
          >
            OR
          </span>

          <div
            className="flex-1 h-[1px]"
            style={{
              background:
                "rgba(255,255,255,0.08)",
            }}
          ></div>
        </div>

        {/* Google */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-5 rounded-2xl uppercase tracking-[3px] duration-300 hover:border-[#D4AF37] flex items-center justify-center gap-4"
          style={{
            background: "#111111",

            border:
              "1px solid rgba(255,255,255,0.08)",

            color: "#FFFFFF",

            fontSize: "16px",
          }}
        >
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
            alt="google"
            className="w-6 h-6"
          />

          Continue With Google
        </button>

        {/* Login */}
        <p
          className="text-center mt-8"
          style={{
            color: "#888888",

            fontSize: "22px",
          }}
        >
          Already have an account?{" "}

          <Link
            to="/login"
            className="duration-300 hover:opacity-80"
            style={{
              color: "#D4AF37",
            }}
          >
            Login
          </Link>
        </p>
      </motion.div>
    </section>
  );
}

export default Register;