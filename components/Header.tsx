import React from 'react';
import { FileTextIcon, DownloadIcon } from './icons';

interface HeaderProps {
    onDownloadPdf: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onDownloadPdf }) => {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <FileTextIcon className="w-8 h-8 text-slate-700" />
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              ATS Portfolio Builder
            </h1>
        </div>
        <button
          onClick={onDownloadPdf}
          className="bg-slate-700 text-white font-semibold px-4 py-2 rounded-md hover:bg-slate-800 transition-colors flex items-center gap-2"
        >
          <DownloadIcon className="w-5 h-5" />
          Download PDF
        </button>
      </div>
    </header>
  );
};