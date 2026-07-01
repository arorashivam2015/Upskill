
export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  instructorId: string;
  price: number;
  image: string;
  prerequisites: string[];
  learningOutcomes: string[];
  curriculum: {
    title: string;
    items: string[];
  }[];
  featured?: boolean;
}

export const courses: Course[] = [
  {
    id: "time-series-forecasting",
    title: "Advanced Time Series Forecasting",
    description: "Master modern time series forecasting techniques used in industry applications.",
    longDescription: "This workshop provides an in-depth exploration of advanced time series forecasting techniques that are currently employed across various industries. Participants will learn how to implement state-of-the-art methods for analyzing and predicting time series data, from traditional ARIMA models to modern deep learning approaches. The course emphasizes practical applications and includes hands-on sessions where participants will work with real-world datasets.",
    category: "Data Science",
    level: "Intermediate",
    duration: "3 days (24 hours)",
    instructorId: "sarah-johnson",
    price: 999,
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
    prerequisites: [
      "Basic knowledge of statistics and probability",
      "Familiarity with Python programming",
      "Understanding of basic machine learning concepts"
    ],
    learningOutcomes: [
      "Implement ARIMA, SARIMA, and exponential smoothing models",
      "Apply deep learning approaches to time series problems",
      "Design forecasting systems for business applications",
      "Evaluate and compare different forecasting methods",
      "Handle seasonality, trends, and irregular patterns in data"
    ],
    curriculum: [
      {
        title: "Day 1: Fundamentals",
        items: [
          "Time Series Characteristics and Components",
          "Statistical Methods for Time Series Analysis",
          "ARIMA and SARIMA Models",
          "Practical Session: Building Your First Forecasting Model"
        ]
      },
      {
        title: "Day 2: Advanced Methods",
        items: [
          "State Space Models and Kalman Filters",
          "Machine Learning Approaches to Time Series",
          "Deep Learning for Time Series Forecasting",
          "Practical Session: Implementing Neural Network Models"
        ]
      },
      {
        title: "Day 3: Real-world Applications",
        items: [
          "Multivariate Time Series Analysis",
          "Forecasting in Business Contexts",
          "Handling Uncertainty and Risk",
          "Capstone Project: End-to-End Forecasting System"
        ]
      }
    ],
    featured: true
  },
  {
    id: "reinforcement-learning",
    title: "Practical Reinforcement Learning",
    description: "Learn how to implement reinforcement learning algorithms for real-world problems.",
    longDescription: "This comprehensive workshop covers reinforcement learning theory and practical applications. Participants will gain hands-on experience implementing various reinforcement learning algorithms, from basic Q-learning to advanced policy gradient methods. The course emphasizes practical aspects of RL and addresses common challenges encountered when deploying these solutions in real-world scenarios.",
    category: "AI",
    level: "Advanced",
    duration: "4 days (32 hours)",
    instructorId: "michael-chen",
    price: 999,
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
    prerequisites: [
      "Strong programming skills in Python",
      "Understanding of machine learning fundamentals",
      "Basic knowledge of neural networks",
      "Familiarity with probability theory"
    ],
    learningOutcomes: [
      "Understand the theoretical foundations of reinforcement learning",
      "Implement Q-learning, SARSA, and Deep Q-Networks",
      "Apply policy gradient methods to continuous action spaces",
      "Design reward functions for complex problems",
      "Deploy reinforcement learning agents in simulated environments"
    ],
    curriculum: [
      {
        title: "Day 1: Fundamentals",
        items: [
          "Introduction to Reinforcement Learning",
          "Markov Decision Processes",
          "Dynamic Programming Methods",
          "Practical Session: Value Iteration and Policy Iteration"
        ]
      },
      {
        title: "Day 2: Model-Free Methods",
        items: [
          "Monte Carlo Methods",
          "Temporal Difference Learning",
          "Q-Learning and SARSA",
          "Practical Session: Implementing a Q-Learning Agent"
        ]
      },
      {
        title: "Day 3: Deep Reinforcement Learning",
        items: [
          "Deep Q-Networks (DQNs)",
          "Experience Replay and Target Networks",
          "Policy Gradient Methods",
          "Practical Session: Training a DQN Agent"
        ]
      },
      {
        title: "Day 4: Advanced Topics and Applications",
        items: [
          "Actor-Critic Methods",
          "Proximal Policy Optimization (PPO)",
          "Applications in Robotics and Games",
          "Final Project: Solving a Complex Environment"
        ]
      }
    ],
    featured: true
  },
  {
    id: "structured-ml-finance",
    title: "Structured ML for Quantitative Finance",
    description: "Apply machine learning techniques to solve quantitative finance problems.",
    longDescription: "This specialized workshop bridges the gap between machine learning and quantitative finance. Designed for students with interest in financial applications, participants will learn how to adapt ML techniques to financial data structures and constraints. The course covers both traditional statistical methods and modern deep learning approaches, with a focus on interpretability and risk management.",
    category: "Finance",
    level: "Advanced",
    duration: "3 days (24 hours)",
    instructorId: "priya-patel",
    price: 999,
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    prerequisites: [
      "Strong foundation in statistics and mathematics",
      "Experience with Python and data analysis libraries",
      "Basic understanding of financial markets",
      "Familiarity with machine learning concepts"
    ],
    learningOutcomes: [
      "Build ML models for asset pricing and risk assessment",
      "Apply structured techniques to time series financial data",
      "Implement portfolio optimization algorithms",
      "Evaluate models considering financial constraints",
      "Design trading strategies based on ML predictions"
    ],
    curriculum: [
      {
        title: "Day 1: Foundations",
        items: [
          "Financial Data Structures and Characteristics",
          "Statistical Methods for Financial Analysis",
          "Feature Engineering for Financial Data",
          "Practical Session: Data Preprocessing and Analysis"
        ]
      },
      {
        title: "Day 2: ML Models in Finance",
        items: [
          "Regression and Classification for Market Prediction",
          "Time Series Models for Financial Forecasting",
          "Neural Networks for Financial Applications",
          "Practical Session: Building a Market Predictor"
        ]
      },
      {
        title: "Day 3: Advanced Applications",
        items: [
          "Portfolio Construction with ML",
          "Risk Management and Modeling",
          "Algorithmic Trading Strategies",
          "Capstone Project: Developing a Trading System"
        ]
      }
    ],
    featured: true
  },
  {
    id: "ml-payment-systems",
    title: "ML for Payment Systems",
    description: "Design and implement machine learning solutions for modern payment systems.",
    longDescription: "This workshop focuses on applying machine learning to address challenges in payment processing, fraud detection, and credit risk assessment. Participants will learn how to build and deploy ML models that operate under strict performance requirements and regulatory constraints. The course combines theoretical concepts with hands-on implementation using industry-standard tools and anonymized real-world datasets.",
    category: "FinTech",
    level: "Intermediate",
    duration: "2 days (16 hours)",
    instructorId: "james-wilson",
    price: 999,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    prerequisites: [
      "Understanding of machine learning algorithms",
      "Experience with Python programming",
      "Basic knowledge of payment systems",
      "Familiarity with data preprocessing techniques"
    ],
    learningOutcomes: [
      "Build fraud detection models with high accuracy and low false positives",
      "Design real-time transaction scoring systems",
      "Implement anomaly detection for payment monitoring",
      "Apply ML techniques while maintaining compliance",
      "Balance model performance with interpretability requirements"
    ],
    curriculum: [
      {
        title: "Day 1: Foundations",
        items: [
          "Introduction to Payment Systems Architecture",
          "Data Challenges in Payment Processing",
          "Fraud Detection Methodologies",
          "Practical Session: Building a Basic Fraud Detector"
        ]
      },
      {
        title: "Day 2: Advanced Applications",
        items: [
          "Real-time ML Systems for Payments",
          "Handling Class Imbalance in Fraud Detection",
          "Regulatory Considerations and Model Interpretability",
          "Final Project: End-to-End Payment Monitoring System"
        ]
      }
    ]
  },
  {
    id: "ml-lending",
    title: "ML for Credit Risk and Lending",
    description: "Learn how to apply machine learning to credit decisioning and risk management.",
    longDescription: "This workshop covers the application of machine learning techniques to credit risk assessment and lending decisions. Participants will learn how to develop models that predict default risk, optimize lending criteria, and support responsible credit policies. The course addresses both traditional scoring methods and modern approaches, with special attention to fairness, explainability, and regulatory compliance.",
    category: "FinTech",
    level: "Intermediate",
    duration: "3 days (24 hours)",
    instructorId: "priya-patel",
    price: 999,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    prerequisites: [
      "Understanding of statistics and probability",
      "Experience with data analysis and Python",
      "Basic knowledge of machine learning algorithms",
      "Familiarity with financial concepts"
    ],
    learningOutcomes: [
      "Build credit scoring models using machine learning techniques",
      "Evaluate and validate risk prediction models",
      "Implement techniques for handling missing data in credit applications",
      "Design fair and transparent lending algorithms",
      "Apply ML solutions within regulatory frameworks"
    ],
    curriculum: [
      {
        title: "Day 1: Foundations",
        items: [
          "Overview of Credit Risk Assessment",
          "Data Sources and Features for Credit Scoring",
          "Traditional vs. ML-Based Scoring Methods",
          "Practical Session: Exploratory Data Analysis for Credit Data"
        ]
      },
      {
        title: "Day 2: Model Development",
        items: [
          "Classification Models for Default Prediction",
          "Feature Selection and Engineering",
          "Calibration and Threshold Setting",
          "Practical Session: Building a Credit Scoring Model"
        ]
      },
      {
        title: "Day 3: Advanced Topics",
        items: [
          "Model Interpretability and Explainability",
          "Fairness and Bias in Lending Algorithms",
          "Regulatory Compliance (FCRA, ECOA, etc.)",
          "Final Project: End-to-End Credit Decision System"
        ]
      }
    ]
  }
];
