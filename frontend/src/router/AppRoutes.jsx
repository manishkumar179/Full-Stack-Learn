import React from "react";

import {

 createBrowserRouter,
 RouterProvider

} from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import AddEntry from "../pages/AddEntry";
import Entries from "../pages/Entries";
import EditEntry from "../pages/EditEntry";
import Profile from "../pages/Profile";

import ProtectedRoute
from "../utils/ProtectedRoute";
import EntryCard from "../components/EntryCard";

const AppRoutes = ()=>{

   const router =
   createBrowserRouter([

      {
         path:"/",
         element:<Login/>
      },

      {
         path:"/register",
         element:<Register/>
      },

      {
         path:"/dashboard",

         element:<ProtectedRoute/>,

         children:[

            {
               path:"",
               element:<Dashboard/>
            },

            {
               path:"add-entry",
               element:<AddEntry/>
            },

            {
               path:"entries",
               element:<Entries/>,
            
            },

            {
               path:"edit-entry/:id",
               element:<EditEntry/>
            },

            {
               path:"profile",
               element:<Profile/>
            }

         ]

      }

   ])

   return <RouterProvider router={router} />

}

export default AppRoutes;