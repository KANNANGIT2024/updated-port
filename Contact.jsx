import React from "react";
import "./Contact.css";
import Phone from "./Phone";
const ContactForm = () => {
  return (
    <>
  <div className="form-container">
      <div className="form-card">
        <form className="form">
          <div className="row">
            <input type="text" placeholder="Enter your name" />
            <input type="email" placeholder="Enter your email" />
          </div>

          <textarea rows="12" placeholder="Enter your message"></textarea>
          <div className="contact-button">
            <button type="submit">Send Message</button>
          </div>
        </form>
      </div>
     
    </div>
      <Phone/>
    
    </>
  
  );
};

export default ContactForm;
