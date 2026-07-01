
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Users, Book, Star, Sparkles } from "lucide-react";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Enhanced gradient background with better contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 -z-10"></div>
      
      {/* Animated glowing elements with improved colors */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500 rounded-full opacity-10 blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-indigo-400 rounded-full opacity-10 blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-violet-500 rounded-full opacity-10 blur-2xl -z-10"></div>
      
      {/* Futuristic grid pattern with better opacity */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5MzY2ZWEiIGZpbGwtb3BhY2l0eT0iMC4wOCI+PHBhdGggZD0iTTAgMGg2MHYySDBoLTJ2NThoMnYySDBoLTV2LTYyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-25 -z-5"></div>
      
      {/* Futuristic floating dots */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="absolute bg-purple-300 rounded-full opacity-20"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s linear infinite`
            }}
          ></div>
        ))}
      </div>
      
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 fade-in text-white">
            <span className="inline-block relative">
              <span className="absolute -top-6 -right-6">
                <Sparkles className="h-5 w-5 text-purple-300 animate-pulse" />
              </span>
              Master 
            </span>{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">Data Science</span>{" "}
            <span className="text-slate-100">with</span>{" "}
            <span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">Industry Experts</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-200 mb-8 fade-in max-w-3xl mx-auto">
            Hands-on workshops taught by professionals from leading tech companies.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-12 fade-in">
            <Button
              size="lg"
              className="bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 px-8 py-6 text-lg group transition-all duration-300 border border-violet-400/20 shadow-lg shadow-purple-500/20"
              onClick={() => navigate("/courses")}
            >
              Explore Courses
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg border-violet-400/30 text-slate-100 hover:bg-violet-800/30 hover:text-white backdrop-blur-sm"
              onClick={() => navigate("/#contact")}
            >
              Contact Us
            </Button>
          </div>
          
          {/* Features highlights with glass morphism - improved contrast */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 fade-up">
            <div className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/15 shadow-lg">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-purple-500/30 p-3 rounded-full">
                  <Users className="w-6 h-6 text-purple-200" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Expert Instructors</h3>
              <p className="text-slate-200 text-sm">Learn from data science professionals with years of industry experience</p>
            </div>
            
            <div className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/15 shadow-lg">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-violet-500/30 p-3 rounded-full">
                  <Book className="w-6 h-6 text-violet-200" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Practical Curriculum</h3>
              <p className="text-slate-200 text-sm">Focused on real-world applications and cutting-edge technology skills</p>
            </div>
            
            <div className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/15 shadow-lg">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-pink-500/30 p-3 rounded-full">
                  <Star className="w-6 h-6 text-pink-200" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Proven Results</h3>
              <p className="text-slate-200 text-sm">Join hundreds of successful students who have advanced their tech careers</p>
            </div>
          </div>
          
          {/* Scroll down indicator */}
          <div className="mt-16 animate-bounce cursor-pointer" onClick={() => scrollToSection('courses')}>
            <div className="relative">
              <div className="absolute -top-10 w-6 h-16 left-1/2 -ml-3">
                <div className="w-6 h-6 rounded-full bg-purple-500/20 animate-ping"></div>
              </div>
              <ChevronDown className="w-8 h-8 mx-auto text-purple-300" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
