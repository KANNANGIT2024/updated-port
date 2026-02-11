// import React from "react";
// import kannan from "../assets/kannan.jpg";
// import "./About.css";
// import vscode from "../assets/vscode.jpg";
// import git from "../assets/git.jpg";
// import mongodb from "../assets/mongodb.jpg";
// function About() {
//   return (
//     <div className="about-section">
//       <div className="my-details">
//         <div className="about-me">
//           <h5>Introduction</h5>
//           <h3>About me</h3>
//         </div>
//       </div>

//       <div className="grid">
//         <div className="profile-img">
//           <img src={kannan} alt="Kannan" />
//         </div>

//         <div className="about-text">
//           <p>
//             I am an experienced Frontend Developer with over a decade of
//             professional expertise in the field. Throughout my career, I have
//             had the privilege of collaborating with prestigious organizations,
//             contributing to their success and growth.
//           </p>
//           <div>
//             <div className="sub-grid">
//               <div>
//                 <FontAwesomeIcon icon={byPrefixAndName.fab['react']} />
//               </div>
//               <div className="card">
//                 <h2>Languages</h2>
//                 <div className="card-content">
//                   <p>HTML</p>
//                   <p>CSS</p>
//                   <p>JavaScript</p>
//                   <p>React JS</p>
//                   <p>Next JS</p>
//                 </div>
//               </div>

//               <div className="card">
//                 <div>
//                 <FontAwesomeIcon icon={byPrefixAndName.fat['graduation-cap']} />
//               </div>
//                 <h2>Education</h2>
//                 <div className="card-content">
//                   <p>B.E in Mechanical Engineering</p>
//                 </div>
//               </div>

//               <div className="card">
//                 <div>
//                   <FontAwesomeIcon icon={byPrefixAndName.fat['briefcase']} />
//                 </div>
//                 <h2>Projects</h2>
//                 <div className="card-content">
//                   <p>Built more than 5 projects</p>
//                 </div>
//               </div>
//             </div>
//             <div>
//               <div>
//                 <h5>Tool in used</h5>
//               </div>
//               <div className='tool'>
//                 <div className="tool-box">
// <img src={vscode}/>
//                 </div>
//                  <div className="tool-box">
//                   <img src={git}/>
//                 </div>
//                  <div className="tool-box">
//                   <img src={mongodb}/>
//                 </div>



//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default About;


import React from "react";
import kannan from "../assets/kannan.jpg";
import vscode from "../assets/vscode.jpg";
import git from "../assets/git.jpg";
import mongodb from "../assets/mongodb.jpg";
import "./About.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReact } from "@fortawesome/free-brands-svg-icons";
import { faGraduationCap, faBriefcase } from "@fortawesome/free-solid-svg-icons";

function About() {
  return (
    <div className="about-section">
      <div className="my-details">
        <div className="about-me">
          <h5>Introduction</h5>
          <h3>About me</h3>
        </div>
      </div>

      <div className="grid">
        {/* Profile Image */}
        <div className="profile-img">
          <img src={kannan} alt="Kannan" />
        </div>

        {/* About Text */}
        <div className="about-text">
          <p>
           I am a Frontend Developer with one year of professional experience. During this time, I have contributed to meaningful projects, collaborating with teams to build efficient and user-friendly web applications. I am passionate about learning new technologies and continuously improving my skills.
          </p>

          {/* Cards */}
          <div className="sub-grid">
            <div className="card">
              <FontAwesomeIcon icon={faReact} size="2x" />
              <h2>Languages</h2>
              <div className="card-content">
                <p>HTML</p>
                <p>CSS</p>
                <p>JavaScript</p>
                <p>React JS</p>
            
              </div>
            </div>

            <div className="card">
              <FontAwesomeIcon icon={faGraduationCap} size="2x" />
              <h2>Education</h2>
              <div className="card-content">
                <p>B.E in Mechanical Engineering</p>
              </div>
            </div>

            <div className="card">
              <FontAwesomeIcon icon={faBriefcase} size="2x" />
              <h2>Projects</h2>
              <div className="card-content">
                <p>Built more than 5 projects</p>
              </div>
            </div>
          </div>

          {/* Tools */}
          <div className="tools-section">
            <h5>Tools in use</h5>
            <div className="tool">
              <div className="tool-box">
                <img src={vscode} alt="VS Code" />
              </div>
              <div className="tool-box">
                <img src={git} alt="Git" />
              </div>
              <div className="tool-box">
                <img src={mongodb} alt="MongoDB" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;
