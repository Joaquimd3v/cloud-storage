// src/components/Layout/DefaultLayout.tsx
import React from 'react';
import Header from '../Global/Header';
import Footer from '../Global/Footer';

interface DefaultLayoutProps {
  children: React.ReactNode;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
};

export default DefaultLayout;
