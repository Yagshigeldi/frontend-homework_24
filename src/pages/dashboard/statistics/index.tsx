import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Statistics = () => {
  return (
    <div>
      <h2>Shipping</h2>
      <div className="tab">
        <NavLink end={true} to={""}>Revenue</NavLink>
        <NavLink to={"sales"}>Sales</NavLink>
        <NavLink to={"users"}>users</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Statistics);