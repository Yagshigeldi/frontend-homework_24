import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Product = () => {
  return (
    <div>
      <h2>Product</h2>
      <div className="tab">
        <NavLink end={true} to={""}>Add</NavLink>
        <NavLink to={"edit"}>Edit</NavLink>
        <NavLink to={"stock"}>Stock</NavLink>
      </div>
      <Outlet/>
    </div>
  );
};

export default React.memo(Product);