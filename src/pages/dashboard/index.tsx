import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-sidebar">
        <h2>E-Commerce Dashboard</h2>
        <ul className="dashboard__collection">
          <li>
            <NavLink end className="dashboard__link" to="">Analytic</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="customer">Customer</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="order">Order</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="payment">Payment</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="product">Product</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="promotion">Promotion</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="review">Review</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="settings">Settings</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="shipping">Shipping</NavLink>
          </li>
          <li>
            <NavLink className="dashboard__link" to="statistics">Statistics</NavLink>
          </li>
        </ul>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-header"></div>
        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default React.memo(Dashboard);
