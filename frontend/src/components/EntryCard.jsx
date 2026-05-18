    import { Link } from "react-router-dom";
    import React from "react";

const EntryCard = ({entry,onDelete})=>{

   return(

      <div
      className="
      bg-white
      p-5
      rounded-lg
      shadow-md
      "
      >

         <h1 className="text-xl font-bold">

            {entry.topicName}

         </h1>

         <p className="mt-2">
            {entry.description}
         </p>

         <div className="mt-3">

            <p>
               Duration :
               {entry.studyDuration} Hours
            </p>

            <p>
               Difficulty :
               {entry.difficultyLevel}
            </p>

         </div>

         <div className="flex gap-3 mt-4">

            <Link
            to={`/edit-entry/${entry._id}`}
            className="
            bg-blue-500
            text-black
            text-2xl
            px-3
            py-1
            rounded
            "
            >
               Edit
            </Link>

            <button
            onClick={()=>onDelete(entry._id)}
            className="
            bg-red-500
            text-white
            px-3
            py-1
            rounded
            "
            >
               Delete
            </button>

         </div>

      </div>

   )

}

export default EntryCard;