
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/data/courses";
import { instructors } from "@/data/instructors";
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

const CoursesSection = () => {
  const featuredCourses = courses.filter(course => course.featured);
  
  return (
    <section id="courses" className="section bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Specialized Workshops</h2>
          <p className="section-subtitle mx-auto">
            Learn cutting-edge data science techniques from industry practitioners 
            with hands-on projects and real-world applications.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map((course) => {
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
        
        <div className="text-center mt-12">
          <Link to="/courses">
            <Button variant="outline" size="lg" className="border-mlblue-500 text-mlblue-600 hover:bg-mlblue-500 hover:text-white">
              View All Courses
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
