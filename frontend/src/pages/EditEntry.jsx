import {
 useEffect,
 useState
} from "react";

import {
 useNavigate,
 useParams
} from "react-router-dom";

import API from "../services/api";

import toast from "react-hot-toast";

import MainLayout
from "../layouts/MainLayout";

const EditEntry = ()=>{

   const {id} = useParams();

   const navigate = useNavigate();

   const [formData,setFormData]
   = useState({

      topicName:"",
      description:"",
      studyDuration:"",
      difficultyLevel:"Easy"

   })

   useEffect(()=>{

      fetchSingleEntry();

   },[])

   const fetchSingleEntry =
   async()=>{

      try {

         const response =
         await API.get(`/entries/${id}`);

         setFormData(response.data.entry);

      } catch (error) {

         console.log(error)

      }

   }

   const changeHandler = (e)=>{

      setFormData({

         ...formData,

         [e.target.name]:
         e.target.value

      })

   }

   const submitHandler =
   async(e)=>{

      e.preventDefault();

      try {

         const response =
         await API.put(

            `/entries/update/${id}`,

            formData

         )

         toast.success(
            response.data.message
         )

         navigate("/entries");

      } catch (error) {

         toast.error(
            error.response.data.message
         )

      }

   }

   return(

      <>

         <div
         className="
         max-w-2xl
         mx-auto
         bg-white
         p-8
         rounded-lg
         shadow-md
         "
         >

            <h1
            className="
            text-3xl
            font-bold
            mb-5
            "
            >
               Edit Entry
            </h1>

            <form
            onSubmit={submitHandler}
            >

               <input
               type="text"
               name="topicName"
               value={formData.topicName}
               onChange={changeHandler}
               className="
               w-full
               border
               p-3
               rounded
               mb-4
               "
               />

               <textarea
               name="description"
               value={formData.description}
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
               value={formData.studyDuration}
               onChange={changeHandler}
               className="
               w-full
               border
               p-3
               rounded
               mb-4
               "
               />

               <select
               name="difficultyLevel"
               value={formData.difficultyLevel}
               onChange={changeHandler}
               className="
               w-full
               border
               p-3
               rounded
               mb-4
               "
               >

                  <option>
                     Easy
                  </option>

                  <option>
                     Medium
                  </option>

                  <option>
                     Hard
                  </option>

               </select>

               <button
               className="
               bg-black
               text-white
               px-5
               py-3
               rounded
               "
               >
                  Update Entry
               </button>

            </form>

         </div>

      </>

   )

}

export default EditEntry;