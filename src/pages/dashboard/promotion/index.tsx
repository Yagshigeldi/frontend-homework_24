import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Promotion = () => {
  return (
    <div>
      <h2>Promotion</h2>
      <div className="tab">
        <NavLink end={true} to={""}>Coupons</NavLink>
        <NavLink to={"deals"}>Deals</NavLink>
        <NavLink to={"offers"}>Offers</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Promotion);