import React from "react";
import "./Touch.css";
import Contact from './Contact'
function Touch() {
  return (
    <div className="touch-section">
      <div className="touch-header">
        <h4>Connect with me</h4>
        <h1>Get in touch</h1>
        <div className="touch-text">
          <p>
           I'd love to hear from you! If you have any questions, comments or feedback, please use the form 
          </p>
          <p>below.</p>
        </div>
    
      </div>
      <div>
<Contact/>
      </div>
    </div>
  );
}

export default Touch;
