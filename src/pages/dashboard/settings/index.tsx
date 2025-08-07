import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Settings = () => {
  return (
    <div>
      <h2>Settings</h2>
      <div className="tab">
        <NavLink end={true} to={""}>Alerts</NavLink>
        <NavLink to={"billing"}>Billing</NavLink>
        <NavLink to={"profile"}>Profile</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Settings);