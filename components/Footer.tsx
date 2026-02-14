import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-8 mt-auto border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm">
          &copy; {new Date().getFullYear()} TikSave Pro. All rights reserved.
        </div>
        <div className="text-xs text-slate-500">
          We are not affiliated with TikTok, ByteDance or any of its subsidiaries.
        </div>
      </div>
    </footer>
  );
};