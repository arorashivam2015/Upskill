
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { courses } from "@/data/courses";
import { instructors } from "@/data/instructors";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Clock, Users, DollarSign } from "lucide-react";

// Define category colors for consistent styling
const categoryColors: Record<string, { bg: string, text: string, border: string }> = {
  "Data Science": { bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-300" },
  "AI": { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" },
  "Finance": { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-300" },
  "FinTech": { bg: "bg-green-100", text: "text-green-700", border: "border-green-300" },
  // Default fallback
  "default": { bg: "bg-gray-100", text: "text-gray-700", border: "border-gray-300" }
};

// Define level colors
const levelColors: Record<string, { bg: string, text: string }> = {
  "Beginner": { bg: "bg-teal-100", text: "text-teal-700" },
  "Intermediate": { bg: "bg-amber-50", text: "text-amber-700" },
  "Advanced": { bg: "bg-blue-50", text: "text-blue-700" },
};

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");
  
  const categories = ["All", ...Array.from(new Set(courses.map(course => course.category)))];
  const levels = ["All", "Beginner", "Intermediate", "Advanced"];
  
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === "All" || course.category === categoryFilter;
    const matchesLevel = levelFilter === "All" || course.level === levelFilter;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });
  
  return (
    <>
      <Header />
      
      <main className="pt-24 pb-16">
        <section className="bg-gradient-to-r from-mlblue-50 via-indigo-50 to-purple-50 py-12">
          <div className="container-custom">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Our Courses</h1>
            <p className="text-xl text-muted-foreground text-center max-w-3xl mx-auto mb-8">
              Explore our specialized data science workshops taught by industry experts for college students.
            </p>
          </div>
        </section>
        
        <section className="py-12">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Filters sidebar */}
              <div className="space-y-8 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div>
                  <h3 className="text-lg font-medium mb-4">Search</h3>
                  <Input
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-4">Category</h3>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-4">Level</h3>
                  <Select value={levelFilter} onValueChange={setLevelFilter}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      {levels.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Button 
                    variant="outline" 
                    className="w-full border-gray-300"
                    onClick={() => {
                      setSearchTerm("");
                      setCategoryFilter("All");
                      setLevelFilter("All");
                    }}
                  >
                    Reset Filters
                  </Button>
                </div>
              </div>
              
              {/* Course list */}
              <div className="md:col-span-3">
                {filteredCourses.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-xl font-medium mb-2">No courses found</h3>
                    <p className="text-muted-foreground mb-6">Try adjusting your search or filters to find what you're looking for.</p>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSearchTerm("");
                        setCategoryFilter("All");
                        setLevelFilter("All");
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => {
                      const instructor = instructors.find(i => i.id === course.instructorId);
                      const categoryColor = categoryColors[course.category] || categoryColors.default;
                      const levelColor = levelColors[course.level] || { bg: "bg-gray-100", text: "text-gray-700" };
                      
                      return (
                        <Card 
                          key={course.id} 
                          className="flex flex-col h-full overflow-hidden border-none shadow-md hover:shadow-xl transition-all"
                          style={{ 
                            borderLeft: `4px solid ${course.category === "Data Science" ? "#f97316" : 
                                        course.category === "AI" ? "#3b82f6" : 
                                        course.category === "Finance" ? "#a855f7" : "#22c55e"}` 
                          }}
                        >
                          <div className="aspect-video w-full overflow-hidden">
                            <img
                              src={course.image}
                              alt={course.title}
                              className="w-full h-full object-cover transition-transform hover:scale-105"
                            />
                          </div>
                          
                          <CardHeader className="pb-2">
                            <div className="flex justify-between items-start mb-2">
                              <Badge className={`${categoryColor.bg} ${categoryColor.text} border ${categoryColor.border} hover:${categoryColor.bg}`}>
                                {course.category}
                              </Badge>
                              <Badge className={`${levelColor.bg} ${levelColor.text}`}>
                                {course.level}
                              </Badge>
                            </div>
                            
                            <Link to={`/courses/${course.id}`} className="hover:text-mlblue-600 transition-colors">
                              <h3 className="text-xl font-bold">{course.title}</h3>
                            </Link>
                            
                            <p className="text-muted-foreground mt-2">{course.description}</p>
                          </CardHeader>
                          
                          <CardContent className="flex-grow space-y-4 pb-0">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full overflow-hidden mr-2">
                                <img
                                  src={instructor?.image}
                                  alt={instructor?.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <span className="text-sm font-medium">{instructor?.name}</span>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="flex items-center text-sm">
                                <Clock className="h-4 w-4 mr-2 text-orange-500" />
                                <span>{course.duration}</span>
                              </div>
                              
                              <div className="flex items-center text-sm">
                                <Users className="h-4 w-4 mr-2 text-blue-500" />
                                <span>Limited to 25 students</span>
                              </div>
                              
                              <div className="flex items-center text-sm font-semibold">
                                <DollarSign className="h-4 w-4 mr-2 text-green-500" />
                                <span>₹{course.price}</span>
                              </div>
                            </div>
                          </CardContent>
                          
                          <CardFooter className="pt-6">
                            <Link to={`/courses/${course.id}`} className="w-full">
                              <Button 
                                variant="outline" 
                                className={`w-full hover:text-white transition-colors font-medium
                                  ${course.category === "Data Science" ? "border-orange-500 text-orange-600 hover:bg-orange-500" : 
                                  course.category === "AI" ? "border-blue-500 text-blue-600 hover:bg-blue-500" : 
                                  course.category === "Finance" ? "border-purple-500 text-purple-600 hover:bg-purple-500" : 
                                  "border-green-500 text-green-600 hover:bg-green-500"}`}
                              >
                                View Details
                              </Button>
                            </Link>
                          </CardFooter>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
};

export default Courses;
