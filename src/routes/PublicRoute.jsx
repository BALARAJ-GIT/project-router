import React, { useContext } from 'react';
import { Auth } from '../Context/AuthContext';
import { Outlet, Navigate } from 'react-router';

const PublicRoute = () => {
    console.log("public route rendering...")

  const { loggedInuser } = useContext(Auth);

  if (loggedInuser) {
    return <Navigate to={"/main" }/>;
  }

  return <Outlet />;
};

export default PublicRoute;