import "./About.css";
import profileImage from "../assets/working-woman.jpg"; // place your image inside src/assets

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Left Side - Image */}
        <div className="about-image">
          <img src={profileImage} alt="Working woman" />
        </div>

        {/* Right Side - Description */}
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I am an aspiring Data Analyst intern with skills in Python, SQL, Excel, Power BI, R and Tableau basics passionate about turning raw data into actionable insights. I have built projects such as a Bank Loan Analysis, Electric Vehicle Data Analysis Dashboard,Medical Data Analysis & Visualization and a Blinkit Grocery Sales Dashboard, gaining hands-on experience in data cleaning, visualization, DAX calculations, and data modeling.
            Alongside my data projects, I have also developed applications including a Guess the Number game, Booksy website, and an E-commerce & Library Management system using Java and JDBC, which strengthened my programming and problem-solving skills.


          </p>
          <p>
            Currently pursuing a degree in Computing and Information Systems at Sabaragamuwa University of Sri Lanka, I am eager to grow as a Data Analyst intern by contributing to impactful projects and helping organizations make data-driven decisions. 
            I amptable, detail-oriented, and a problem solver, with strong teamwork and communication skills, ready to collaborate and deliver meaningful results in data-driven environments.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
