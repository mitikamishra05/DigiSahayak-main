import React from "react";
import Navbar from "./ui/navbar";

const NavWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
};

export default NavWrapper;
