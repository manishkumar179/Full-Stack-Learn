import {
  Navigate,
  Outlet
} from "react-router-dom";

import MainLayout
from "../layouts/MainLayout";

const ProtectedRoute = ()=>{


   const user = localStorage.getItem("user");

   if(!user){

      return <Navigate to="/" />

   }

   return(

      <MainLayout>

         <Outlet/>

      </MainLayout>

   )

}

export default ProtectedRoute;