import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

function Layout({ title }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header title={title} />
      <main className="flex-1 p-6">
        <Outlet />   {/* yahan pages render honge */}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
