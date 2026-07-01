
export interface PricingTier {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  buttonText: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "individual",
    name: "Individual",
    price: 999,
    description: "For students seeking to expand their data science skills.",
    features: [
      "Access to 1 workshop of your choice",
      "Course materials and code samples",
      "3 months access to recordings",
      "Certificate of completion",
      "Community forum access"
    ],
    buttonText: "Start Learning"
  },
  {
    id: "pro",
    name: "Pro",
    price: 1799,
    description: "For serious learners wanting comprehensive knowledge.",
    features: [
      "Access to 3 workshops of your choice",
      "All course materials and code repositories",
      "6 months access to recordings",
      "Priority support from instructors",
      "Professional certificate",
      "Exclusive webinars",
      "1 capstone project review"
    ],
    popular: true,
    buttonText: "Get Pro Access"
  },
  {
    id: "team",
    name: "Team",
    price: 3999,
    description: "For university groups and study cohorts.",
    features: [
      "Access to all workshops for 5 students",
      "All Pro features included",
      "12 months access to recordings",
      "Dedicated teaching assistant",
      "Custom group sessions",
      "Team project consulting",
      "Internship referrals to partner companies"
    ],
    buttonText: "Contact Sales"
  }
];
