import { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.post("/auth/register", formData);
      toast.success(response.data.message);

      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-black  ">
      <div className=" w-[500px] h-[490px] flex flex-col   bg-white/10  border border-white/20 rounded-3xl shadow-2xl  text-white  ">
        <div className=" self-center ">
          <div className=" w-26 h-13 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl font-bold shadow-lg ">
            Learn
          </div>
        </div>

        <div className="text-center ">
          <h1 className=" text-3xl font-bold ">Create Account</h1>

          <p className=" text-gray-300  text-sm ">
            Start your learning journey today
          </p>
        </div>

        <form
          onSubmit={submitHandler}
          className="space-y-5 flex flex-col  p-2 "
        >
          <div className="flex flex-col ">
            <label className=" text-sm  text-gray-300 "> Full Name </label>

            <input type="text" name="name" value={formData.name} placeholder="Enter your full name" onChange={changeHandler} required className="h-10 text-center bg-white/10 border border-gray-600 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 transition "/>
          </div>

          <div className="flex flex-col  gap-2">
            <label className="  text-sm text-gray-300 ">Email Address</label>

            <input type="email" name="email" value={formData.email} placeholder="Enter your email" onChange={changeHandler} required className=" h-10 text-center bg-white/10 border border-gray-600 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 transition "/>
          </div>

          <div className="flex flex-col  gap-2">
            <label className="text-sm text-gray-300 ">Password</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              placeholder="Create password"
              onChange={changeHandler}
              required
              className=" h-10 text-center bg-white/10 border border-gray-600 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 transition "
            />
          </div>

          <button
            disabled={loading}
            className=" w-[99px] self-center rounded flex items-center justify-center  bg-blue-600 hover:bg-blue-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed "
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className=" text-center text-gray-300 mt-6 text-sm ">
          Already have an account?
          <Link
            to="/"
            className=" text-blue-400 ml-2 hover:text-blue-300 hover:underline font-medium "
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
