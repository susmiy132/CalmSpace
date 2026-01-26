// // import React from "react";
// // import { Link } from "react-router-dom";
// // import Susmi from "../assets/sus.png"

// // const Register = () => {
// //   return (
// //     <div className="w-[400px] h-[603px] bg-white rounded-[20px] border border-[#4B9CFF] shadow-md flex flex-col items-center px-8 py-10">
// //       {/* <div className="w-[423px] h-[663px] bg-white rounded-[20px] border border-[#4B9CFF] shadow-md flex flex-col items-center px-8 py-10"> */}
// //         <h1 className="text-[22px] font-semibold text-black mb-6">Create a new Account</h1>
// //         <div className="w-[120px] h-[120px] rounded-full overflow-hidden mb-6">
// //           <img src={Susmi} alt="avatar" className="w-full h-full object-cover" />
// //         </div>
// //         <div className="w-full space-y-4">
// //           <input type="email" placeholder="Email" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
// //           <input type="text" placeholder="Fullname" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
// //           <input type="text" placeholder="Phone Number" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
// //           <input type="password" placeholder="Password" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
// //           <input type="password" placeholder="Confirm Password" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
// //         </div>
// //         <button className="mt-8 h-[38px] px-10 bg-[#4B39EF] text-white rounded-md text-sm">Register</button>
// //         <p className="mt-6 text-sm text-black">
// //           Already have an account? <Link to="/login" className="text-[#4B39EF] font-medium">Login</Link>
// //         </p>
// //       {/* </div> */}
// //     </div>
// //   );
// // };

// // export default Register;




import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Susmi from "../assets/sus.png";
import { registerUserApi } from "../api/api"
import toast from "react-hot-toast";


const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const { fullname, email, phone, password } = formData;
      const response = await registerUserApi({ fullname, email, phone, password });
      
      // Show success message
      toast.success("🎉 Account created successfully! Please login.");

      // Navigate to login page
      navigate("/login");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-[400px] h-[603px] bg-white rounded-[20px] border border-[#4B9CFF] shadow-md flex flex-col items-center px-8 py-10">
      <h1 className="text-[22px] font-semibold text-black mb-6">Create a new Account</h1>
      <div className="w-[120px] h-[120px] rounded-full overflow-hidden mb-6">
        <img src={Susmi} alt="avatar" className="w-full h-full object-cover" />
      </div>

      <form className="w-full space-y-4" onSubmit={handleSubmit}>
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
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none"
          value={formData.phone}
          onChange={handleChange}
          required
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
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 h-[38px] w-full bg-[#4B39EF] text-white rounded-md text-sm"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <p className="mt-6 text-sm text-black">
        Already have an account? <Link to="/login" className="text-[#4B39EF] font-medium">Login</Link>
      </p>
    </div>
  );
};

export default Register;
