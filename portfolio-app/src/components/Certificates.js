import React, { useState } from "react";
import "./Certificates.css";
import { FaCertificate } from "react-icons/fa";

function Certificates() {
  const allCertificates = [
    {
      name: "Introduction to SQL",
      provider: "Simplilearn",
      link: "https://simpli-web.app.link/e/RMXyQLnKsTb",
    },
    {
      name: "Python for Beginners",
      provider: "University of Moratuwa",
      link: "https://open.uom.lk/verify",
    },
    {
      name: "Tata - GenAI Powered Data Analytics Job Simulation",
      provider: "TATA Group",
      link: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_68e4f2ddb0f129a84b88a43c_1762667197528_completion_certificate.pdf"
    },
    {
      name: "Data Analysis with Python",
      provider: "IBM (DA0101EN)",
      link: "https://example.com/ibm-cert",
    },
    {
      name: "Data Visualization: Empowering Business with Effective Insights",
      provider: "TATA Group",
      link: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_68e4f2ddb0f129a84b88a43c_1759907095347_completion_certificate.pdf",
    },
    {
      name: "SQL (Intermediate) Skill Certificate",
      provider: "HackerRank",
      link: "https://www.hackerrank.com/certificates/645691fe5ab8",
    },
    {
      name: "Web Designer for Beginners",
      provider: "University of Moratuwa",
      link: "https://open.uom.lk/verify",
    },
    {
      name: "Introduction to Figma",
      provider: "Simplilearn",
      link: "https://simpli-web.app.link/e/UG4ConCKsTb",
    },
    {
      name: "HTML",
      provider: "Sololearn",
      link: "https://www.sololearn.com/certificates/CC-LCCYKOIV",
    },
    {
      name: "CSS",
      provider: "Sololearn",
      link: "https://www.sololearn.com/certificates/CC-KRSAC7EE",
    },
    {
      name: "Introduction to Java",
      provider: "Sololearn",
      link: "https://www.sololearn.com/certificates/CC-HLZOVRDK",
    },
    {
      name: "Java Intermediate",
      provider: "Sololearn",
      link: "https://www.sololearn.com/certificates/CC-XCNVFTKY",
    },
  ];

  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll ? allCertificates : allCertificates.slice(0, 6);

  return (
    <div className="certificates">
      <h2>Certificates</h2>
      <div className="cert-grid">
        {visibleCertificates.map((c, i) => (
          <div className="cert-card" key={i}>
            <h3>{c.name}</h3>
            <p>{c.provider}</p>
            <a href={c.link} target="_blank" rel="noreferrer">
              <FaCertificate /> View Certificate
            </a>
          </div>
        ))}
      </div>
      {allCertificates.length > 6 && (
        <button className="show-more" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
}

export default Certificates;
