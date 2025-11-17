import React from "react";
import "./Home.css";
import profilepic from "../assets/sutharsiga.jpg";

function Home() {
  return (
    <div className="home">
      <div className="intro">
        <h1>Sutharsiga Puvanenthiran</h1>
        <h3>Aspiring Data Analyst | Business Analyst</h3>
        <p>Passionate about transforming data into actionable insights using SQL, Excel, Power BI, Tableau, and Python. Skilled in data visualization, business intelligence, and delivering insights that drive effective decision-making.</p>
        <a href="/resume.pdf" className="btn">Download Resume</a>
      </div>
      <div className="profile-pic">
        <img src={profilepic} alt="profile" />
      </div>
    </div>
  );
}

export default Home;
