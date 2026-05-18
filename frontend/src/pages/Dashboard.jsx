import { useEffect, useState } from "react";
import API from "../services/api";
import MainLayout from "../layouts/MainLayout";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [totalEntries, setTotalEntries] = useState(0);

  const [totalHours, setTotalHours] = useState(0);

  const [recentTopics, setRecentTopics] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const totalEntriesRes = await API.get("/dashboard/total-entries");

      const totalHoursRes = await API.get("/dashboard/total-hours");

      const recentTopicsRes = await API.get("/dashboard/recent-topics");

      setTotalEntries(totalEntriesRes.data.totalEntries);

      setTotalHours(totalHoursRes.data.totalHours);

      setRecentTopics(recentTopicsRes.data.recentTopics);

    } catch (error) {
      console.log(error);
    }
  };

  const chartData = [
    {
      name: "Entries",
      value: totalEntries,
    },

    {
      name: "Hours",
      value: totalHours,
    },
  ];

  return (
    <>
      <div className="  grid  md:grid-cols-2  gap-5  ">
        <div className="   bg-white   p-5   rounded-lg   shadow-md   ">
          <h1 className="      text-2xl      font-bold      ">Total Entries</h1>

          <p className=" text-4xl  mt-4   ">{totalEntries}</p>
        </div>

        <div className=" bg-white p-5 rounded-lg shadow-md ">
          <h1 className=" text-2xl font-bold "> Study Hours </h1>

          <p className=" text-4xl mt-4 ">{totalHours}</p>
        </div>
      </div>

      <div className="  bg-white  p-5  rounded-lg  shadow-md  mt-8  ">
        <h1 className="   text-2xl   font-bold   mb-5   ">Analytics</h1>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div
        className=" bg-white p-5 rounded-lg shadow-md mt-8 "
      >
        <h1
          className=" text-2xl font-bold mb-5 "
        >
          Recent Topics
        </h1>

        <div className="space-y-4">
          {recentTopics.map((item) => (
            <div
              key={item._id}
              className="
                     border-b
                     pb-3
                     "
            >
              <h2
                className="
                        text-xl
                        font-semibold
                        "
              >
                {item.topicName}
              </h2>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
