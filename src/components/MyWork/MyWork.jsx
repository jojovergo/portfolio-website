import React from 'react';
import './MyWork.css';
import arrow_icon from '../../assets/arrow_icon.svg';
import project_1 from '../../assets/project_1.png';
import project_2 from '../../assets/project_2.jpg';
import project_3 from '../../assets/project_3.jpg';
import project_4 from '../../assets/project_4.jpg';
import project_5 from '../../assets/project_5.png';
import project_6 from '../../assets/project_6.png';

const MyWork = () => {
  return (
    <div id="mywork" className="mywork">
      <div className="mywork-title">
        <h1>My Latest Work</h1>
      </div>

      <div className="mywork-container">
        <img src={project_1} alt="Project 1" className="project-img" />
        <img src={project_2} alt="Project 2" className="project-img" />
        <img src={project_3} alt="Project 3" className="project-img" />
        <img src={project_4} alt="Project 4" className="project-img" />
        <img src={project_5} alt="Project 5" className="project-img" />
        <img src={project_6} alt="Project 6" className="project-img" />
      </div>

      {/* Show More button linking to GitHub */}
      <div className="show-more-container">
        <a
          href="https://github.com/jojovergo"  // Replace with your GitHub URL
          target="_blank"
          rel="noopener noreferrer"
          className="show-more-button"
        >
          Show More
          <img src={arrow_icon} alt="arrow" className="arrow-icon" />
        </a>
      </div>
    </div>
  );
};

export default MyWork;
