import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Shipping = () => {
  return (
    <div>
      <h2>Shipping</h2>
      <div className="tab">
        <NavLink end={true} to={""}>Status</NavLink>
        <NavLink to={"track"}>Track</NavLink>
        <NavLink to={"zones"}>Zones</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Shipping);