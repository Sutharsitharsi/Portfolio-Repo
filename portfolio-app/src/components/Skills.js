import "./Skills.css";

function Skills() {
  const skillCategories = {
    "Data Analytics": ["SQL", "Python", "Power BI", "Excel", "Tableau", "R Basics", "Data Cleaning", "Data Transformation", "Data Visualization", "KPI Calculations"],
    "Web Development": ["HTML5", "CSS3", "JavaScript", "Reactjs", "Java", "Spring Boot", "Postman", "RestAPI", "VS Code"],
    "Other Skills": ["Dashboard Design", "Critical Thinking", "Problem Solving", "Analytical Writing", "Communication", "Report Creation", "Time Management", "Documentation"]
  };

  return (
    <section className="skills">
      <h2 className="skills-title">Skills</h2>
      <div className="skills-container">
        {Object.entries(skillCategories).map(([category, skills], index) => (
          <div className="skills-category" key={index}>
            <h3>{category}</h3>
            <ul>
              {skills.map((skill, i) => (
                <li key={i} className="skill-item">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
