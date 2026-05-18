import React from "react";

const Profile = () => {
   
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className=" max-w-xl mx-auto bg-white p-8 rounded-lg shadow-md mt-10 ">
      <h1 className=" text-3xl font-bold mb-5 "> Profile </h1>

      <div className="space-y-4">
        <div>
          <h2 className="  text-lg  font-semibold  "> Name </h2>
          <p>{user.name}</p>
        </div>

        <div>
          <h2 className=" text-lg font-semibold "> Email </h2>

          <p>{user.email}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
