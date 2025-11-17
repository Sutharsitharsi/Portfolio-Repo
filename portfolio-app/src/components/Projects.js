import React, { useState } from "react";
import "./Projects.css";
import { FaGithub, FaChartLine, FaGamepad, FaBook, FaDatabase, FaLaptopCode } from "react-icons/fa";

const Projects = () => {
  const allProjects = [
    {
      name: "Bank Loan Analysis",
      description: "Developed SQL + Power BI dashboard to analyze loan applications, approvals, defaults, and revenue trends. Delivered insights on borrower demographics, loan performance, and risk patterns.",
      github: "https://github.com/Sutharsitharsi/Bank-Loan-Analysis.git",
      icon: <FaDatabase />
    },
    {
      name: "HR Analytics Dashboard",
      description: "Build using Tableau to visualize and analyze employee attrition across departments, age groups, and education fields.The dashboard highlights key metrics such as attrition rate, job satisfaction, and gender-wise distribution tosupport data-driven HR decisions.. ",
      github: "https://github.com/Sutharsitharsi/Data-Analysis-Dashboard.git",
      icon: <FaChartLine />
    },
    {
      name: "Pizza Sales Dashboard",
      description: "Analyzed pizza sales using Power BI and SQL to track revenue, KPIs, and trends.",
      github: "https://github.com/Sutharsitharsi/Pizza-Sales-Analysis.git",
      icon: <FaChartLine />
    },
    {
      name: "Blinkit Data Analysis",
      description: "Created an interactive Power BI dashboard to analyze Blinkit sales and insights.",
      github: "https://github.com/Sutharsitharsi/Blinkit-Analaysis.git",
      icon: <FaDatabase />
    },
    {
      name: "Medical Data Analysis & Visualization",
      description: "Used SQL, Python, Power BI to visualize patient trends, billing, and conditions; delivered insights for efficiency.",
      github: "https://github.com/Sutharsitharsi/Medical-Data-Analysis.git",
      icon: <FaChartLine />
    },
    {
      name: "Ecommerce Website",
      description: "Built an ecommerce platform using HTML, CSS, JS, Java, and Spring Boot.",
      github: "https://github.com/Sutharsitharsi/E-Commerce-Project.git",
      icon: <FaLaptopCode />
    },
    {
      name: "Library Management",
      description: "Java-based library management system with JDBC database connectivity.",
      github: "",
      icon: <FaBook />
    },
    {
      name: "Guess The Number",
      description: "Guess the Number game using HTML, CSS, and JS.",
      github: "https://github.com/Sutharsitharsi/Guess-Number-Game.git",
      icon: <FaGamepad />
    },
    {
      name: "Book Sky",
      description: "Book Sky website using HTML, CSS, and JS.",
      github: "https://github.com/Sutharsitharsi/BookSky.git",
      icon: <FaGamepad />
    },
  ];

  // ✅ State for toggle
  const [showAll, setShowAll] = useState(false);

  // ✅ Conditionally show all or first 3
  const visibleProjects = showAll ? allProjects : allProjects.slice(0, 6);

  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-icon">{project.icon}</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <FaGithub /> GitHub
            </a>
          </div>
        ))}
      </div>

      {/* ✅ Show More / Show Less button */}
      {allProjects.length > 3 && (
        <button className="show-more" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show Less" : "Show More"}
        </button>
      )}
    </section>
  );
};

export default Projects;
