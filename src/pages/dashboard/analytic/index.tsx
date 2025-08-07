import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Analytic = () => {
  return (
    <div>
      <h2>Analytic</h2>
      <div className="tab">
        <NavLink end={true} to={""}>Charts</NavLink>
        <NavLink to={"insights"}>Insights</NavLink>
        <NavLink to={"trends"}>Trends</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Analytic);