import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "./authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister && !username.trim()) return alert("Enter username");
    if (!email.trim() || !password.trim()) return alert("Fill all fields");
    if (!validateEmail(email)) return alert("Enter a valid email");

    dispatch(login({ username, email, password }));
    navigate("/products");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
      <div className="relative w-full max-w-md border-2 border-blue-400 shadow-xl overflow-hidden rounded-lg">
        {/* Background Shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[600px] bg-gradient-to-br from-gray-900 to-blue-400 rotate-12 skew-y-12 origin-bottom-right transition-all duration-700 ease-in-out"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[600px] bg-gray-900 border-t-2 border-blue-400 rotate-0 skew-y-0 origin-bottom-left transition-all duration-700 ease-in-out"></div>

        {/* Form */}
        <div className="relative z-10 p-8">
          <h2 className="text-3xl font-bold text-center mb-6 text-white">
            {isRegister ? "Register" : "Login"}
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isRegister && (
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="peer w-full p-3 rounded border-b-2 border-gray-300 bg-transparent text-white focus:border-blue-400 outline-none"
                  placeholder="Username"
                />
                <label className="absolute left-3 top-3 text-gray-400 peer-focus:-top-2 peer-focus:text-blue-400 transition-all">
                  Username
                </label>
              </div>
            )}

            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full p-3 rounded border-b-2 border-gray-300 bg-transparent text-white focus:border-blue-400 outline-none"
                placeholder="Email"
              />
              <label className="absolute left-3 top-3 text-gray-400 peer-focus:-top-2 peer-focus:text-blue-400 transition-all">
                Email
              </label>
            </div>

            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer w-full p-3 rounded border-b-2 border-gray-300 bg-transparent text-white focus:border-blue-400 outline-none"
                placeholder="Password"
              />
              <label className="absolute left-3 top-3 text-gray-400 peer-focus:-top-2 peer-focus:text-blue-400 transition-all">
                Password
              </label>
            </div>

            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold p-3 rounded mt-2">
              {isRegister ? "Register" : "Login"}
            </button>
          </form>

          <p className="text-center text-gray-300 mt-4">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <span
              className="text-blue-400 cursor-pointer font-semibold"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Login" : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
