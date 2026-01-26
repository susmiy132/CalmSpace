import React from "react";
import { Link } from "react-router-dom";
import Susmi from "../assets/sus.png"

const Register = () => {
  return (
    <div className="w-[400px] h-[603px] bg-white rounded-[20px] border border-[#4B9CFF] shadow-md flex flex-col items-center px-8 py-10">
      {/* <div className="w-[423px] h-[663px] bg-white rounded-[20px] border border-[#4B9CFF] shadow-md flex flex-col items-center px-8 py-10"> */}
        <h1 className="text-[22px] font-semibold text-black mb-6">Create a new Account</h1>
        <div className="w-[120px] h-[120px] rounded-full overflow-hidden mb-6">
          <img src={Susmi} alt="avatar" className="w-full h-full object-cover" />
        </div>
        <div className="w-full space-y-4">
          <input type="email" placeholder="Email" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
          <input type="text" placeholder="Fullname" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
          <input type="text" placeholder="Phone Number" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
          <input type="password" placeholder="Password" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
          <input type="password" placeholder="Confirm Password" className="h-[38px] w-full rounded-md bg-[#ECECEC] px-4 text-sm outline-none" />
        </div>
        <button className="mt-8 h-[38px] px-10 bg-[#4B39EF] text-white rounded-md text-sm">Register</button>
        <p className="mt-6 text-sm text-black">
          Already have an account? <Link to="/login" className="text-[#4B39EF] font-medium">Login</Link>
        </p>
      {/* </div> */}
    </div>
  );
};

export default Register;
