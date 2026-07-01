
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { pricingTiers } from "@/data/pricing";

const PricingSection = () => {
  return (
    <section id="pricing" className="section bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Flexible Pricing Options</h2>
          <p className="section-subtitle mx-auto">
            Choose the plan that best fits your learning goals and budget.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <Card 
              key={tier.id} 
              className={`flex flex-col h-full ${
                tier.popular 
                  ? "border-mlblue-500 shadow-lg relative" 
                  : "border-border"
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                  <span className="bg-mlblue-500 text-white text-xs px-3 py-1 rounded-full uppercase font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="pb-0">
                <h3 className="text-2xl font-bold">{tier.name}</h3>
                <div className="mt-4 mb-2">
                  <span className="text-4xl font-bold">${tier.price}</span>
                </div>
                <p className="text-muted-foreground">{tier.description}</p>
              </CardHeader>
              
              <CardContent className="flex-grow py-6">
                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-green-500 mr-2 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter>
                <Button 
                  className={`w-full ${
                    tier.popular ? "bg-mlblue-500 hover:bg-mlblue-600" : ""
                  }`}
                  variant={tier.popular ? "default" : "outline"}
                >
                  {tier.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
