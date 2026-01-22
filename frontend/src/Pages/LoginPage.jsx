
import { useState } from "react";

const LoginForm = () => (
  <form className="flex flex-col items-center gap-4 w-full px-10">
    <h2 className="text-2xl font-bold mb-4">Login</h2>

    <input
      type="email"
      placeholder="Email"
      className="border w-full px-3 py-2 rounded"
    />

    <input
      type="password"
      placeholder="Password"
      className="border w-full px-3 py-2 rounded"
    />

    <button className="bg-[#FFBF00] text-white px-6 py-2 rounded-full transition">
      Login
    </button>
  </form>
);

const SignupForm = () => (
  <form className="flex flex-col items-center gap-4 w-full px-10">
    <h2 className="text-2xl font-bold mb-4">Create Account</h2>

    <input
      type="text"
      placeholder="Name"
      className="border w-full px-3 py-2 rounded"
    />

    <input
      type="email"
      placeholder="Email"
      className="border w-full px-3 py-2 rounded"
    />

    <input
      type="password"
      placeholder="Password"
      className="border w-full px-3 py-2 rounded"
    />

    <button className="bg-[#FFBF00] text-white px-6 py-2 rounded-full hover:bg-[#6e5405] transition">
      Sign Up
    </button>
  </form>
);

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="relative w-[42rem] h-[28rem] bg-white rounded-xl shadow-xl overflow-hidden">

        {/* SLIDING PANEL */}
        <div
          className={`absolute top-0 h-full w-1/2 z-10 flex flex-col items-center justify-center text-white
          transition-all duration-700 ease-in-out
          ${isLogin ? "left-0 bg-[#FFBF00]" : "left-1/2 bg-[#110e05]"}`}
        >
          <h2 className="text-2xl font-bold mb-4">
            {isLogin ? "Welcome Back!" : "Hello, Friend!"}
          </h2>

          <p className="text-sm text-center px-6 mb-6">
            {isLogin
              ? "Login with your personal info"
              : "Enter your details and start your journey"}
          </p>

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="border border-white px-6 py-2 rounded-full bg-white  hover:bg-amber-200 text-black transition"
          >
            {isLogin ? "SIGN IN" : "SIGN UP"}
          </button>
        </div>

        {/* FORMS CONTAINER */}
        <div className="flex h-full z-20">
          {/* LOGIN */}
          <div
            className={`w-1/2 flex items-center justify-center transition-all duration-700
            ${isLogin ? "opacity-100" : "pointer-events-auto"}`}
          >
            <LoginForm />
          </div>

          {/* SIGN UP */}
          <div
            className={`w-1/2 flex items-center justify-center transition-all duration-700
            ${!isLogin ? "opacity-100 " : "pointer-events-auto"}`}
          >
            <SignupForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
