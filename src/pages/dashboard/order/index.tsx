import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Order = () => {
  return (
    <div>
      <h2>Order</h2>
      <div className="tab">
        <NavLink end={true} to={""}>History</NavLink>
        <NavLink to={"new"}>New</NavLink>
        <NavLink to={"pending"}>Pending</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Order);