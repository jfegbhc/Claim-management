import { Routes, Route, Navigate } from "react-router";

import { AuthRoutes } from "./AuthRoutes";
import { ClaimManagementRoutes } from "./ClaimManagementRoutes";
import { useAuthStore } from '../store'


export const AppRouter = () => {

  const status = useAuthStore( (state) => state.authentication);

  return ( 
  <Routes>
    {
      status === 'authenticated' 
      ? ( <Route path = '/*' element = {<ClaimManagementRoutes/>}/>)
      : ( <Route path = '/auth/*' element = {<AuthRoutes/>}/>)
    }

    <Route path = '/*' element = { <Navigate to = '/auth/login'/>}/>

  </Routes>
  );
};
