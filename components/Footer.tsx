import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 lg:px-8 py-3 text-center">
        <p className="text-sm text-slate-600">
          &copy; {new Date().getFullYear()} Build by Revaldi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}