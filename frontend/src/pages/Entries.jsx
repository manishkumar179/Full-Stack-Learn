import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import API from "../services/api";
import EntryCard from "../components/EntryCard";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Entries = () => {
  const [entries, setEntries] = useState([]);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const response = await API.get("/entries/all");

      setEntries(response.data.entries);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteHandler = async (id) => {
    try {
      const response = await API.delete(`/entries/delete/${id}`);

      toast.success(response.data.message);

      fetchEntries();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const filteredEntries = entries.filter((item) =>
    item.topicName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <div className=" flex flex-col md:flex-row justify-between gap-4 mb-5 ">
        <input
          type="text"
          placeholder="Search Entries topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className=" border p-3 rounded w-full md:w-[300px] "
        />

        <Link
          to="/dashboard/add-entry"
          className=" bg-green-700 text-white px-5 py-3 rounded text-center "
        >
          Add Entry
        </Link>
      </div>

      <div className="  grid  md:grid-cols-2  lg:grid-cols-3  gap-5  ">
        {filteredEntries.map((entry) => (
          <EntryCard key={entry._id} entry={entry} onDelete={deleteHandler} />
        ))}
      </div>
    </>
  );
};

export default Entries;
