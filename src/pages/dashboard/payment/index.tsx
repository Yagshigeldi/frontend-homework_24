import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Payment = () => {
  return (
    <div>
      <h2>Payment</h2>
      <div className="tab">
        <NavLink end={true} to={""}>Failed</NavLink>
        <NavLink to={"method"}>Method</NavLink>
        <NavLink to={"paid"}>Paid</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Payment);