
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LogOut, User } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    // Get current auth state
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, []);
  
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Error logging out");
    }
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? "backdrop-blur-lg bg-mlblue-900/80 py-3 shadow-lg shadow-blue-500/10" 
          : "bg-transparent py-5"
      }`}
    >
      {/* Glowing header border */}
      <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent transition-opacity duration-500 ${isScrolled ? 'opacity-70' : 'opacity-0'}`}></div>
      
      <div className="container-custom flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute -inset-0.5 rounded opacity-70 bg-gradient-to-r from-blue-500 to-indigo-400 blur-sm group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-mlblue-900 rounded-full p-1.5">
              <div className="w-6 h-6 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full"></div>
                <div className="absolute inset-1 bg-mlblue-900 rounded-full"></div>
                <div className="absolute inset-2 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full"></div>
              </div>
            </div>
          </div>
          <span className="text-2xl font-semibold text-white">AI<span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">Observer</span></span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection('courses')} 
            className="text-blue-200 hover:text-white transition-colors relative group"
          >
            Courses
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 group-hover:w-full transition-all duration-300"></span>
          </button>
          <button 
            onClick={() => scrollToSection('instructors')} 
            className="text-blue-200 hover:text-white transition-colors relative group"
          >
            Instructors
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 group-hover:w-full transition-all duration-300"></span>
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="text-blue-200 hover:text-white transition-colors relative group"
          >
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 group-hover:w-full transition-all duration-300"></span>
          </button>
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-full bg-blue-900/40 text-blue-200 border border-blue-700/50">
                <User className="w-3.5 h-3.5" />
                <span className="truncate max-w-[120px]">
                  {user.email}
                </span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="bg-red-900/20 border-red-700/30 text-red-200 hover:bg-red-800/30 hover:text-red-100"
              >
                <LogOut className="mr-1 h-3.5 w-3.5" />
                Log out
              </Button>
            </div>
          ) : (
            <>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate('/auth')}
                className="bg-blue-900/30 border-blue-700/30 text-blue-100 hover:bg-blue-800/40"
              >
                Log in
              </Button>
              <Button 
                size="sm" 
                onClick={() => navigate('/auth?tab=register')}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 border border-blue-400/20"
              >
                Register
              </Button>
            </>
          )}
        </div>
        
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="relative w-6 h-5">
            <span className={`absolute h-0.5 w-6 bg-blue-400 transform transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 top-2' : 'top-0'}`}></span>
            <span className={`absolute h-0.5 bg-blue-400 transform transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 left-full' : 'opacity-100 w-4 left-0 top-2'}`}></span>
            <span className={`absolute h-0.5 w-6 bg-blue-400 transform transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 top-2' : 'top-4'}`}></span>
          </div>
        </button>
      </div>
      
      {/* Mobile menu with improved design */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 backdrop-blur-xl bg-mlblue-900/90 border-y border-blue-700/30 py-4 px-6 flex flex-col gap-4 shadow-lg shadow-blue-900/50">
          <button 
            onClick={() => scrollToSection('courses')} 
            className="text-blue-200 hover:text-white transition-colors py-2 border-b border-blue-800/50"
          >
            Courses
          </button>
          <button 
            onClick={() => scrollToSection('instructors')} 
            className="text-blue-200 hover:text-white transition-colors py-2 border-b border-blue-800/50"
          >
            Instructors
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="text-blue-200 hover:text-white transition-colors py-2 border-b border-blue-800/50"
          >
            Contact
          </button>
          <div className="flex flex-col gap-2 pt-2">
            {user ? (
              <>
                <div className="text-sm text-blue-200 py-2 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span className="truncate">{user.email}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full bg-red-900/20 border-red-700/30 text-red-200" 
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full bg-blue-900/30 border-blue-700/30 text-blue-100" 
                  onClick={() => {
                    navigate('/auth');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Log in
                </Button>
                <Button 
                  size="sm" 
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 border border-blue-400/20"
                  onClick={() => {
                    navigate('/auth?tab=register');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
