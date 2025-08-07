import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Customer = () => {
  return (
    <div>
      <h2>Customer</h2>
      <div className="tab">
        <NavLink end={true} to={""}>Activity</NavLink>
        <NavLink to={"info"}>Info</NavLink>
        <NavLink to={"list"}>List</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Customer);