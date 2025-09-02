// src/components/Layout/MinimalLayout.tsx
import React from 'react';

interface MinimalLayoutProps {
  children: React.ReactNode;
}

const MinimalLayout: React.FC<MinimalLayoutProps> = ({ children }) => {
  return <main className="flex-1">{children}</main>;
};

export default MinimalLayout;
