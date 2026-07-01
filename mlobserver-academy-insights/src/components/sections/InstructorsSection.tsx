
import { Card, CardContent } from "@/components/ui/card";
import { instructors } from "@/data/instructors";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

const InstructorsSection = () => {
  return (
    <section id="instructors" className="section bg-gradient-to-br from-mlblue-50 to-blue-50">
      <div className="container-custom mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title bg-gradient-to-r from-mlblue-600 to-purple-600 bg-clip-text text-transparent">Meet Our Expert Instructors</h2>
          <p className="section-subtitle mx-auto">
            Learn from professionals with years of experience in leading tech companies and financial institutions.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {instructors.map((instructor) => (
            <Card key={instructor.id} className="bg-white hover:shadow-lg transition-all border border-blue-100 hover:border-blue-200">
              <div className="aspect-square overflow-hidden">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
              
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-1 text-gray-800">{instructor.name}</h3>
                <p className="text-base text-indigo-600 mb-3">{instructor.title}</p>
                
                {instructor.expertise && instructor.expertise.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {instructor.expertise.map((skill, index) => (
                      <span 
                        key={index} 
                        className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                
                {instructor.education && (
                  <div className="text-sm text-gray-600 mb-4">
                    {instructor.education.map((edu, index) => (
                      <p key={index} className="mb-1">{edu}</p>
                    ))}
                  </div>
                )}
                
                <div className="flex space-x-3 mt-4">
                  {instructor.socialLinks?.linkedin && (
                    <a href={instructor.socialLinks.linkedin} className="text-blue-500 hover:text-blue-700" target="_blank" rel="noopener noreferrer">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  )}
                  {instructor.socialLinks?.twitter && (
                    <a href={instructor.socialLinks.twitter} className="text-blue-500 hover:text-blue-700" target="_blank" rel="noopener noreferrer">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                      </svg>
                    </a>
                  )}
                  {instructor.socialLinks?.github && (
                    <a href={instructor.socialLinks.github} className="text-blue-500 hover:text-blue-700" target="_blank" rel="noopener noreferrer">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
                      </svg>
                    </a>
                  )}
                  {instructor.socialLinks?.website && (
                    <a href={instructor.socialLinks.website} className="text-blue-500 hover:text-blue-700" target="_blank" rel="noopener noreferrer">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
                      </svg>
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstructorsSection;
