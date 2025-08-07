import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Raview = () => {
  return (
    <div>
      <h2>Raview</h2>
      <div className="tab">
        <NavLink end={true} to={""}>All</NavLink>
        <NavLink to={"bad"}>Bad</NavLink>
        <NavLink to={"reply"}>Reply</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Raview);