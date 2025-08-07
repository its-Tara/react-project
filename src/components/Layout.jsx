// components/Layout.jsx
import FirstSection from "./firstSection/FirstSection";
import SecondSection from "./secondSection/SecondSection";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Header />
      
      <main className="">
        <Outlet />
      </main>
      <Footer/>
    </>
  );
};

export default Layout;
