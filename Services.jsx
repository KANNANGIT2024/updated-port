import React from "react";
import "./Service.css";
// import Iconservice from "./Iconservices";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faAppStoreIos, faUikit } from "@fortawesome/free-brands-svg-icons";
export default function Services() {
  return (
    <div className="main-container">
      <div className="offer">
        <h4>What i offer</h4>
        <h1>My services</h1>
        <div className="USA">
          <p>
           I am a frontend developer from  kadayanallur with 1 year of experience in multiple 
          </p>
          <p>companies like Kadit Innovation, Triton.</p>
        </div>
        <div className="skill">
          <div className="design">
            <div className="web">
            
                    <FontAwesomeIcon icon={faGlobe} />
                <h2>Web design</h2>
                
                
                <p>Web development is the process of building, programming...</p>

                <h6>Read more <span>→</span></h6>
            </div>
             <div className="web">
                <FontAwesomeIcon icon={faAppStoreIos} />
                <h2>Mobile app</h2>
                
                
                <p>Web development is the process of building, programming...</p>

                <h6>Read more <span>→</span></h6>
            </div>
            
               <div className="web">
                 <FontAwesomeIcon icon={faUikit} />
                <h2>UI/ UX design</h2>
                
                
                <p>Web development is the process of building, programming...</p>

                <h6>Read more <span>→</span></h6>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
