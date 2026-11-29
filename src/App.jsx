import React from "react";
import { Header, Footer } from "./components/Layout.jsx";
import {
  Home,
  About,
  Programs,
  Activities,
  Staff,
  Celebrations,
  Fees,
  Gallery,
  Admissions,
  Contact,
  NotFound,
} from "./pages/Pages.jsx";
const routes = {
  "/": Home,
  "/about": About,
  "/programs": Programs,
  "/activities": Activities,
  "/staff": Staff,
  "/celebrations": Celebrations,
  "/fees": Fees,
  "/gallery": Gallery,
  "/admissions": Admissions,
  "/contact": Contact,
};
export default function App() {
  const Page =
    routes[window.location.pathname.replace(/\/$/, "") || "/"] || NotFound;
  return (
    <>
      <Header />
      <main>
        <Page />
      </main>
      <Footer/>
    </>
  );
}
