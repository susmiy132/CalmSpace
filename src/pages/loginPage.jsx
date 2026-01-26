// // import React from "react";
// // import { Link } from "react-router-dom";
// // import Susmi from "../assets/sus.png"

// // const LoginPage = () => {
// //   return (
// //     <div className="w-[360px] bg-white rounded-[16px] shadow-lg border border-[#4B39EF] flex flex-col items-center py-8 px-6">
      
// //       {/* Title */}
// //       <h2 className="text-2xl font-semibold mb-6">Login Page</h2>

// //       {/* Avatar */}
// //       <div className="w-24 h-24 rounded-full overflow-hidden mb-6">
// //         <img
// //           src={Susmi}
// //           alt="avatar"
// //           className="w-full h-full object-cover"
// //         />
// //       </div>

// //       {/* Inputs */}
// //       <div className="w-full space-y-4">
// //         <input
// //           type="email"
// //           placeholder="Email"
// //           className="w-full bg-gray-200 rounded-md px-4 py-2 outline-none"
// //         />

// //         <input
// //           type="text"
// //           placeholder="Fullname"
// //           className="w-full bg-gray-200 rounded-md px-4 py-2 outline-none"
// //         />

// //         <input
// //           type="password"
// //           placeholder="Password"
// //           className="w-full bg-gray-200 rounded-md px-4 py-2 outline-none"
// //         />
// //       </div>

// //       {/* Remember & Forgot */}
// //       <div className="w-full flex items-center justify-between text-sm mt-4">
// //         <label className="flex items-center gap-2">
// //           <input type="checkbox" className="accent-[#4B39EF]" />
// //           Remember me
// //         </label>

// //         <span className="text-gray-600 cursor-pointer">
// //           Forget Password?
// //         </span>
// //       </div>

// //       {/* Button */}
// //       <button className="mt-6 bg-[#4B39EF] text-white px-10 py-2 rounded-xl text-lg hover:opacity-90 transition">
// //         Login
// //       </button>

// //       {/* Footer */}
// //       <p className="mt-4 text-sm">
// //         Don’t have an account?{" "}
// //         <Link to="/register" className="text-[#4B39EF] font-medium">
// //           SignIn
// //         </Link>
// //       </p>
// //     </div>
// //   );
// // };

// // export default LoginPage;

// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Susmi from "../assets/sus.png";

// const LoginPage = () => {
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     navigate("/dashboard");
//   };

//   return (
//     <div className="w-[423px] h-[663px] bg-white rounded-[20px] border border-[#4B9CFF] shadow-md flex flex-col items-center px-8 py-10">
      
//       {/* Title – SAME as Signup */}
//       <h1 className="text-[22px] font-semibold text-black mb-6">
//         Login Page
//       </h1>

//       {/* Avatar – SAME size & spacing */}
//       <div className="w-[120px] h-[120px] rounded-full overflow-hidden mb-6">
//         <img
//           src={Susmi}
//           alt="avatar"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Inputs – SAME styling */}
//       <div className="w-full space-y-4">
//         <input
//           type="email"
//           placeholder="Email"
//           className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none"
//         />

//         <input
//           type="text"
//           placeholder="Fullname"
//           className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none"
//         />
//       </div>

//       {/* Remember / Forgot – aligned & clean */}
//       <div className="w-full flex justify-between items-center mt-4 text-sm text-black">
//         <label className="flex items-center gap-2">
//           <input type="checkbox" className="accent-[#4B39EF]" />
//           Remember me
//         </label>

//         <span className="cursor-pointer text-gray-600">
//           Forget Password?
//         </span>
//       </div>

//       {/* Button – SAME as Signup */}
//       <button
//         onClick={handleLogin}
//         className="mt-8 h-[38px] px-10 bg-[#4B39EF] text-white rounded-md text-sm"
//       >
//         Login
//       </button>

//       {/* Footer text – SAME typography */}
//       <p className="mt-6 text-sm text-black">
//         Don’t have an account?{" "}
//         <Link
//           to="/register"
//           className="text-[#4B39EF] font-medium"
//         >
//           SignUp
//         </Link>
//       </p>
//     </div>
//   );
// };

// export default LoginPage;



import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Susmi from "../assets/sus.png";
import { loginUserApi } from "../api/api";
import toast from "react-hot-toast";

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    fullname: "", // keep if needed, though backend might not use it
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Call backend API
      const response = await loginUserApi({
        email: formData.email,
        fullname: formData.fullname,
        password: formData.password,
      });

      // Save token to localStorage
      localStorage.setItem("token", response.data.token);

      // Show success message
      toast.success("🎉 Login successful!");

      // Navigate to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-[423px] h-[663px] bg-white rounded-[20px] border border-[#4B9CFF] shadow-md flex flex-col items-center px-8 py-10">
      {/* Title */}
      <h1 className="text-[22px] font-semibold text-black mb-6">
        Login Page
      </h1>

      {/* Avatar */}
      <div className="w-[120px] h-[120px] rounded-full overflow-hidden mb-6">
        <img src={Susmi} alt="avatar" className="w-full h-full object-cover" />
      </div>

      {/* Inputs */}
      <div className="w-full space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="fullname"
          placeholder="Fullname"
          className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none"
          value={formData.fullname}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      {/* Error message */}
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

      {/* Remember / Forgot */}
      <div className="w-full flex justify-between items-center mt-4 text-sm text-black">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="accent-[#4B39EF]" />
          Remember me
        </label>

        <span className="cursor-pointer text-gray-600">
          Forget Password?
        </span>
      </div>

      {/* Button – placed below remember me / forget password */}
      <button
        onClick={handleLogin}
        disabled={loading}
        className="mt-8 h-[38px] px-10 bg-[#4B39EF] text-white rounded-md text-sm"
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      {/* Footer text */}
      <p className="mt-6 text-sm text-black">
        Don’t have an account?{" "}
        <Link to="/register" className="text-[#4B39EF] font-medium">
          SignUp
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
