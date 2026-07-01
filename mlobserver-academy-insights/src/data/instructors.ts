
export interface Instructor {
  id: string;
  name: string;
  title: string;
  bio?: string;
  image: string;
  expertise?: string[];
  education: string[];
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    website?: string;
  };
}

export const instructors: Instructor[] = [
  {
    id: "shivam-arora",
    name: "Shivam Arora",
    title: "Data Science Manager, Mastercard",
    image: "https://cdn.jsdelivr.net/gh/arorashivam2015/Images/Shivam.jpeg",
    expertise: ["Generative AI", "Structured Machine Learning"],
    education: [
      "PGDBA, IIM Calcutta",
      "B.Tech, IIT(BHU)"
    ],
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/shivam-arora-71b0065b"
    }
  },
  {
    id: "kapil-tripathi",
    name: "Kapil Tripathi",
    title: "Vice President, Goldman Sachs",
    image: "https://cdn.jsdelivr.net/gh/arorashivam2015/Images/Kapil.jpeg",
    expertise: ["Time Series Forecasting", "Quant Trading"],
    education: [
      "PGDBA, IIM Calcutta",
      "B.Tech, NIT Allahabad"
    ],
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/kapilt09/"
    }
  },
  {
    id: "alok-singh",
    name: "Alok Singh",
    title: "Data Science Director, Mastercard",
    image: "https://cdn.jsdelivr.net/gh/arorashivam2015/Images/Alok.jpeg",
    expertise: ["Graph Neural Networks", "Fraud Models"],
    education: [
      "PGDBA, IIM Calcutta",
      "B.Tech, IIT Guwahati"
    ],
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/alokmsingh/"
    }
  }
];
