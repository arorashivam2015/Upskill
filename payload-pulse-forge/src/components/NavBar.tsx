
import React from "react";

const NavBar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-security-darker/80 border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <div className="text-white font-bold text-lg">M</div>
          </div>
          <span className="font-mono text-xl font-bold text-white">
            Master <span className="gradient-text">LLM</span> Security
          </span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-security-text hover:text-white transition-colors font-mono text-sm">Dashboard</a>
          <a href="#" className="text-security-text hover:text-white transition-colors font-mono text-sm">Analysis</a>
          <a href="#" className="text-security-text hover:text-white transition-colors font-mono text-sm">Reports</a>
          <a href="#" className="text-security-text hover:text-white transition-colors font-mono text-sm">About</a>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
