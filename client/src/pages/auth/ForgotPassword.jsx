import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Enter Email");
      return;
    }

    alert("Reset Link Sent");

    navigate("/login");
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
      style={{
        backgroundColor: "#050505",
      }}
    >
      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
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
        className="relative z-10 w-full max-w-[650px] rounded-[35px] p-12 border backdrop-blur-2xl"
        style={{
          background:
            "rgba(17,17,17,0.75)",
          border:
            "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <h1
          className="text-center font-light tracking-[14px]"
          style={{
            color: "#FFFFFF",
            fontSize: "70px",
          }}
        >
          RESET
        </h1>

        <p
          className="text-center mt-3 mb-10"
          style={{
            color: "#888888",
            fontSize: "18px",
          }}
        >
          Enter your email address
        </p>

        <div className="mb-8">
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

        <button
          onClick={handleSubmit}
          className="w-full py-5 rounded-2xl font-bold uppercase tracking-[4px]"
          style={{
            backgroundColor: "#D4AF37",
            color: "#000000",
            fontSize: "20px",
          }}
        >
          Send Reset Link
        </button>
      </motion.div>
    </section>
  );
}

export default ForgotPassword;