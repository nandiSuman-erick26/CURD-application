import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoutes = () => {
  const isAuth = Cookies.get("token")
  return isAuth ? <Outlet/> : <Navigate to="/"/>
};

export default ProtectedRoutes;
