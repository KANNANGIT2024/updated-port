// import React from "react";
// import "./Port.css";
// import Logo from "../assets/logo.jpg";
// import Mobile from "../assets/Mobile.jpg";
// import Loptop from "../assets/loptop.jpg";

// function Port() {
//   return (
//     <div className="portfolio-section">
//       <div className="portfolio-header">
//         <h4>My Portfolio</h4>
//         <h1>My Latest Work</h1>
//         <div className="portfolio-text">
//           <p>
//             Welcome to my web development portfolio! Explore a collection of
//             projects showcasing my
//           </p>
//           <p>expertise in front-end development.</p>
//         </div>
//       </div>
//       <div className="img-port">
//         <div>
//           <div className="img-ports">
//             <div>
              
//             </div>
//             <h2>Frontend project</h2>
//             <p>Web Design</p>
//           </div>

//           <img src={Logo} />
//         </div>
//         <div>
//           <div className="img-ports">
//             <h2>UI/UX designing</h2>
//             <p>Web Design</p>
//           </div>
//           <img src={Mobile} />
//         </div>
//         <div>
//           <div className="img-ports">
//             <h2>Ecom site</h2>
//             <p>Web Design</p>
//           </div>
//           <img src={Loptop} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Port;

import React from "react";
import "./Port.css";

// Import images
import Logo from "../assets/logo.jpg";
import Mobile from "../assets/Mobile.jpg";
import Loptop from "../assets/loptop.jpg";

function Port() {
  return (
    <div className="portfolio-section">
      {/* Portfolio Header */}
      <div className="portfolio-header">
        <h4>My Portfolio</h4>
        <h1>My Latest Work</h1>
        <div className="portfolio-text">
          <p>
            Welcome to my web development portfolio! Explore a collection of
            projects showcasing my
          </p>
          <p>expertise in front-end development.</p>
        </div>
      </div>

      {/* Portfolio Images */}
      <div className="img-port">
        {/* Item 1 */}
        <div className="portfolio-item">
          <img src={Logo} alt="Frontend Project" />
          <div className="img-caption">
            <h2>Frontend Project</h2>
            <p>Web Design</p>
          </div>
        </div>

        {/* Item 2 */}
        <div className="portfolio-item">
          <img src={Mobile} alt="UI/UX Designing" />
          <div className="img-caption">
            <h2>UI/UX Designing</h2>
            <p>Web Design</p>
          </div>
        </div>

        {/* Item 3 */}
        <div className="portfolio-item">
          <img src={Loptop} alt="E-commerce Site" />
          <div className="img-caption">
            <h2>E-commerce Site</h2>
            <p>Web Design</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Port;
