import React from 'react'
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image6 from "../assets/image6.png";

const Project = () => {
const projects = [
  {
    id: 1,
    title: "AI Fitness Coach",
    category: "AI & Full Stack",
    description: "An AI-powered fitness platform that provides personalized diet plans, workout plans, and fitness guidance.",
    image: image1,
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
    image: image2,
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
    image: image3,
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
    image: image4,
    technologies: ["React", "Javascript", "Tailwind css",],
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
    image: image5,
    technologies: ["React", "JavaScript", "CSS"],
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
    image:image6,
    technologies: ["React", "JavaScript", "CSS"],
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

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-11">
  {projects.map((project) => (
    <div
      key={project.id}
      className="group bg-slate-900/70 border border-slate-700/60 rounded-2xl overflow-hidden hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(34,211,238,0.12)] transition-all duration-300"
    >
      {/* Project Image */}
      <div className="h-52 sm:h-56 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Project Content */}
      <div className="p-5">
        <span className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">
          {project.category}
        </span>

        <h3 className="text-xl font-bold text-white mt-4">
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm leading-6 mt-2">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="text-xs text-slate-300 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 py-2.5 rounded-lg transition-colors"
          >
            Live Demo
          </a>

          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center text-sm font-semibold border border-slate-600 hover:border-cyan-400 hover:text-cyan-400 text-white py-2.5 rounded-lg transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  ))}
</div>

      
    </div>
  )
}

export default Project
