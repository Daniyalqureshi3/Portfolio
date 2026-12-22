import React from 'react'


const Project = () => {
const projects = [
  {
    id: 1,
    title: "AI Fitness Coach",
    category: "AI & Full Stack",
    description: "An AI-powered fitness platform that provides personalized diet plans, workout plans, and fitness guidance.",
    image: "image1.png",
    technologies: ["React", "Node.js", "Express", "MongoDB", "AI API"],
    features: [
      "AI Chatbot",
      "Personalized Diet Plans",
      "Workout Plans",
      "Progress Tracking"
    ],
    liveLink: "https://ai-fitness-olive.vercel.app/",
    githubLink: "https://github.com/Daniyalqureshi3/AI-fitness.git"
  },
  {
    id: 2,
    title: "Veyron Outfit",
    category: "E-commerce",
    description: "An online clothing store with product browsing, shopping cart, and order management.",
    image: "",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Product Listing",
      "Shopping Cart",
      "Wishlist",
      "Order Management"
    ],
    liveLink: "https://wondercloths-qv35.vercel.app/",
    githubLink: "https://github.com/Daniyalqureshi3/Wondercloths.git"
  },
  {
    id: 3,
    title: "BookVerse",
    category: "Library Management",
    description: "A digital library platform to explore, manage, and organize books.",
    image: "",
    technologies: ["React", "Context API", "JavaScript", "Tailwind CSS"],
    features: [
      "Book Search",
      "Category Filters",
      "Favourite Books",
      "Borrow and Return Books"
    ],
    liveLink: "https://library-system-gray-tau.vercel.app/",
    githubLink: "https://github.com/Daniyalqureshi3/Library-system.git"
  },
  {
    id: 4,
    title: "Stock Management",
    category: "Management System",
    description: "A system to manage products, inventory, and stock operations.",
    image: "",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Add and Update Products",
      "Stock Tracking",
      "Inventory Management",
      "Stock Reports"
    ],
    liveLink: "https://stock-management-os7q.vercel.app/",
    githubLink: "https://github.com/Daniyalqureshi3/Stock-Management.git"
  },
  {
    id: 5,
    title: "Expense Tracker",
    category: "Finance Management",
    description: "An application to record expenses, manage budgets, and track spending.",
    image: "",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    features: [
      "Add Expenses",
      "Expense Categories",
      "Monthly Summary",
      "Expense History"
    ],
    liveLink: "https://expense-tracker-puce-eight-61.vercel.app/",
    githubLink: "https://github.com/Daniyalqureshi3/EXPENSE-TRACKER.git"
  },
  {
    id: 6,
    title: "Quiz App",
    category: "Quiz Application",
    description: "An interactive quiz application where users can attempt MCQs and view their results.",
    image: "",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    features: [
      "MCQs",
      "Quiz Timer",
      "Score Calculation",
      "Result Summary"
    ],
    liveLink: "https://quiz-game-swart-ten.vercel.app/",
    githubLink: "https://github.com/Daniyalqureshi3/QUIZ-GAME.git"
  }
];
  return (
    <div className='pt-20 flex flex-col gap-4'>
      <h1 className="mb-6 text-center font-Panchang text-2xl font-bold tracking-wide text-[#c4b5fd] drop-shadow-[0_0_14px_rgba(196,181,253,0.2)] transition-all duration-300 hover:scale-[1.03] hover:text-[#ddd6fe] hover:drop-shadow-[0_0_20px_rgba(196,181,253,0.45)] sm:text-3xl md:text-5xl scroll-mt-24" id='journey'>
  My Personal  <span className="text-white/85" id='projects'>Project </span>
</h1>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-7 mt-11">
  {/* yahan project aen gey */}
</div>

      
    </div>
  )
}

export default Project
