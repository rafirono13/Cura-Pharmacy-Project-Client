import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Common/Navbar';
import Footer from '../Components/Common/Footer';

const HomeLayout = () => {
  return (
    <div className="mx-auto max-w-11/12">
      <nav className="sticky top-0 z-50 py-5">
        <Navbar></Navbar>
      </nav>
      <section className="min-h-screen">
        <Outlet></Outlet>
      </section>
      <div className="mt-10">
        <Footer></Footer>
      </div>
    </div>
  );
};

export default HomeLayout;
