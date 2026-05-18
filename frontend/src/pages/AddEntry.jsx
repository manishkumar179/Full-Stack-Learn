import { useState } from "react";

import MainLayout from "../layouts/MainLayout";



import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";
import API from "../services/api";

const AddEntry = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    topicName: "",
    description: "",
    studyDuration: "",
    difficultyLevel: "Easy",
  });

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/entries/create", formData);

      toast.success(response.data.message);

      navigate("/dashboard/entries");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <>
      <div className=" max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md ">
        <h1 className=" text-3xl font-bold mb-5 "> Add Learning Entry </h1>

        <form onSubmit={submitHandler}>
          <input
            type="text"
            name="topicName"
            placeholder="Topic Name"
            onChange={changeHandler}
            className=" w-full border p-3 rounded mb-4 "
          />

          <textarea
            name="description"
            placeholder="Description"
            onChange={changeHandler}
            className="
               w-full
               border
               p-3
               rounded
               mb-4
               h-40
               "
          />

          <input
            type="number"
            name="studyDuration"
            placeholder="Study Duration"
            onChange={changeHandler}
            className=" w-full border p-3 rounded mb-4 "
          />

          <select
            name="difficultyLevel"
            onChange={changeHandler}
            className=" border p-3 rounded w-full mb-4    "
          >
            <option>Easy</option>

            <option>Medium</option>

            <option>Hard</option>
          </select>

          <button
            className="  bg-red-700  text-white  px-5  py-3  rounded    "
          >
            Add Entry
          </button>
        </form>
      </div>
    </>
  );
};

export default AddEntry;
