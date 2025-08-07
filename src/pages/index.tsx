import React, { lazy, Suspense } from "react";
import { useRoutes } from "react-router-dom";

const Dashboard = lazy(() => import("./dashboard"));

const Analytic = lazy(() => import("./dashboard/analytic"));
const Charts = lazy(() => import("./dashboard/analytic/charts"));
const Insights = lazy(() => import("./dashboard/analytic/insights"));
const Trends = lazy(() => import("./dashboard/analytic/trends"));

const Customer = lazy(() => import("./dashboard/customer"));
const Activity = lazy(() => import("./dashboard/customer/activity"));
const Info = lazy(() => import("./dashboard/customer/info"));
const List = lazy(() => import("./dashboard/customer/list"));

const Order = lazy(() => import("./dashboard/order"));
const History = lazy(() => import("./dashboard/order/history"));
const New = lazy(() => import("./dashboard/order/new"));
const Pending = lazy(() => import("./dashboard/order/pending"));

const Payment = lazy(() => import("./dashboard/payment"));
const Failed = lazy(() => import("./dashboard/payment/failed"));
const Method = lazy(() => import("./dashboard/payment/method"));
const Paid = lazy(() => import("./dashboard/payment/paid"));

const Product = lazy(() => import("./dashboard/product"));
const Add = lazy(() => import("./dashboard/product/add"));
const Edit = lazy(() => import("./dashboard/product/edit"));
const Stock = lazy(() => import("./dashboard/product/stock"));

const Promotion = lazy(() => import("./dashboard/promotion"));
const Coupons = lazy(() => import("./dashboard/promotion/coupons"));
const Deals = lazy(() => import("./dashboard/promotion/deals"));
const Offers = lazy(() => import("./dashboard/promotion/offers"));

const Review = lazy(() => import("./dashboard/review"));
const All = lazy(() => import("./dashboard/review/all"));
const Bad = lazy(() => import("./dashboard/review/bad"));
const Reply = lazy(() => import("./dashboard/review/reply"));

const Settings = lazy(() => import("./dashboard/settings"));
const Alerts = lazy(() => import("./dashboard/settings/alerts"));
const Billing = lazy(() => import("./dashboard/settings/billing"));
const Profile = lazy(() => import("./dashboard/settings/profile"));

const Shipping = lazy(() => import("./dashboard/shipping"));
const Status = lazy(() => import("./dashboard/shipping/status"));
const Track = lazy(() => import("./dashboard/shipping/track"));
const Zones = lazy(() => import("./dashboard/shipping/zones"));

const Statistics = lazy(() => import("./dashboard/statistics"));
const Revenue = lazy(() => import("./dashboard/statistics/revenue"));
const Sales = lazy(() => import("./dashboard/statistics/sales"));
const Users = lazy(() => import("./dashboard/statistics/users"));


const MainRouters = () => {
  return (
    <Suspense fallback={<div>Loading</div>}>
      {useRoutes([
        {path: "/", element: <Dashboard/>, children: [
          {path:"", element: <Analytic/>, children: [
            {index:true, element: <Charts/>},
            {path: "insights", element: <Insights/>},
            {path: "trends", element: <Trends/>},
          ]},
          {path: "customer", element: <Customer/>, children: [
            {index:true, element: <Activity/>},
            {path: "info", element: <Info/>},
            {path: "list", element: <List/>},
          ]},
          {path: "order", element: <Order/>, children: [
            {index:true, element: <History/>},
            {path: "new", element: <New/>},
            {path: "pending", element: <Pending/>},
          ]},
          {path: "payment", element: <Payment/>, children: [
            {index:true, element: <Failed/>},
            {path: "method", element: <Method/>},
            {path: "paid", element: <Paid/>},
          ]},
          {path: "product", element: <Product/>, children: [
            {index:true, element: <Add/>},
            {path: "edit", element: <Edit/>},
            {path: "stock", element: <Stock/>},
          ]},
          {path: "promotion", element: <Promotion/>, children: [
            {index:true, element: <Coupons/>},
            {path: "deals", element: <Deals/>},
            {path: "offers", element: <Offers/>},
          ]},
          {path: "review", element: <Review/>, children: [
            {index:true, element: <All/>},
            {path: "bad", element: <Bad/>},
            {path: "reply", element: <Reply/>},
          ]},
          {path: "settings", element: <Settings/>, children: [
            {index:true, element: <Alerts/>},
            {path: "billing", element: <Billing/>},
            {path: "profile", element: <Profile/>},
          ]},
          {path: "shipping", element: <Shipping/>, children: [
            {index:true, element: <Status/>},
            {path: "track", element: <Track/>},
            {path: "zones", element: <Zones/>},
          ]},
          {path: "statistics", element: <Statistics/>, children: [
            {index:true, element: <Revenue/>},
            {path: "sales", element: <Sales/>},
            {path: "users", element: <Users/>},
          ]},
        ]}
      ])}
    </Suspense>
  );
};

export default React.memo(MainRouters);