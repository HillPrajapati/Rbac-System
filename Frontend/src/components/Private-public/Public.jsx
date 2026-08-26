import React from "react";
import { Navigate } from "react-router-dom";

const Private = ({ children }) => {
  const token = localStorage.getItem("Token");

  if (!token) {
    return children;
  }

  return <Navigate to="/page" replace />;
};

export default Private;
